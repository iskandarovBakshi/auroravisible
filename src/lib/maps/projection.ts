/**
 * Map projections shared by the geometry build script and the runtime
 * marker/heatmap placement, so baked coastlines and live overlays always
 * line up. Points are [lon, lat] in degrees; output is SVG user units.
 */
import type { Coords } from '@/lib/types';

export interface Bounds {
  south: number;
  west: number;
  north: number;
  east: number;
}

export type LonLat = [number, number];
export type XY = [number, number];

/** Side of the square polar view's viewBox. */
export const POLAR_SIZE = 1000;
/** Latitude that lands on the polar disc's rim. */
export const POLAR_EDGE_LAT = 45;

const RAD = Math.PI / 180;

/**
 * Azimuthal equidistant projection centred on the North Pole. Greenwich
 * points straight down, so Scandinavia sits low-centre and Alaska top-left.
 */
export function polarProject({ lat, lon }: Coords, size = POLAR_SIZE, edgeLat = POLAR_EDGE_LAT): XY {
  const half = size / 2;
  const r = ((90 - lat) / (90 - edgeLat)) * half;
  return [half + r * Math.sin(lon * RAD), half + r * Math.cos(lon * RAD)];
}

/** Pixel size of a local map: fixed width, height follows the ground aspect. */
export function localSize(bounds: Bounds, width: number): { width: number; height: number } {
  const midLat = (bounds.north + bounds.south) / 2;
  const groundWidth = (bounds.east - bounds.west) * Math.cos(midLat * RAD);
  return { width, height: (width * (bounds.north - bounds.south)) / groundWidth };
}

/** Equirectangular projection with longitude scaled by cos(mid-latitude). */
export function localProject({ lat, lon }: Coords, bounds: Bounds, width: number): XY {
  const { height } = localSize(bounds, width);
  return [
    ((lon - bounds.west) / (bounds.east - bounds.west)) * width,
    ((bounds.north - lat) / (bounds.north - bounds.south)) * height,
  ];
}

/**
 * Split segments longer than maxStepDeg so straight lon/lat edges (clip
 * boundaries along a parallel) follow the curve once projected.
 */
export function densifyRing(ring: LonLat[], maxStepDeg: number): LonLat[] {
  const out: LonLat[] = [];
  ring.forEach((point, i) => {
    out.push(point);
    const next = ring[i + 1];
    if (!next) return;
    const steps = Math.ceil(Math.max(Math.abs(next[0] - point[0]), Math.abs(next[1] - point[1])) / maxStepDeg);
    for (let s = 1; s < steps; s++) {
      const t = s / steps;
      out.push([point[0] + (next[0] - point[0]) * t, point[1] + (next[1] - point[1]) * t]);
    }
  });
  return out;
}

const round1 = (n: number) => Math.round(n * 10) / 10;

/** Closed SVG subpaths for projected rings; rings under 3 points are dropped. */
export function ringsToPath(rings: LonLat[][], project: (p: LonLat) => XY): string {
  return rings
    .filter((ring) => ring.length >= 3)
    .map((ring) =>
      ring
        .map((p, i) => {
          const [x, y] = project(p);
          return `${i === 0 ? 'M' : 'L'}${round1(x)} ${round1(y)}`;
        })
        .join('') + 'Z',
    )
    .join('');
}

/**
 * Open SVG polylines along rings, for strokes. Segments rejected by
 * keepSegment (clip-box edges, the antimeridian cut) break the line, so
 * coastlines are outlined without drawing the seams of the clipping.
 */
export function ringsToLines(
  rings: LonLat[][],
  project: (p: LonLat) => XY,
  keepSegment: (a: LonLat, b: LonLat) => boolean,
): string {
  const lines: LonLat[][] = [];
  for (const ring of rings) {
    let current: LonLat[] = [];
    for (let i = 0; i < ring.length - 1; i++) {
      if (keepSegment(ring[i], ring[i + 1])) {
        if (current.length === 0) current.push(ring[i]);
        current.push(ring[i + 1]);
      } else if (current.length > 0) {
        lines.push(current);
        current = [];
      }
    }
    if (current.length > 0) lines.push(current);
  }
  return lines
    .filter((line) => line.length >= 2)
    .map((line) =>
      line
        .map((p, i) => {
          const [x, y] = project(p);
          return `${i === 0 ? 'M' : 'L'}${round1(x)} ${round1(y)}`;
        })
        .join(''),
    )
    .join('');
}
