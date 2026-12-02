import type { Destination } from '@/lib/types';
import { DESTINATIONS } from '@/data/destinations';
import { isViewableMonth } from '@/lib/compare';
import { monthlyOddsFor } from '@/lib/odds/monthlyOdds';
import { monthSlug } from '@/lib/months';

export interface MatrixMonth {
  month: number;
  slug: string;
  odds: number;
}

export interface MatrixRow {
  destination: Destination;
  months: MatrixMonth[];
}

/** Each destination's viewable months, in calendar order, for the month index. */
export function monthMatrixRows(): MatrixRow[] {
  return DESTINATIONS.map((destination) => {
    const odds = monthlyOddsFor(destination.slug) ?? [];
    const months = odds
      .filter(isViewableMonth)
      .map((m) => ({ month: m.month, slug: monthSlug(m.month), odds: m.odds }))
      .sort((a, b) => a.month - b.month);
    return { destination, months };
  });
}
