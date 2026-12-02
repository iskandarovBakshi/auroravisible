import type { MonthlyOdds } from './computeOdds';
import type { Messages } from '@/i18n/types';

export type MonthTone = 'excellent' | 'good' | 'fair' | 'poor' | 'impossible';

export interface MonthDescription {
  tone: MonthTone;
  headline: string;
  paragraphs: string[];
}

const NO_DARKNESS_HOURS = 0.25;
const EQUINOX_MONTHS = new Set([3, 9]);

function toneOf(o: MonthlyOdds): MonthTone {
  if (o.avgDarkHours < NO_DARKNESS_HOURS) return 'impossible';
  if (o.odds >= 45) return 'excellent';
  if (o.odds >= 30) return 'good';
  if (o.odds >= 15) return 'fair';
  return 'poor';
}

/**
 * Data-driven narrative for one destination-month. Pure; localized via
 * the monthCopy section of a message catalog plus a localized month name.
 */
export function describeMonth(
  o: MonthlyOdds,
  destinationName: string,
  monthLabel: string,
  t: Messages['monthCopy'],
): MonthDescription {
  const tone = toneOf(o);
  const paragraphs: string[] = [];

  if (tone === 'impossible') {
    paragraphs.push(t.impossiblePara1(destinationName, monthLabel), t.impossiblePara2(monthLabel));
    return { tone, headline: t.headlineImpossible(destinationName, monthLabel), paragraphs };
  }

  const kpPct = Math.round(o.pKp * 100);
  const clearPct = Math.round(o.pClear * 100);
  const dark = Math.round(o.avgDarkHours);

  paragraphs.push(t.numbersPara(monthLabel, destinationName, dark, kpPct, clearPct));

  if (o.pClear < 0.35 && o.pClear <= o.pKp) {
    paragraphs.push(t.cloudsLimiter(monthLabel));
  } else if (o.pKp < 0.6) {
    paragraphs.push(t.kpLimiter(monthLabel));
  } else {
    paragraphs.push(t.luckLimiter(monthLabel));
  }

  if (EQUINOX_MONTHS.has(o.month)) {
    paragraphs.push(t.equinoxPara(monthLabel));
  }

  const headline =
    tone === 'excellent'
      ? t.headlineExcellent(destinationName, monthLabel, o.odds)
      : tone === 'good'
        ? t.headlineGood(destinationName, monthLabel, o.odds)
        : tone === 'fair'
          ? t.headlineFair(destinationName, monthLabel, o.odds)
          : t.headlinePoor(destinationName, monthLabel, o.odds);
  return { tone, headline, paragraphs };
}
