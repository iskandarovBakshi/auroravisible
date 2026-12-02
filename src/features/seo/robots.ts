import type { Metadata } from 'next';
import { isIndexedLocale, type Locale } from '@/i18n/locales';

const NOINDEX_FOLLOW = { index: false, follow: true } as const;

/**
 * Page-level `robots` metadata. Next merges metadata shallowly, so a page that sets
 * `robots` replaces the layout's; pages must route through this to keep
 * non-indexed locales noindexed. Returns undefined when the page may be indexed.
 */
export function localeRobots(locale: Locale, isPageIndexable = true): Metadata['robots'] {
  return isIndexedLocale(locale) && isPageIndexable ? undefined : { ...NOINDEX_FOLLOW };
}
