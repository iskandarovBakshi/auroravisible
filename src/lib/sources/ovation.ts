import type { Coords } from '@/lib/types';

/** Southernmost latitude kept from the feed; the polar map ends at 45°N. */
export const OVATION_MIN_LAT = 40;

const LONS = 360;
const LATS = 91 - OVATION_MIN_LAT;

export interface Ovation {
  observedUtc: string;
  forecastUtc: string;
  /** Aurora probability 0-100, index (lat - OVATION_MIN_LAT) * 360 + lon */
  grid: number[];
}

export interface OvationCell {
  /** South-west corner of the block */
  lat: number;
  lon: number;
  latStep: number;
  lonStep: number;
  /** Highest probability inside the block */
  prob: number;
}

function isoOrNull(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const ms = Date.parse(value);
  return Number.isNaN(ms) ? null : new Date(ms).toISOString();
}

function isRow(row: unknown): row is [number, number, number] {
  return (
    Array.isArray(row) &&
    row.length === 3 &&
    Number.isInteger(row[0]) && row[0] >= 0 && row[0] < LONS &&
    Number.isInteger(row[1]) && row[1] >= -90 && row[1] <= 90 &&
    typeof row[2] === 'number' && row[2] >= 0 && row[2] <= 100
  );
}

/**
 * Parse NOAA SWPC's OVATION aurora nowcast (a 1° global grid). Only the
 * northern band is kept, and every cell of it must be present: a partial
 * grid would draw a hole in the oval, so it is rejected instead.
 */
export function parseOvation(payload: unknown): Ovation | null {
  if (typeof payload !== 'object' || payload === null) return null;
  const p = payload as Record<string, unknown>;
  const observedUtc = isoOrNull(p['Observation Time']);
  const forecastUtc = isoOrNull(p['Forecast Time']);
  if (!observedUtc || !forecastUtc || !Array.isArray(p.coordinates)) return null;

  const grid = new Array<number>(LONS * LATS).fill(-1);
  for (const row of p.coordinates) {
    if (!isRow(row)) return null;
    const [lon, lat, prob] = row;
    if (lat >= OVATION_MIN_LAT) grid[(lat - OVATION_MIN_LAT) * LONS + lon] = prob;
  }
  if (grid.includes(-1)) return null;
  return { observedUtc, forecastUtc, grid };
}

/** Probability at the grid cell nearest to a point; 0 south of the band. */
export function ovationAt(ovation: Ovation, { lat, lon }: Coords): number {
  const latIdx = Math.round(lat) - OVATION_MIN_LAT;
  if (latIdx < 0 || latIdx >= LATS) return 0;
  const lonIdx = ((Math.round(lon) % LONS) + LONS) % LONS;
  return ovation.grid[latIdx * LONS + lonIdx];
}

/** Downsample into latStep×lonStep blocks (block max), skipping empty ones. */
export function ovationCells(ovation: Ovation, latStep: number, lonStep: number): OvationCell[] {
  const cells: OvationCell[] = [];
  for (let lat = OVATION_MIN_LAT; lat <= 90; lat += latStep) {
    for (let lon = 0; lon < LONS; lon += lonStep) {
      let prob = 0;
      for (let dLat = 0; dLat < latStep && lat + dLat <= 90; dLat++) {
        for (let dLon = 0; dLon < lonStep && lon + dLon < LONS; dLon++) {
          prob = Math.max(prob, ovation.grid[(lat + dLat - OVATION_MIN_LAT) * LONS + lon + dLon]);
        }
      }
      if (prob > 0) cells.push({ lat, lon, latStep, lonStep, prob });
    }
  }
  return cells;
}
