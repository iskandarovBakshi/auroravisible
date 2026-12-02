import type { Destination } from '@/lib/types';
import { LOCALE_META, type Locale } from '@/i18n';

const REGIONAL_INDICATOR_A = 0x1f1e6;

/** "🇳🇴" -> "NO": a flag emoji is two regional-indicator letters. */
export function regionFromFlag(flag: string): string {
  return [...flag]
    .map((c) => String.fromCharCode(65 + (c.codePointAt(0) ?? 0) - REGIONAL_INDICATOR_A))
    .join('');
}

/** Country name in the page's language; English keeps the curated label. */
export function countryLabel(destination: Destination, locale: Locale): string {
  if (locale === 'en') return destination.country;
  try {
    const names = new Intl.DisplayNames([LOCALE_META[locale].intl], { type: 'region' });
    return names.of(regionFromFlag(destination.flag)) ?? destination.country;
  } catch {
    return destination.country;
  }
}
