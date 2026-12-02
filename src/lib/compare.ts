import type { Destination } from '@/lib/types';
import type { MonthlyOdds } from '@/lib/odds/computeOdds';
import { DESTINATIONS, getDestination } from '@/data/destinations';
import type { Messages } from '@/i18n/types';
import { monthName } from '@/lib/months';
import { monthlyOddsFor } from '@/lib/odds/monthlyOdds';

const NO_DARKNESS_HOURS = 0.25;
/** Season-average odds gap (percentage points) below which it's a tie. */
const TIE_MARGIN = 5;

export type Pair = [Destination, Destination];

/** Eight core destinations: every pair among them has a compare page. */
const CORE_SLUGS = new Set([
  'tromso',
  'yellowknife',
  'abisko',
  'fairbanks',
  'saariselka',
  'lofoten',
  'reykjavik',
  'rovaniemi',
]);

/**
 * Compare pages for later destinations: only the matchups people weigh up
 * (neighbours and close rivals), not every pair, to keep the URL count sane.
 */
const CURATED_PAIRS: [string, string][] = [
  ['saariselka', 'levi'],
  ['levi', 'rovaniemi'],
  ['levi', 'abisko'],
  ['levi', 'tromso'],
  ['whitehorse', 'yellowknife'],
  ['whitehorse', 'fairbanks'],
  ['whitehorse', 'reykjavik'],
];

/**
 * Fixes which destination leads each compare URL ("tromso-vs-abisko"). Indexed
 * URLs depend on it, so never reorder it; append new destinations at the end.
 */
export const COMPARE_ORDER = [
  'tromso',
  'yellowknife',
  'abisko',
  'fairbanks',
  'saariselka',
  'levi',
  'lofoten',
  'reykjavik',
  'rovaniemi',
  'whitehorse',
] as const;

const pairKey = (a: string, b: string): string => [a, b].sort().join('|');
const CURATED_KEYS = new Set(CURATED_PAIRS.map(([a, b]) => pairKey(a, b)));

function hasComparePage(a: string, b: string): boolean {
  return (CORE_SLUGS.has(a) && CORE_SLUGS.has(b)) || CURATED_KEYS.has(pairKey(a, b));
}

/** Every pair with a compare page, each in `COMPARE_ORDER`. */
export function canonicalPairs(): Pair[] {
  const ordered = COMPARE_ORDER.map((slug) => getDestination(slug)).filter(
    (d): d is Destination => d !== undefined,
  );
  const pairs: Pair[] = [];
  for (let i = 0; i < ordered.length; i++) {
    for (let j = i + 1; j < ordered.length; j++) {
      if (hasComparePage(ordered[i].slug, ordered[j].slug)) {
        pairs.push([ordered[i], ordered[j]]);
      }
    }
  }
  return pairs;
}

/** Destinations that share a compare page with `slug`, in registry order. */
export function comparePartners(slug: string): Destination[] {
  return DESTINATIONS.filter((d) => d.slug !== slug && hasComparePage(slug, d.slug));
}

export function pairSlug(a: Destination, b: Destination): string {
  return `${a.slug}-vs-${b.slug}`;
}

/** Resolve "x-vs-y" to two distinct destinations with a compare page, else null. */
export function parsePairSlug(slug: string): Pair | null {
  const parts = slug.split('-vs-');
  if (parts.length !== 2) return null;
  const a = getDestination(parts[0]);
  const b = getDestination(parts[1]);
  if (!a || !b || a.slug === b.slug || !hasComparePage(a.slug, b.slug)) return null;
  return [a, b];
}

function compareIndex(destination: Destination): number {
  return (COMPARE_ORDER as readonly string[]).indexOf(destination.slug);
}

/**
 * True when the pair is in canonical (`COMPARE_ORDER`) order. Matches by slug, since
 * localized destinations are copies of the registry objects.
 */
export function isCanonicalOrder([a, b]: Pair): boolean {
  return compareIndex(a) < compareIndex(b);
}

export interface SeasonStats {
  /** Months with any astronomical darkness */
  seasonMonths: number;
  /** Mean odds across viewable months, rounded */
  avgOdds: number;
  /** Mean clear-night share across viewable months, 0-1 */
  avgClear: number;
  bestMonth: MonthlyOdds;
}

/** True when the month has enough darkness for aurora to be seen at all. */
export function isViewableMonth(month: MonthlyOdds): boolean {
  return month.avgDarkHours >= NO_DARKNESS_HOURS;
}

/**
 * Whether a destination's month page may be indexed (0-based month index).
 * Midnight-sun months stay out; a destination without odds data is not judged.
 */
export function isIndexableMonth(slug: string, monthIndex: number): boolean {
  const month = monthlyOddsFor(slug)?.[monthIndex];
  return !month || isViewableMonth(month);
}

export function seasonStats(odds: MonthlyOdds[]): SeasonStats {
  const viewable = odds.filter(isViewableMonth);
  const avgOdds = viewable.reduce((sum, m) => sum + m.odds, 0) / viewable.length;
  const avgClear = viewable.reduce((sum, m) => sum + m.pClear, 0) / viewable.length;
  const bestMonth = viewable.reduce((best, m) => (m.odds > best.odds ? m : best));
  return {
    seasonMonths: viewable.length,
    avgOdds: Math.round(avgOdds),
    avgClear: Math.round(avgClear * 100) / 100,
    bestMonth,
  };
}

export interface CompareSide {
  name: string;
  stats: SeasonStats;
}

export interface CompareResult {
  winnerName: string | null;
  summary: string;
}

/** Plain-language verdict from season-average odds; honest about ties. */
export function compareVerdict(
  a: CompareSide,
  b: CompareSide,
  t: Messages['compare'],
  localeTag = 'en',
): CompareResult {
  const gap = a.stats.avgOdds - b.stats.avgOdds;
  if (Math.abs(gap) < TIE_MARGIN) {
    return {
      winnerName: null,
      summary: t.verdictTie(a.name, a.stats.avgOdds, b.name, b.stats.avgOdds),
    };
  }
  const [winner, loser] = gap > 0 ? [a, b] : [b, a];
  return {
    winnerName: winner.name,
    summary: t.verdictWinner(
      winner.name,
      winner.stats.avgOdds,
      loser.name,
      loser.stats.avgOdds,
      monthName(winner.stats.bestMonth.month, localeTag),
      winner.stats.bestMonth.odds,
    ),
  };
}
