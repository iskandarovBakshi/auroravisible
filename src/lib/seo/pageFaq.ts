import type { MonthlyOdds } from '@/lib/odds/computeOdds';
import type { Messages } from '@/i18n/types';
import { isViewableMonth, seasonStats } from '@/lib/compare';
import { monthName } from '@/lib/months';

/**
 * FAQPage items for the month, best-time and compare pages. Answers restate
 * what the page already shows, so the markup never claims more than the page.
 */
export interface FaqItem {
  q: string;
  a: string;
}

type PageFaqCopy = Messages['pageFaq'];

const ELSEWHERE_COUNT = 3;

export interface SeasonRange {
  /** 1-12 */
  from: number;
  /** 1-12; may be earlier than `from` when the season wraps the new year */
  to: number;
  months: number;
}

/** Longest run of viewable months, wrapping December into January. */
export function seasonRange(odds: MonthlyOdds[]): SeasonRange | null {
  const viewable = odds.map(isViewableMonth);
  const count = viewable.filter(Boolean).length;
  if (count === 0) return null;
  if (count === 12) return { from: 1, to: 12, months: 12 };

  let best: SeasonRange | null = null;
  for (let i = 0; i < 12; i++) {
    const startsRun = viewable[i] && !viewable[(i + 11) % 12];
    if (!startsRun) continue;
    let length = 0;
    while (viewable[(i + length) % 12]) length++;
    if (!best || length > best.months) {
      best = { from: i + 1, to: ((i + length - 1) % 12) + 1, months: length };
    }
  }
  return best;
}

export interface MonthFaqInput {
  destinationName: string;
  monthLabel: string;
  /** The page's own headline and opening paragraph, already localized */
  answerParts: string[];
  /** Other destinations this month, best first */
  elsewhere: { name: string; odds: number }[];
}

export function monthPageFaq(
  input: MonthFaqInput,
  t: PageFaqCopy,
  localeTag: string,
): FaqItem[] {
  const items: FaqItem[] = [
    {
      q: t.monthOddsQ(input.destinationName, input.monthLabel),
      a: input.answerParts.join(' '),
    },
  ];
  const top = input.elsewhere.filter((e) => e.odds > 0).slice(0, ELSEWHERE_COUNT);
  if (top.length > 0) {
    const list = new Intl.ListFormat(localeTag, { type: 'conjunction' }).format(
      top.map((e) => `${e.name} (${e.odds}%)`),
    );
    items.push({ q: t.monthElsewhereQ(input.monthLabel), a: t.monthElsewhereA(input.monthLabel, list) });
  }
  return items;
}

export function bestTimeFaq(
  destinationName: string,
  odds: MonthlyOdds[],
  t: PageFaqCopy,
  localeTag: string,
): FaqItem[] {
  const season = seasonRange(odds);
  if (!season) return [];
  const best = seasonStats(odds).bestMonth;
  const seasonAnswer =
    season.months === 12
      ? t.seasonAllYearA(destinationName)
      : t.seasonA(
          destinationName,
          monthName(season.from, localeTag),
          monthName(season.to, localeTag),
          season.months,
        );
  return [
    {
      q: t.bestTimeQ(destinationName),
      a: t.bestTimeA(destinationName, monthName(best.month, localeTag), best.odds),
    },
    { q: t.seasonQ(destinationName), a: seasonAnswer },
  ];
}

export function compareFaq(aName: string, bName: string, summary: string, t: PageFaqCopy): FaqItem[] {
  return [{ q: t.compareQ(aName, bName), a: summary }];
}
