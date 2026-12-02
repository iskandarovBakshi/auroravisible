import type { Coords } from '@/lib/types';
import type { DailyMaxKp } from './parseGfzKp';
import { sunAltitudeDeg } from '@/lib/astro/darkness';
import { DARK_ALT_DEG } from '@/lib/score/factors';
import { nightOf } from '@/lib/time';

/** Cloud-cover percent below which an hour counts as a viewing window. */
export const CLEAR_CLOUD_PCT = 40;

export interface MonthNightStats {
  month: number;
  nights: number;
  /** Fraction of nights with at least one clear dark hour */
  pClear: number;
  avgDarkHours: number;
}

export interface MonthlyOdds {
  month: number;
  /** 0-100: chance a given night offers an aurora-worthy window */
  odds: number;
  pKp: number;
  pClear: number;
  avgDarkHours: number;
}

/** Per-month (index 0-11) fraction of days with daily max Kp >= threshold. */
export function monthlyPKp(days: DailyMaxKp[], kpThreshold: number): number[] {
  const total = Array(12).fill(0);
  const hit = Array(12).fill(0);
  for (const d of days) {
    const month = Number(d.dateUtc.slice(5, 7)) - 1;
    total[month]++;
    if (d.maxKp >= kpThreshold) hit[month]++;
  }
  return total.map((t, i) => (t === 0 ? 0 : hit[i] / t));
}

export interface ClimatologyHour {
  timeUtc: string;
  cloudTotal: number;
}

interface NightAccumulator {
  darkHours: number;
  clearDarkHours: number;
}

/**
 * Per-month night statistics from historical hourly cloud cover: how many
 * dark hours a night has, and whether it offered a clear viewing window.
 */
export function monthlyNightStats(
  hours: ClimatologyHour[],
  coords: Coords,
  timezone: string,
): MonthNightStats[] {
  const nights = new Map<string, NightAccumulator>();
  for (const hour of hours) {
    const night = nightOf(hour.timeUtc, timezone);
    if (!night) continue;
    const midpoint = new Date(new Date(hour.timeUtc).getTime() + 1800_000);
    const isDark = sunAltitudeDeg(midpoint, coords.lat, coords.lon) <= DARK_ALT_DEG;
    if (!isDark) continue;
    const acc = nights.get(night) ?? { darkHours: 0, clearDarkHours: 0 };
    nights.set(night, {
      darkHours: acc.darkHours + 1,
      clearDarkHours: acc.clearDarkHours + (hour.cloudTotal < CLEAR_CLOUD_PCT ? 1 : 0),
    });
  }

  // Every night in the data range counts, including ones with zero dark hours.
  const nightKeys = new Set<string>();
  for (const hour of hours) {
    const night = nightOf(hour.timeUtc, timezone);
    if (night) nightKeys.add(night);
  }

  const byMonth = Array.from({ length: 12 }, (_, i) => ({
    month: i + 1,
    nights: 0,
    clearNights: 0,
    darkHourSum: 0,
  }));
  for (const key of nightKeys) {
    const month = Number(key.slice(5, 7)) - 1;
    const acc = nights.get(key) ?? { darkHours: 0, clearDarkHours: 0 };
    byMonth[month].nights++;
    byMonth[month].darkHourSum += acc.darkHours;
    if (acc.clearDarkHours >= 1) byMonth[month].clearNights++;
  }

  return byMonth.map((m) => ({
    month: m.month,
    nights: m.nights,
    pClear: m.nights === 0 ? 0 : m.clearNights / m.nights,
    avgDarkHours: m.nights === 0 ? 0 : m.darkHourSum / m.nights,
  }));
}

/** Combine Kp climatology and sky climatology into displayed odds. */
export function assembleMonthlyOdds(
  pKpByMonth: number[],
  stats: MonthNightStats[],
): MonthlyOdds[] {
  return stats.map((s, i) => {
    const noDarkness = s.avgDarkHours < 0.25;
    const pKp = Math.round(pKpByMonth[i] * 1000) / 1000;
    const pClear = Math.round(s.pClear * 1000) / 1000;
    return {
      month: s.month,
      odds: noDarkness ? 0 : Math.round(100 * pKp * pClear),
      pKp,
      pClear,
      avgDarkHours: Math.round(s.avgDarkHours * 10) / 10,
    };
  });
}
