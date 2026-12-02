import { describe, test, expect } from 'vitest';
import {
  canonicalPairs,
  comparePartners,
  parsePairSlug,
  pairSlug,
  seasonStats,
  COMPARE_ORDER,
  compareVerdict,
  isCanonicalOrder,
  isIndexableMonth,
} from '@/lib/compare';
import { DESTINATIONS } from '@/data/destinations';
import { localizeDestination } from '@/data/destinations/i18n';
import { en } from '@/i18n/messages/en';
import type { MonthlyOdds } from '@/lib/odds/computeOdds';

function year(oddsByMonth: number[], clear = 0.5): MonthlyOdds[] {
  return oddsByMonth.map((odds, i) => ({
    month: i + 1,
    odds,
    pKp: 0.9,
    pClear: clear,
    avgDarkHours: odds === 0 ? 0 : 10,
  }));
}

describe('pair slugs', () => {
  test('canonicalPairs has every core pair plus curated ones, in registry order', () => {
    const pairs = canonicalPairs();
    const slugs = pairs.map((p) => pairSlug(p[0], p[1]));
    expect(pairs).toHaveLength(35);
    expect(new Set(slugs).size).toBe(35);
    for (const slug of ['tromso-vs-reykjavik', 'yellowknife-vs-fairbanks', 'saariselka-vs-rovaniemi']) {
      expect(slugs).toContain(slug);
    }
    expect(slugs).toContain('tromso-vs-levi');
    for (const pair of pairs) expect(isCanonicalOrder(pair)).toBe(true);
    // tromso is first in the registry, so it leads its pairs
    expect(pairs[0][0].slug).toBe('tromso');
  });

  test('COMPARE_ORDER covers exactly the registry', () => {
    expect([...COMPARE_ORDER].sort()).toEqual(DESTINATIONS.map((d) => d.slug).sort());
  });

  test('compare URLs keep their order when the registry is reordered', () => {
    const slugs = canonicalPairs().map((p) => pairSlug(p[0], p[1]));
    expect(slugs).toContain('yellowknife-vs-rovaniemi');
    expect(slugs).not.toContain('rovaniemi-vs-yellowknife');
  });

  test('parsePairSlug resolves both destinations', () => {
    const pair = parsePairSlug('tromso-vs-reykjavik');
    expect(pair?.[0].slug).toBe('tromso');
    expect(pair?.[1].slug).toBe('reykjavik');
  });

  test('parsePairSlug rejects junk, self-pairs and unknown slugs', () => {
    expect(parsePairSlug('tromso-vs-tromso')).toBeNull();
    expect(parsePairSlug('tromso-vs-narnia')).toBeNull();
    expect(parsePairSlug('tromso')).toBeNull();
  });

  test('parsePairSlug rejects pairs that are not curated', () => {
    expect(parsePairSlug('levi-vs-whitehorse')).toBeNull();
    // either order of a curated pair resolves, so the page can redirect
    expect(parsePairSlug('whitehorse-vs-yellowknife')?.[0].slug).toBe('whitehorse');
  });

  test('comparePartners lists only destinations with a compare page', () => {
    const whitehorse = comparePartners('whitehorse').map((d) => d.slug);
    expect(whitehorse).toEqual(expect.arrayContaining(['yellowknife', 'fairbanks', 'reykjavik']));
    expect(whitehorse).not.toContain('levi');
    // core destinations pair with every other core one
    const tromso = comparePartners('tromso').map((d) => d.slug);
    expect(tromso).toEqual(expect.arrayContaining(['yellowknife', 'rovaniemi', 'saariselka', 'levi']));
  });
});

describe('seasonStats', () => {
  test('averages only viewable months and finds the best one', () => {
    const stats = seasonStats(year([30, 20, 0, 0, 0, 0, 0, 0, 0, 40, 0, 0]));
    expect(stats.seasonMonths).toBe(3);
    expect(stats.avgOdds).toBe(30); // (30+20+40)/3
    expect(stats.bestMonth.month).toBe(10);
  });
});

describe('compareVerdict', () => {
  test('names the destination with higher season-average odds as the winner', () => {
    const a = seasonStats(year([50, 50, 50, 0, 0, 0, 0, 0, 50, 50, 50, 50]));
    const b = seasonStats(year([20, 20, 20, 0, 0, 0, 0, 0, 20, 20, 20, 20]));
    const v = compareVerdict({ name: 'Yellowknife', stats: a }, { name: 'Reykjavík', stats: b }, en.compare);
    expect(v.winnerName).toBe('Yellowknife');
    expect(v.summary).toContain('Yellowknife');
  });

  test('close calls are reported as a tie', () => {
    const a = seasonStats(year([31, 30, 30, 0, 0, 0, 0, 0, 30, 30, 30, 30]));
    const b = seasonStats(year([30, 29, 30, 0, 0, 0, 0, 0, 30, 30, 29, 30]));
    const v = compareVerdict({ name: 'A', stats: a }, { name: 'B', stats: b }, en.compare);
    expect(v.winnerName).toBeNull();
  });
});

describe('isCanonicalOrder', () => {
  test('treats localized destination copies like the registry originals', () => {
    const [first, second] = DESTINATIONS;
    const localizedSecond = localizeDestination(second, 'de');
    // localized copies are new objects, so identity lookups would miss them
    expect(localizedSecond).not.toBe(second);
    expect(isCanonicalOrder([localizedSecond, first])).toBe(false);
    expect(isCanonicalOrder([first, localizedSecond])).toBe(true);
  });

  test('every localized pair resolves to a canonical slug', () => {
    const canonical = new Set(canonicalPairs().map(([a, b]) => pairSlug(a, b)));
    for (const d of DESTINATIONS) {
      const local = localizeDestination(d, 'de');
      for (const other of comparePartners(d.slug)) {
        const slug = isCanonicalOrder([local, other])
          ? pairSlug(local, other)
          : pairSlug(other, local);
        expect(canonical.has(slug)).toBe(true);
      }
    }
  });
});

describe('isIndexableMonth', () => {
  test('is false for a midnight-sun month and true for an in-season one', () => {
    // Tromsø: June (index 5) has no darkness, March (index 2) does
    expect(isIndexableMonth('tromso', 5)).toBe(false);
    expect(isIndexableMonth('tromso', 2)).toBe(true);
  });

  test('treats a destination without odds data as indexable', () => {
    expect(isIndexableMonth('narnia', 5)).toBe(true);
  });
});
