import type { FactorName } from '@/lib/types';
import type { Messages } from '@/i18n/types';
import { toneForScore, type Tone } from '@/lib/score/labels';

/** Sequential ramp step (CSS token) for a 0-10 score. */
const TONE_TOKEN: Record<Tone, string> = {
  yes: 'var(--score-5)',
  good: 'var(--score-4)',
  maybe: 'var(--score-3)',
  unlikely: 'var(--score-2)',
  'very-unlikely': 'var(--score-1)',
  no: 'var(--score-0)',
};

export function scoreColor(score: number): string {
  return TONE_TOKEN[toneForScore(score)];
}

/** Glow intensity 0-1 for the aurora curtain. */
export function glowOf(score: number): number {
  return Math.min(1, Math.max(0, score / 10));
}

/** One-line explanation of what is holding the night back (or not). */
export function limitingCopy(factor: FactorName | null, score: number, m: Messages): string {
  if (score >= 8 || factor === null) return m.limiting.none;
  return m.limiting[factor];
}
