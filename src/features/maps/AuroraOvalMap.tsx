import Image from 'next/image';
import type { Coords } from '@/lib/types';
import { ovationCells, type Ovation } from '@/lib/sources/ovation';
import { ARCTIC_LAND_SRC } from '@/lib/maps/geometry';
import { POLAR_SIZE, polarProject } from '@/lib/maps/projection';
import { cellWedge, daylightRuns, probabilityBins, wedgesPath } from '@/lib/maps/layers';
import { getMessages, localeHref, type Locale } from '@/i18n';
import { placeLabels, type LabelRect } from '@/lib/maps/labels';
import type { XY } from '@/lib/maps/projection';
import styles from './AuroraOvalMap.module.css';

/** Drawing resolution of the oval and the daylight band, degrees. */
const CELL_LAT = 2;
const CELL_LON = 4;
/** Probability floors for the oval's brightness steps (NOAA's own map starts near 10%). */
/** Finer sectors for the daylight band so its edge stays smooth. */
const DAYLIGHT_LON = 2;
const BIN_FLOORS = [10, 25, 50, 75];
const ARCTIC_CIRCLE_LAT = 66.56;
/** Arc the Arctic Circle label follows: top of the disc over the Bering Strait, clear of every marker. */
const ARCTIC_LABEL_ARC: [number, number] = [-160, 160];
/** Region labels, placed clear of the destination markers. */
const REGIONS = [
  { key: 'northAmerica', coords: { lat: 60, lon: -105 } },
  { key: 'greenland', coords: { lat: 74, lon: -40 } },
  { key: 'europe', coords: { lat: 50, lon: 30 } },
  { key: 'asia', coords: { lat: 62, lon: 105 } },
] as const;
const HALF = POLAR_SIZE / 2;

export interface OvalMarker {
  slug: string;
  name: string;
  coords: Coords;
  /** Tonight's mean effective cloud %, null/absent when unknown */
  cloudPct?: number | null;
}

interface AuroraOvalMapProps {
  ovation: Ovation;
  markers: OvalMarker[];
  locale: Locale;
}

/** Same bands as the sky map's spot pills: green = go, ice = maybe, grey = cloudy. */
function cloudTone(pct: number | null | undefined): string {
  if (pct === null || pct === undefined) return styles.toneUnknown;
  if (pct <= 25) return styles.toneClear;
  if (pct <= 60) return styles.toneMixed;
  return styles.toneCloudy;
}

/** Marker-name label sizing in SVG units (display font, 19px). */
const LABEL_CHAR_W = 11;
const LABEL_PAD = 10;
const LABEL_H = 26;
const DOT_CLEARANCE = 11;
/** Labels must keep this far inside the disc rim. */
const RIM_MARGIN = 12;
/** "Crowded" = other markers within this many units; placed first. */
const CROWD_RADIUS = 90;
/** A label farther than this from its dot gets a leader line. */
const LEADER_MIN = 20;

const project = (c: Coords) => polarProject(c);

interface LabelledMarker {
  marker: OvalMarker;
  xy: XY;
  label: LabelRect;
  /** Leader end on the label box; null when the label sits beside the dot */
  leaderTo: XY | null;
}

function inDisc(r: LabelRect): boolean {
  const limit = HALF - RIM_MARGIN;
  return [
    [r.x, r.y],
    [r.x + r.w, r.y],
    [r.x, r.y + r.h],
    [r.x + r.w, r.y + r.h],
  ].every(([x, y]) => Math.hypot(x - HALF, y - HALF) <= limit);
}

/** Place every marker's name without overlaps, most crowded markers first. */
function layoutLabels(markers: OvalMarker[], obstacles: XY[]): LabelledMarker[] {
  const points = markers.map((mk) => project(mk.coords));
  const crowding = points.map(([x, y]) =>
    points.filter(([ox, oy]) => Math.hypot(ox - x, oy - y) < CROWD_RADIUS).length,
  );
  const order = markers.map((_, i) => i).sort((a, b) => crowding[b] - crowding[a]);
  const placed = placeLabels(
    order.map((i) => ({
      x: points[i][0],
      y: points[i][1],
      w: markers[i].name.length * LABEL_CHAR_W + LABEL_PAD,
      h: LABEL_H,
    })),
    { width: POLAR_SIZE, height: POLAR_SIZE },
    obstacles.map(([x, y]) => ({ x, y })),
    DOT_CLEARANCE,
    inDisc,
  );
  const labels = new Array<LabelRect>(markers.length);
  order.forEach((markerIndex, k) => {
    labels[markerIndex] = placed[k];
  });
  return markers.map((marker, i) => {
    const [x, y] = points[i];
    const label = labels[i];
    const nearest: XY = [
      Math.min(Math.max(x, label.x), label.x + label.w),
      Math.min(Math.max(y, label.y), label.y + label.h),
    ];
    const far = Math.hypot(nearest[0] - x, nearest[1] - y) > LEADER_MIN;
    return { marker, xy: points[i], label, leaderTo: far ? nearest : null };
  });
}
const arcticRadius = () => HALF - project({ lat: ARCTIC_CIRCLE_LAT, lon: 180 })[1];

