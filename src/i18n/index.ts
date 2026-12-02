import type { Messages } from './types';
import type { Locale } from './locales';
import { en } from './messages/en';
import { de } from './messages/de';
import { fr } from './messages/fr';
import { es } from './messages/es';
import { ru } from './messages/ru';
import { tr } from './messages/tr';
import { az } from './messages/az';
import { ja } from './messages/ja';
import { zh } from './messages/zh';
import { ar } from './messages/ar';
import { zhHant } from './messages/zh-hant';
import { ko } from './messages/ko';
import { th } from './messages/th';
import { id } from './messages/id';
import { hi } from './messages/hi';
import { pt } from './messages/pt';
import { it } from './messages/it';

const MESSAGES: Record<Locale, Messages> = {
  en, de, fr, es, ru, tr, az, ja, zh, ar,
  'zh-Hant': zhHant, ko, th, id, hi, pt, it,
};

export function getMessages(locale: Locale): Messages {
  return MESSAGES[locale];
}

export { LOCALE_META, SHIPPED_LOCALES, DEFAULT_LOCALE, isLocale, localeHref, localePrefix } from './locales';
export type { Locale } from './locales';
export type { Messages } from './types';
