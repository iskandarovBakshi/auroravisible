import type { Destination } from '@/lib/types';
import type { Locale } from '@/i18n/locales';
import { de } from './de';
import { fr } from './fr';
import { es } from './es';
import { ru } from './ru';
import { tr } from './tr';
import { az } from './az';
import { ja } from './ja';
import { zh } from './zh';
import { ar } from './ar';
import { zhHant } from './zh-hant';
import { ko } from './ko';
import { th } from './th';
import { id } from './id';
import { hi } from './hi';
import { pt } from './pt';
import { it } from './it';

/** Per-locale overrides of the human-written destination prose. */
export interface DestinationL10n {
  tagline: string;
  intro: string;
  /** By viewspot name (names themselves stay untranslated) */
  viewspotDescriptions: Record<string, string>;
  faq: { q: string; a: string }[];
}

export const OVERRIDES: Partial<Record<Locale, Record<string, DestinationL10n>>> = {
  de, fr, es, ru, tr, az, ja, zh, ar,
  'zh-Hant': zhHant, ko, th, id, hi, pt, it,
};

export function localizeDestination(destination: Destination, locale: Locale): Destination {
  const l10n = OVERRIDES[locale]?.[destination.slug];
  if (!l10n) return destination;
  return {
    ...destination,
    tagline: l10n.tagline,
    intro: l10n.intro,
    viewspots: destination.viewspots.map((spot) => ({
      ...spot,
      description: l10n.viewspotDescriptions[spot.name] ?? spot.description,
    })),
    faq: l10n.faq,
  };
}
