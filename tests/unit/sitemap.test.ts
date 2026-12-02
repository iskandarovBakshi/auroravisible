import { describe, test, expect, beforeAll, vi } from 'vitest';
import type { MetadataRoute } from 'next';
import sitemap from '@/app/sitemap';
import { DESTINATIONS } from '@/data/destinations';
import { canonicalPairs, isViewableMonth } from '@/lib/compare';
import { monthlyOddsFor } from '@/lib/odds/monthlyOdds';
import { MONTH_SLUGS } from '@/lib/months';
import { INDEXED_LOCALES, SHIPPED_LOCALES, isIndexedLocale } from '@/i18n/locales';
import { currentTime } from '@/lib/clock';
import { recentStormDays } from '@/features/storm/stormNightData';

/** Home, destinations hub, storm hub, methodology, faq, about, privacy, terms. */
const STATIC_PATH_COUNT = 8;
/** Destination page and its best-time page. */
const PATHS_PER_DESTINATION = 2;

const NOINDEXED_LOCALES = SHIPPED_LOCALES.filter((l) => !isIndexedLocale(l));

/** Months with no darkness, where aurora can't be seen: kept out of the sitemap. */
function darklessMonthCount(): number {
  return DESTINATIONS.flatMap((d) => monthlyOddsFor(d.slug) ?? []).filter(
    (m) => !isViewableMonth(m),
  ).length;
}

describe('sitemap', () => {
  let entries: MetadataRoute.Sitemap;
  let stormNightCount: number;

  beforeAll(async () => {
    vi.stubEnv('SOURCE_FIXTURES', '1');
    vi.stubEnv('FIXED_NOW', '2026-10-11T18:00:00Z');
    entries = await sitemap();
    stormNightCount = (await recentStormDays(currentTime())).length;
  });

  test('includes month pages for every indexed locale plus core routes', () => {
    const urls = entries.map((e) => e.url);
    const monthUrls = urls.filter((u) =>
      new RegExp(`/(${MONTH_SLUGS.join('|')})$`).test(u),
    );
    const monthPaths = DESTINATIONS.length * MONTH_SLUGS.length - darklessMonthCount();
    expect(monthUrls).toHaveLength(monthPaths * INDEXED_LOCALES.length);
    expect(urls).toContain('https://auroravisible.com/tromso/march');
    expect(urls).toContain('https://auroravisible.com/de/tromso/march');
    expect(urls).not.toContain('https://auroravisible.com/az/tromso/march');
    expect(urls).toContain('https://auroravisible.com/methodology');
    expect(urls).toContain('https://auroravisible.com/privacy');
    expect(urls).toContain('https://auroravisible.com/de/terms');
  });

  test('has no URL under a non-indexed locale prefix', () => {
    expect(NOINDEXED_LOCALES.length).toBeGreaterThan(0);
    const prefix = new RegExp(`^https://auroravisible\\.com/(${NOINDEXED_LOCALES.join('|')})(/|$)`);
    const offenders = entries.filter((e) => prefix.test(e.url));
    expect(offenders).toEqual([]);
  });

  test('includes compare pages for every indexed locale with hreflang', () => {
    const urls = entries.map((e) => e.url);
    expect(urls.filter((u) => u.includes('/compare/'))).toHaveLength(
      canonicalPairs().length * INDEXED_LOCALES.length,
    );
    expect(urls).toContain('https://auroravisible.com/compare/tromso-vs-reykjavik');
    const home = entries.find((e) => e.url === 'https://auroravisible.com/');
    expect(home?.alternates?.languages?.de).toBe('https://auroravisible.com/de');
    expect(home?.alternates?.languages?.fr).toBe('https://auroravisible.com/fr');
  });

  test('includes storm nights from the past year for every locale', () => {
    const urls = entries.map((e) => e.url);
    expect(stormNightCount).toBeGreaterThan(0);
    expect(urls).toContain('https://auroravisible.com/storm/2026-10-10');
    expect(urls).toContain('https://auroravisible.com/de/storm/2026-10-10');
    // a quiet day in the fixture stays out
    expect(urls).not.toContain('https://auroravisible.com/storm/2026-10-09');
  });

  test('omits month pages with no darkness to view aurora', () => {
    const urls = entries.map((e) => e.url);
    expect(darklessMonthCount()).toBeGreaterThan(0);
    expect(urls).not.toContain('https://auroravisible.com/tromso/june');
    expect(urls).not.toContain('https://auroravisible.com/de/whitehorse/july');
    expect(urls).not.toContain('https://auroravisible.com/fairbanks/may');
    // Yellowknife and Whitehorse keep May: there is still some darkness
    expect(urls).toContain('https://auroravisible.com/yellowknife/may');
    expect(urls).toContain('https://auroravisible.com/whitehorse/may');
    expect(urls).toContain('https://auroravisible.com/tromso/september');
  });

  test('total URL count is every indexable path once per indexed locale', () => {
    const pathCount =
      STATIC_PATH_COUNT +
      DESTINATIONS.length * (PATHS_PER_DESTINATION + MONTH_SLUGS.length) -
      darklessMonthCount() +
      canonicalPairs().length +
      stormNightCount;
    expect(entries).toHaveLength(INDEXED_LOCALES.length * pathCount);
  });
});
