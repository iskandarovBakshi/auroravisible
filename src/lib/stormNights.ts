import type { KpEntry } from '@/lib/types';
import type { DayMax } from '@/lib/storm';

/** Daily max Kp at which a date counts as a storm night (NOAA G1). */
export const STORM_KP = 5;
/** How far ahead the NOAA forecast reaches, in days. */
const FORECAST_HORIZON_DAYS = 3;
/** First year of the GFZ Kp record. */
const FIRST_RECORD_DATE = '1932-01-01';
const DAY_MS = 86_400_000;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const utcDate = (d: Date): string => d.toISOString().slice(0, 10);

/** A real YYYY-MM-DD date inside the Kp record and forecast horizon, else null. */
export function parseStormDate(raw: string, now: Date): string | null {
  if (!DATE_RE.test(raw)) return null;
  const parsed = new Date(`${raw}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || utcDate(parsed) !== raw) return null;
  if (raw < FIRST_RECORD_DATE) return null;
  const horizon = utcDate(new Date(now.getTime() + FORECAST_HORIZON_DAYS * DAY_MS));
  return raw > horizon ? null : raw;
}

export type DayTense = 'past' | 'today' | 'upcoming';

export function dayTense(dateUtc: string, now: Date): DayTense {
  const today = utcDate(now);
  if (dateUtc < today) return 'past';
  return dateUtc === today ? 'today' : 'upcoming';
}

/** Union of two Kp series; measured history wins over forecast for the same block. */
export function mergeKpSeries(history: KpEntry[], forecast: KpEntry[]): KpEntry[] {
  const byTime = new Map(forecast.map((e) => [e.timeUtc, e]));
  for (const e of history) byTime.set(e.timeUtc, e);
  return [...byTime.values()].sort((a, b) => a.timeUtc.localeCompare(b.timeUtc));
}

export function entriesOn(entries: KpEntry[], dateUtc: string): KpEntry[] {
  return entries.filter((e) => e.timeUtc.startsWith(dateUtc));
}

/** Days whose max Kp reaches STORM_KP, newest first. */
export function stormDays(entries: KpEntry[]): DayMax[] {
  const byDay = new Map<string, number>();
  for (const e of entries) {
    const date = e.timeUtc.slice(0, 10);
    byDay.set(date, Math.max(byDay.get(date) ?? 0, e.kp));
  }
  return [...byDay.entries()]
    .filter(([, maxKp]) => maxKp >= STORM_KP)
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([dateUtc, maxKp]) => ({ dateUtc, maxKp }));
}

export type Reach = 'visible' | 'horizon' | 'none';

const REACH_ORDER: Record<Reach, number> = { visible: 0, horizon: 1, none: 2 };
/** Kp below the threshold at which aurora may still show low on the horizon. */
const HORIZON_MARGIN = 1;

export interface PlaceReach<P> {
  place: P;
  reach: Reach;
}

/** Grade each place by its own Kp threshold; best reach first, then lowest threshold. */
export function visibilityAt<P extends { kpThreshold: number }>(
  kp: number,
  places: P[],
): PlaceReach<P>[] {
  const reachOf = (threshold: number): Reach =>
    kp >= threshold ? 'visible' : kp >= threshold - HORIZON_MARGIN ? 'horizon' : 'none';
  return places
    .map((place) => ({ place, reach: reachOf(place.kpThreshold) }))
    .sort(
      (a, b) =>
        REACH_ORDER[a.reach] - REACH_ORDER[b.reach] || a.place.kpThreshold - b.place.kpThreshold,
    );
}
