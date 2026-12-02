import type { KpEntry } from '@/lib/types';
import type { DayMax } from '@/lib/storm';
import { getKpForecast, getKpHistory } from '@/lib/sources/fetchers';
import { dayTense, entriesOn, mergeKpSeries, stormDays } from '@/lib/stormNights';

const DAY_MS = 86_400_000;
/** How far back the storm-night archive (lists, sitemap) reaches. */
export const ARCHIVE_DAYS = 365;

const utcDate = (d: Date): string => d.toISOString().slice(0, 10);

export interface StormNightData {
  entries: KpEntry[];
  maxKp: number;
  /** True when any block is still a forecast rather than a measurement */
  hasForecast: boolean;
}

/**
 * Kp blocks for one UTC date: GFZ measurements where they exist, NOAA
 * forecast for the rest. Null when neither source covers the date.
 */
export async function loadStormNight(dateUtc: string, now: Date): Promise<StormNightData | null> {
  const tense = dayTense(dateUtc, now);
  const yesterday = utcDate(new Date(now.getTime() - DAY_MS));
  const [history, forecast] = await Promise.all([
    tense === 'upcoming' ? Promise.resolve([]) : getKpHistory(dateUtc, dateUtc, now),
    dateUtc >= yesterday ? getKpForecast() : Promise.resolve([]),
  ]);
  const entries = entriesOn(mergeKpSeries(history ?? [], forecast ?? []), dateUtc);
  if (entries.length === 0) return null;
  return {
    entries,
    maxKp: Math.max(...entries.map((e) => e.kp)),
    hasForecast: entries.some((e) => e.kind !== 'observed'),
  };
}

/** Storm nights over the archive window plus the forecast days, newest first. */
export async function recentStormDays(now: Date): Promise<DayMax[]> {
  const from = utcDate(new Date(now.getTime() - ARCHIVE_DAYS * DAY_MS));
  const [history, forecast] = await Promise.all([
    getKpHistory(from, utcDate(now), now),
    getKpForecast(),
  ]);
  return stormDays(mergeKpSeries(history ?? [], forecast ?? [])).filter((d) => d.dateUtc >= from);
}
