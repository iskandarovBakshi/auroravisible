import type { Destination, NightScore } from '@/lib/types';
import { getCloudGrid } from '@/lib/sources/fetchers';
import { gridPoints, GRID_SIZE } from '@/lib/maps/grid';
import { localGeometry } from '@/lib/maps/geometryData';
import { localProject } from '@/lib/maps/projection';
import { placeLabels } from '@/lib/maps/labels';
import { tonightCloudFrames } from '@/lib/maps/skyFrames';
import { bestWindow, nightSpan } from '@/lib/score/window';
import { hourLabel, localHour } from '@/lib/time';
import type { CloudHour } from '@/lib/types';
import type { SkyMapData } from './SkyMap';

/** Pill size in SVG units, sized for the widest label ("4 · 100%"). */
const SPOT_LABEL = { w: 150, h: 46 };
/** Clearance kept around every marker dot when placing labels. */
const MARKER_CLEARANCE = 16;
const TOWN_LABEL_CHAR_W = 18;
const TOWN_LABEL_H = 44;

export interface SkyMapSource {
  slug: string;
  cloud: (CloudHour[] | null)[];
}

/**
 * Fetch the cloud grid + viewspot clouds in one request. The grid follows
 * the BAKED bounds so the cloud field and coastline always line up, even
 * if destination data changed after the last `pnpm build:maps`.
 */
export async function loadSkyMapSource(destination: Destination): Promise<SkyMapSource | null> {
  const geometry = localGeometry(destination.slug);
  if (!geometry) return null;
  const coords = [...gridPoints(geometry.bounds), ...destination.viewspots.map((s) => s.coords)];
  return { slug: destination.slug, cloud: await getCloudGrid(destination.slug, coords) };
}

/** Everything the client map needs, precomputed; null hides the map. */
export function buildSkyMap(
  destination: Destination,
  source: SkyMapSource | null,
  tonight: NightScore | null,
): SkyMapData | null {
  const geometry = localGeometry(destination.slug);
  const span = tonight ? nightSpan(tonight) : null;
  if (!geometry || !source || !span) return null;

  const gridCount = GRID_SIZE * GRID_SIZE;
  const frames = tonightCloudFrames({
    grid: source.cloud.slice(0, gridCount),
    spots: destination.viewspots.map((s, i) => ({ name: s.name, hours: source.cloud[gridCount + i] ?? null })),
    span,
  });
  if (!frames) return null;

  const { bounds, width } = geometry;
  const project = (c: Destination['coords']) => localProject(c, bounds, width);
  const town = project(destination.coords);
  const spotXY = destination.viewspots.map((s) => project(s.coords));
  const townLabelW = destination.name.length * TOWN_LABEL_CHAR_W + 24;
  const [townLabel, ...spotLabels] = placeLabels(
    [
      { x: town[0], y: town[1], w: townLabelW, h: TOWN_LABEL_H },
      ...spotXY.map(([x, y]) => ({ x, y, ...SPOT_LABEL })),
    ],
    geometry,
    [{ x: town[0], y: town[1] }, ...spotXY.map(([x, y]) => ({ x, y }))],
    MARKER_CLEARANCE,
  );

  const best = bestWindow(tonight!);
  const bestIndex = best ? frames.hours.findIndex((h) => h >= new Date(best.startUtc).toISOString()) : -1;
  const means = frames.grid.map((g) => g.reduce((a, b) => a + b, 0) / g.length);

  return {
    geometry,
    gridSize: GRID_SIZE,
    hours: frames.hours.map((h) => hourLabel(localHour(h, destination.timezone))),
    grid: frames.grid,
    initialIndex: bestIndex >= 0 ? bestIndex : means.indexOf(Math.min(...means)),
    town: { name: destination.name, x: town[0], y: town[1], label: townLabel },
    spots: frames.spots.map((s, i) => ({
      n: i + 1,
      x: spotXY[i][0],
      y: spotXY[i][1],
      label: spotLabels[i],
      values: s.values,
      meanPct: s.meanPct,
      clearestLocal: s.clearestHourUtc ? hourLabel(localHour(s.clearestHourUtc, destination.timezone)) : null,
    })),
  };
}
