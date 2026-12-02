import type { KpEntry } from '@/lib/types';

/** NOAA G-scale: geomagnetic storm levels by Kp. */
export type GLevel = 'G0' | 'G1' | 'G2' | 'G3' | 'G4' | 'G5';

export interface GScale {
  level: GLevel;
  kpMin: number;
}

const G_SCALE: GScale[] = [
  { level: 'G5', kpMin: 9 },
  { level: 'G4', kpMin: 8 },
  { level: 'G3', kpMin: 7 },
  { level: 'G2', kpMin: 6 },
  { level: 'G1', kpMin: 5 },
  { level: 'G0', kpMin: 0 },
];

export function gScaleFor(kp: number): GScale {
  return G_SCALE.find((g) => kp >= g.kpMin) ?? G_SCALE[G_SCALE.length - 1];
}

/** The full scale, storm levels first — for the explainer table. */
export const STORM_SCALE = G_SCALE.slice(0, 5).reverse();

export interface CurrentKp {
  kp: number;
  kind: KpEntry['kind'];
  timeUtc: string;
}

/** Latest 3-hour block that has started (observed, estimated or predicted). */
export function currentKp(entries: KpEntry[], now: Date): CurrentKp | null {
  const past = entries
    .filter((e) => new Date(e.timeUtc).getTime() <= now.getTime())
    .sort((a, b) => a.timeUtc.localeCompare(b.timeUtc));
  const latest = past[past.length - 1];
  return latest ? { kp: latest.kp, kind: latest.kind, timeUtc: latest.timeUtc } : null;
}

export interface DayMax {
  dateUtc: string;
  maxKp: number;
}

/** Max Kp per UTC date, today onward, up to `days` entries. */
export function dailyMaxKp(entries: KpEntry[], now: Date, days: number): DayMax[] {
  const today = now.toISOString().slice(0, 10);
  const byDay = new Map<string, number>();
  for (const e of entries) {
    const date = e.timeUtc.slice(0, 10);
    if (date < today) continue;
    byDay.set(date, Math.max(byDay.get(date) ?? 0, e.kp));
  }
  return [...byDay.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(0, days)
    .map(([dateUtc, maxKp]) => ({ dateUtc, maxKp }));
}

export type KpBand = 'storm' | 'active' | 'quiet';

/** Coarse banding for outlook charts: storm watch / active / quiet. */
export function kpBand(kp: number): KpBand {
  if (kp >= 5) return 'storm';
  if (kp >= 3) return 'active';
  return 'quiet';
}

/** Weekday of a UTC date, Monday = 0 … Sunday = 6, for calendar grids. */
export function isoWeekdayIndex(dateUtc: string): number {
  return (new Date(`${dateUtc}T12:00:00Z`).getUTCDay() + 6) % 7;
}
