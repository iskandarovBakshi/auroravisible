import { describe, test, expect } from 'vitest';
import { bestTimeFaq, compareFaq, monthPageFaq, seasonRange } from '@/lib/seo/pageFaq';
import { en } from '@/i18n/messages/en';
import type { MonthlyOdds } from '@/lib/odds/computeOdds';

function year(oddsByMonth: number[]): MonthlyOdds[] {
  return oddsByMonth.map((odds, i) => ({
    month: i + 1,
    odds,
    pKp: 0.9,
    pClear: 0.5,
    avgDarkHours: odds === 0 ? 0 : 10,
  }));
}

// Arctic-style season: dark Aug-Apr, midnight sun May-Jul
const ARCTIC = year([30, 35, 40, 20, 0, 0, 0, 5, 38, 30, 25, 28]);

describe('seasonRange', () => {
  test('finds a season that wraps the new year', () => {
    expect(seasonRange(ARCTIC)).toEqual({ from: 8, to: 4, months: 9 });
  });

  test('reports a year-round season', () => {
    expect(seasonRange(year(Array(12).fill(10)))).toEqual({ from: 1, to: 12, months: 12 });
  });

  test('returns null when no month is dark', () => {
    expect(seasonRange(year(Array(12).fill(0)))).toBeNull();
  });
});

describe('monthPageFaq', () => {
  test('answers the odds question with the page headline and numbers', () => {
    const items = monthPageFaq(
      {
        destinationName: 'Tromsø',
        monthLabel: 'December',
        answerParts: ['Headline.', 'Numbers paragraph.'],
        elsewhere: [],
      },
      en.pageFaq,
      'en',
    );
    expect(items).toHaveLength(1);
    expect(items[0].q).toContain('Tromsø');
    expect(items[0].q).toContain('December');
    expect(items[0].a).toBe('Headline. Numbers paragraph.');
  });

  test('adds an elsewhere answer naming the top three with odds', () => {
    const items = monthPageFaq(
      {
        destinationName: 'Tromsø',
        monthLabel: 'December',
        answerParts: ['Headline.'],
        elsewhere: [
          { name: 'Abisko', odds: 50 },
          { name: 'Yellowknife', odds: 48 },
          { name: 'Fairbanks', odds: 40 },
          { name: 'Reykjavik', odds: 20 },
        ],
      },
      en.pageFaq,
      'en',
    );
    expect(items).toHaveLength(2);
    expect(items[1].a).toContain('Abisko (50%)');
    expect(items[1].a).toContain('Fairbanks (40%)');
    expect(items[1].a).not.toContain('Reykjavik');
  });

  test('skips destinations with zero odds in the elsewhere answer', () => {
    const items = monthPageFaq(
      {
        destinationName: 'Tromsø',
        monthLabel: 'June',
        answerParts: ['Headline.'],
        elsewhere: [{ name: 'Abisko', odds: 0 }],
      },
      en.pageFaq,
      'en',
    );
    expect(items).toHaveLength(1);
  });
});

describe('bestTimeFaq', () => {
  test('names the best month and the season span', () => {
    const items = bestTimeFaq('Tromsø', ARCTIC, en.pageFaq, 'en');
    expect(items).toHaveLength(2);
    expect(items[0].a).toContain('March');
    expect(items[0].a).toContain('40%');
    expect(items[1].a).toContain('August');
    expect(items[1].a).toContain('April');
  });

  test('omits the season question when there is no dark month', () => {
    expect(bestTimeFaq('Nowhere', year(Array(12).fill(0)), en.pageFaq, 'en')).toEqual([]);
  });
});

describe('compareFaq', () => {
  test('uses the verdict summary as the answer', () => {
    const [item] = compareFaq('Tromsø', 'Reykjavik', 'Tromsø wins.', en.pageFaq);
    expect(item.q).toContain('Tromsø');
    expect(item.q).toContain('Reykjavik');
    expect(item.a).toBe('Tromsø wins.');
  });
});
