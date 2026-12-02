import type { MetadataRoute } from 'next';
import { DESTINATIONS } from '@/data/destinations';
import { canonicalPairs, isIndexableMonth, pairSlug } from '@/lib/compare';
import { MONTH_SLUGS } from '@/lib/months';
import { SITE_URL, languageAlternates } from '@/features/seo/jsonLd';
import { INDEXED_LOCALES, localeHref } from '@/i18n/locales';
import { currentTime } from '@/lib/clock';
import { recentStormDays } from '@/features/storm/stormNightData';

/** Storm nights change as GFZ data arrives; refresh a few times a day. */
export const revalidate = 21600;

type Entry = MetadataRoute.Sitemap[number];

function entriesFor(
  path: string,
  changeFrequency: Entry['changeFrequency'],
  priority: number,
): Entry[] {
  const languages = languageAlternates(path);
  return INDEXED_LOCALES.map((locale) => ({
    url: `${SITE_URL}${localeHref(locale, path)}`,
    changeFrequency,
    priority,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths: [string, Entry['changeFrequency'], number][] = [
    ['/', 'hourly', 1],
    ['/destinations', 'hourly', 0.9],
    ['/storm', 'hourly', 0.8],
    ['/methodology', 'monthly', 0.5],
    ['/faq', 'monthly', 0.5],
    ['/about', 'yearly', 0.3],
    ['/privacy', 'yearly', 0.3],
    ['/terms', 'yearly', 0.3],
  ];
  for (const d of DESTINATIONS) {
    paths.push([`/${d.slug}`, 'hourly', 0.9]);
    paths.push([`/${d.slug}/best-time`, 'monthly', 0.8]);
    // Midnight-sun months have no darkness, so their pages stay out of the index.
    const monthPaths = MONTH_SLUGS.filter((_, i) => isIndexableMonth(d.slug, i)).map(
      (month): (typeof paths)[number] => [`/${d.slug}/${month}`, 'monthly', 0.7],
    );
    paths.push(...monthPaths);
  }
  for (const [a, b] of canonicalPairs()) paths.push([`/compare/${pairSlug(a, b)}`, 'monthly', 0.7]);
  for (const night of await recentStormDays(currentTime())) {
    paths.push([`/storm/${night.dateUtc}`, 'weekly', 0.6]);
  }
  return paths.flatMap(([path, freq, priority]) => entriesFor(path, freq, priority));
}
