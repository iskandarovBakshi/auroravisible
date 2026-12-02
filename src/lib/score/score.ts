import type { FactorName, FactorSet } from '@/lib/types';

/** Multiply the four factors into a 0-10 score, one decimal. */
export function scoreBlock(factors: FactorSet): number {
  const raw = 10 * factors.darkness * factors.geomagnetic * factors.sky * factors.moon;
  return Math.round(raw * 10) / 10;
}

/** The weakest factor — what to blame in the verdict copy. */
export function limitingFactorOf(factors: FactorSet): FactorName {
  const entries = Object.entries(factors) as [FactorName, number][];
  return entries.reduce((min, cur) => (cur[1] < min[1] ? cur : min))[0];
}