/** Arc just outside the Arctic Circle ring; clockwise across the top so the label reads upright. */
function arcticLabelArc(): string {
  const r = arcticRadius() + 8;
  const at = (lon: number) => {
    const rad = (lon * Math.PI) / 180;
    return `${(HALF + r * Math.sin(rad)).toFixed(1)} ${(HALF + r * Math.cos(rad)).toFixed(1)}`;
  };
  const [from, to] = ARCTIC_LABEL_ARC;
  return `M${at(from)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${at(to)}`;
}
const utcHhmm = (iso: string) => iso.slice(11, 16);

/** Arctic polar view of NOAA's OVATION nowcast with destinations marked. */
export function AuroraOvalMap({ ovation, markers, locale }: AuroraOvalMapProps) {
  const messages = getMessages(locale);
  const m = messages.maps;
  const legend = messages.glossary.ovalLegend;
  const bins = probabilityBins(ovationCells(ovation, CELL_LAT, CELL_LON), BIN_FLOORS);
  const daylight = wedgesPath(daylightRuns(new Date(ovation.forecastUtc), DAYLIGHT_LON, 1), project);
  const placed = layoutLabels(
    markers,
    markers.map((mk) => project(mk.coords)),
  );
  const markerTitle = (mk: OvalMarker) =>
    typeof mk.cloudPct === 'number' ? m.markerCloud(mk.name, mk.cloudPct) : mk.name;

  return (
    <figure className={styles.figure}>
      <div className={styles.disc}>
        {/* Land layer as a real <img> under the SVG: lazy-loaded, browser-cached,
            and decorative (the SVG carries the map's accessible name). */}
        <Image
          src={ARCTIC_LAND_SRC}
          alt=""
          width={POLAR_SIZE}
          height={POLAR_SIZE}
          unoptimized
          className={styles.land}
        />
        <svg viewBox={`0 0 ${POLAR_SIZE} ${POLAR_SIZE}`} role="group" aria-label={m.ovalAria} className={styles.svg}>
          <defs>
            <clipPath id="oval-disc">
              <circle cx={HALF} cy={HALF} r={HALF} />
            </clipPath>
            <filter id="oval-glow" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
            <filter id="oval-dusk" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
            <path id="oval-arctic-arc" d={arcticLabelArc()} />
          </defs>
          <g clipPath="url(#oval-disc)">
            <circle cx={HALF} cy={HALF} r={arcticRadius()} className={styles.graticule} />
            <text className={styles.circleLabel}>
              <textPath href="#oval-arctic-arc" startOffset="50%" textAnchor="middle">
                {m.regions.arcticCircle}
              </textPath>
            </text>
            {REGIONS.map(({ key, coords }) => {
              const [x, y] = project(coords);
              return (
                <text key={key} x={x} y={y} textAnchor="middle" className={styles.region}>
                  {m.regions[key]}
                </text>
              );
            })}
            <g filter="url(#oval-glow)">
              {bins.map((cells, i) =>
                cells.length > 0 ? (
                  <path key={i} d={wedgesPath(cells.map(cellWedge), project)} className={styles[`bin${i}`]} />
                ) : null,
              )}
            </g>
            <path d={daylight} className={styles.daylight} filter="url(#oval-dusk)" />
            {placed.map(({ marker: mk, xy: [x, y], label, leaderTo }) => (
              <a
                key={mk.slug}
                href={localeHref(locale, `/${mk.slug}`)}
                aria-label={markerTitle(mk)}
                className={`${styles.markerLink} ${cloudTone(mk.cloudPct)}`}
              >
                <title>{markerTitle(mk)}</title>
                {typeof mk.cloudPct === 'number' && mk.cloudPct > 60 && (
                  <circle cx={x} cy={y} r={16} className={styles.cloudHalo} />
                )}
                {leaderTo && <line x1={x} y1={y} x2={leaderTo[0]} y2={leaderTo[1]} className={styles.leader} />}
                <circle cx={x} cy={y} r={8} className={styles.marker} />
                <text x={label.x + LABEL_PAD / 2} y={label.y + label.h / 2} className={styles.markerLabel}>
                  {mk.name}
                </text>
              </a>
            ))}
          </g>
          <circle cx={HALF} cy={HALF} r={HALF - 1} className={styles.rim} />
        </svg>
      </div>
      <figcaption className={styles.caption}>
        <ul className={styles.legend}>
          <li>
            <span className={`${styles.swatch} ${styles.swatchAurora}`} aria-hidden="true" />
            {legend.aurora}
          </li>
          <li>
            <span className={`${styles.swatch} ${styles.swatchDaylight}`} aria-hidden="true" />
            {legend.daylight}
          </li>
          <li className={styles.toneClear}>
            <span className={styles.dot} aria-hidden="true" />
            {legend.clear}
          </li>
          <li className={styles.toneMixed}>
            <span className={styles.dot} aria-hidden="true" />
            {legend.partly}
          </li>
          <li className={styles.toneCloudy}>
            <span className={`${styles.dot} ${styles.dotHalo}`} aria-hidden="true" />
            {legend.cloudy}
          </li>
        </ul>
        <p className={styles.credit}>{m.ovalCredit(utcHhmm(ovation.forecastUtc))}</p>
      </figcaption>
    </figure>
  );
}
