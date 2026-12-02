/** All planned locales; SHIPPED_LOCALES grows as catalogs land. */

export const DEFAULT_LOCALE = 'en';

export const SHIPPED_LOCALES = ['en', 'de', 'fr', 'es', 'ru', 'tr', 'az', 'ja', 'zh', 'ar', 'zh-Hant', 'ko', 'th', 'id', 'hi', 'pt', 'it'] as const;

export type Locale = (typeof SHIPPED_LOCALES)[number];

export interface LocaleMeta {
  /** BCP-47 tag for <html lang> and hreflang */
  tag: string;
  /** Tag used for Intl date/number formatting */
  intl: string;
  /** Native name for the language switcher */
  name: string;
  dir: 'ltr' | 'rtl';
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: { tag: 'en', intl: 'en-GB', name: 'English', dir: 'ltr' },
  de: { tag: 'de', intl: 'de', name: 'Deutsch', dir: 'ltr' },
  fr: { tag: 'fr', intl: 'fr', name: 'Français', dir: 'ltr' },
  es: { tag: 'es', intl: 'es', name: 'Español', dir: 'ltr' },
  ru: { tag: 'ru', intl: 'ru', name: 'Русский', dir: 'ltr' },
  tr: { tag: 'tr', intl: 'tr', name: 'Türkçe', dir: 'ltr' },
  az: { tag: 'az', intl: 'az', name: 'Azərbaycanca', dir: 'ltr' },
  ja: { tag: 'ja', intl: 'ja', name: '日本語', dir: 'ltr' },
  zh: { tag: 'zh', intl: 'zh-CN', name: '简体中文', dir: 'ltr' },
  // Latin digit numbering keeps Intl output consistent with the Latin digits in the catalog.
  ar: { tag: 'ar', intl: 'ar-u-nu-latn', name: 'العربية', dir: 'rtl' },
  'zh-Hant': { tag: 'zh-Hant', intl: 'zh-Hant', name: '繁體中文', dir: 'ltr' },
  ko: { tag: 'ko', intl: 'ko', name: '한국어', dir: 'ltr' },
  th: { tag: 'th', intl: 'th', name: 'ไทย', dir: 'ltr' },
  id: { tag: 'id', intl: 'id', name: 'Bahasa Indonesia', dir: 'ltr' },
  hi: { tag: 'hi', intl: 'hi', name: 'हिन्दी', dir: 'ltr' },
  pt: { tag: 'pt', intl: 'pt', name: 'Português', dir: 'ltr' },
  it: { tag: 'it', intl: 'it', name: 'Italiano', dir: 'ltr' },
};

/** Shipped locales ordered for display: English first, then alphabetical by native name. */
export const SWITCHER_LOCALES: readonly Locale[] = [
  DEFAULT_LOCALE,
  ...SHIPPED_LOCALES.filter((l) => l !== DEFAULT_LOCALE).sort((a, b) =>
    LOCALE_META[a].name.localeCompare(LOCALE_META[b].name, 'en'),
  ),
];

export function isLocale(value: string): value is Locale {
  return (SHIPPED_LOCALES as readonly string[]).includes(value);
}

/** Locales kept out of the index (noindex, follow): still browsable and in the switcher. */
const NOINDEXED_LOCALES = ['hi', 'az', 'ar', 'ko', 'tr'] as const satisfies readonly Locale[];

/** A shipped locale that may be indexed. */
export type IndexedLocale = Exclude<Locale, (typeof NOINDEXED_LOCALES)[number]>;

export function isIndexedLocale(value: string): value is IndexedLocale {
  return isLocale(value) && !(NOINDEXED_LOCALES as readonly string[]).includes(value);
}

/** Locales that go in the sitemap and hreflang and may be indexed. */
export const INDEXED_LOCALES: readonly IndexedLocale[] = SHIPPED_LOCALES.filter(isIndexedLocale);

/** Path prefix for a locale ('' for the default). */
export function localePrefix(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '' : `/${locale}`;
}

/** Localized href for an unprefixed path ('/tromso' -> '/de/tromso'). */
export function localeHref(locale: Locale, path: string): string {
  const prefix = localePrefix(locale);
  if (path === '/') return prefix === '' ? '/' : prefix;
  return `${prefix}${path}`;
}

/** Current path with any locale prefix removed ('/de/faq' -> '/faq'). */
export function unprefixedPath(pathname: string): string {
  const [, first, ...rest] = pathname.split('/');
  if (first && isLocale(first)) return `/${rest.join('/')}`;
  return pathname;
}
