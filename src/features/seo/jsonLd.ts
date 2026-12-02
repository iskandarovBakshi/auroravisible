import type { Destination } from '@/lib/types';

export const SITE_URL = 'https://auroravisible.com';
export const SITE_NAME = 'Aurora Visible';

type JsonLd = Record<string, unknown>;

export function websiteJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description:
      'Live northern lights visibility scores and month-by-month odds for the world’s best aurora destinations.',
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqItemsJsonLd(items: { q: string; a: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function faqJsonLd(destination: Destination): JsonLd {
  return faqItemsJsonLd(destination.faq);
}

export function placeJsonLd(destination: Destination): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: destination.name,
    description: destination.intro,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: destination.coords.lat,
      longitude: destination.coords.lon,
    },
    touristType: 'Aurora watchers',
  };
}

/** Serialize for a <script type="application/ld+json"> tag. */
export function jsonLdString(...objects: JsonLd[]): string {
  return JSON.stringify(objects.length === 1 ? objects[0] : objects);
}

import { INDEXED_LOCALES, LOCALE_META, localeHref } from '@/i18n/locales';

/** hreflang alternates (indexed locales + x-default) for an unprefixed path. */
export function languageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of INDEXED_LOCALES) {
    languages[LOCALE_META[locale].tag] = `${SITE_URL}${localeHref(locale, path)}`;
  }
  languages['x-default'] = `${SITE_URL}${path}`;
  return languages;
}
