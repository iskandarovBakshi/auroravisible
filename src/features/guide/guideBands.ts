import type { FactorName } from '@/lib/types';
import type { Locale } from '@/i18n';
import { toneForScore, type Tone } from '@/lib/score/labels';
import { scoreColor } from '@/features/verdict/tone';
import { ar } from './copy/ar';
import { az } from './copy/az';
import { de } from './copy/de';
import { en } from './copy/en';
import { es } from './copy/es';
import { fr } from './copy/fr';
import { hi } from './copy/hi';
import { id } from './copy/id';
import { it } from './copy/it';
import { ja } from './copy/ja';
import { ko } from './copy/ko';
import { pt } from './copy/pt';
import { ru } from './copy/ru';
import { th } from './copy/th';
import { tr } from './copy/tr';
import { zh } from './copy/zh';
import { zhHant } from './copy/zh-hant';

export const GUIDE_BANDS = ['go', 'head-out', 'ready', 'glance', 'rest'] as const;
export type GuideBand = (typeof GUIDE_BANDS)[number];

/** Lowest score in each band; drives the band's color on the ramp. */
export const BAND_FLOOR: Record<GuideBand, number> = {
  go: 8,
  'head-out': 6,
  ready: 4,
  glance: 2,
  rest: 0,
};

const BAND_BY_TONE: Record<Tone, GuideBand> = {
  yes: 'go',
  good: 'head-out',
  maybe: 'ready',
  unlikely: 'glance',
  'very-unlikely': 'rest',
  no: 'rest',
};

export function guideBandFor(score: number): GuideBand {
  return BAND_BY_TONE[toneForScore(score)];
}

/** The ramp's bottom step is near the tile color, so "rest" uses faint ice. */
export function bandColor(band: GuideBand): string {
  return band === 'rest' ? 'var(--ice-faint)' : scoreColor(BAND_FLOOR[band]);
}

interface GuideEntry {
  title: string;
  body: string;
}

export interface ScoreGuideCopy {
  heading: string;
  intro: string;
  bands: Record<GuideBand, GuideEntry & { range: string }>;
  reasonsHeading: string;
  reasons: Record<FactorName, GuideEntry>;
  tonightChip: string;
}

const COPY: Record<Locale, ScoreGuideCopy> = {
  en, de, fr, es, ru, tr, az, ja, zh, ar, 'zh-Hant': zhHant, ko, th, id, hi, pt, it,
};

export function getScoreGuideCopy(locale: Locale): ScoreGuideCopy {
  return COPY[locale];
}
