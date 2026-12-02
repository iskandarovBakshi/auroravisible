export type Tone = 'yes' | 'good' | 'maybe' | 'unlikely' | 'very-unlikely' | 'no';

const BANDS: { min: number; tone: Tone }[] = [
  { min: 8, tone: 'yes' },
  { min: 6, tone: 'good' },
  { min: 4, tone: 'maybe' },
  { min: 2, tone: 'unlikely' },
  { min: 0.5, tone: 'very-unlikely' },
  { min: -Infinity, tone: 'no' },
];

/** Score band; headline text comes from the locale catalog. */
export function toneForScore(score: number): Tone {
  return (BANDS.find((b) => score >= b.min) ?? BANDS[BANDS.length - 1]).tone;
}
