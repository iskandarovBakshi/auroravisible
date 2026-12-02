/**
 * Pure geometry for the polar aurora map's layers: probability bins for
 * the oval and the sunlit band where aurora is washed out.
 */
import type { Coords } from '@/lib/types';
import type { OvationCell } from '@/lib/sources/ovation';
import { POLAR_EDGE_LAT, type XY } from './projection';

/** Sun higher than this (civil twilight) washes the aurora out. */
export const BRIGHT_SKY_SUN_DEG = -6;

/** A slice of one meridian sector, latFrom..latTo, lon..lon+lonStep. */
export interface Wedge {
  lon: number;
  lonStep: number;
  latFrom: number;
  latTo: number;
}

const RAD = Math.PI / 180;

/** Approximate subsolar point (good to ~1°, plenty for a 4° map grid). */
function subsolar(date: Date): Coords {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const dayOfYear = (date.getTime() - start) / 86_400_000;
  const lat = -23.44 * Math.cos(((2 * Math.PI) / 365) * (dayOfYear + 10));
  const utcHours = date.getUTCHours() + date.getUTCMinutes() / 60;
  return { lat, lon: -15 * (utcHours - 12) };
}

function sunElevation({ lat, lon }: Coords, sun: Coords): number {
  const s =
    Math.sin(lat * RAD) * Math.sin(sun.lat * RAD) +
    Math.cos(lat * RAD) * Math.cos(sun.lat * RAD) * Math.cos((lon - sun.lon) * RAD);
  return Math.asin(s) / RAD;
}

/** Runs of too-bright sky per meridian sector, from the disc rim to the pole. */
export function daylightRuns(date: Date, lonStep: number, latStep: number): Wedge[] {
  const sun = subsolar(date);
  const runs: Wedge[] = [];
  for (let lon = 0; lon < 360; lon += lonStep) {
    let start: number | null = null;
    for (let lat = POLAR_EDGE_LAT; lat < 90; lat += latStep) {
      const bright = sunElevation({ lat, lon: lon + lonStep / 2 }, sun) > BRIGHT_SKY_SUN_DEG;
      if (bright && start === null) start = lat;
      if (!bright && start !== null) {
        runs.push({ lon, lonStep, latFrom: start, latTo: lat });
        start = null;
      }
    }
    if (start !== null) runs.push({ lon, lonStep, latFrom: start, latTo: 90 });
  }
  return runs;
}

/** bins[i] holds cells with floors[i] <= prob < floors[i + 1]. */
export function probabilityBins(cells: OvationCell[], floors: number[]): OvationCell[][] {
  return floors.map((floor, i) => {
    const ceiling = floors[i + 1] ?? Infinity;
    return cells.filter((c) => c.prob >= floor && c.prob < ceiling);
  });
}

const round1 = (n: number) => Math.round(n * 10) / 10;

/** One path of closed quads; straight edges are fine at 4° sectors. */
export function wedgesPath(wedges: Wedge[], project: (c: Coords) => XY): string {
  return wedges
    .map(({ lon, lonStep, latFrom, latTo }) => {
      const corners: Coords[] = [
        { lon, lat: latFrom },
        { lon: lon + lonStep, lat: latFrom },
        { lon: lon + lonStep, lat: latTo },
        { lon, lat: latTo },
      ];
      return (
        corners
          .map((c, i) => {
            const [x, y] = project(c);
            return `${i === 0 ? 'M' : 'L'}${round1(x)} ${round1(y)}`;
          })
          .join('') + 'Z'
      );
    })
    .join('');
}

/** OVATION blocks as wedges, for wedgesPath. */
export const cellWedge = (c: OvationCell): Wedge => ({
  lon: c.lon,
  lonStep: c.lonStep,
  latFrom: c.lat,
  latTo: Math.min(90, c.lat + c.latStep),
});
