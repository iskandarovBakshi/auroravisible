import type { MonthlyOdds } from '@/lib/odds/computeOdds';

const NO_DARKNESS_HOURS = 0.25;

/** The viewable month with the highest odds, or null if none qualify. */
export function bestMonthOf(odds: MonthlyOdds[]): MonthlyOdds | null {
  const viewable = odds.filter((m) => m.avgDarkHours >= NO_DARKNESS_HOURS);
  if (viewable.length === 0) return null;
  return viewable.reduce((best, m) => (m.odds > best.odds ? m : best));
}
