import generated from '@/data/generated/monthly-odds.json';
import type { MonthlyOdds } from './computeOdds';

interface GeneratedOdds {
  generated: string;
  kpYears: [number, number];
  cloudYears: [number, number];
  destinations: Record<string, MonthlyOdds[]>;
}

const data = generated as unknown as GeneratedOdds;

export function monthlyOddsFor(slug: string): MonthlyOdds[] | null {
  return data.destinations[slug] ?? null;
}

export const ODDS_META = {
  generated: data.generated,
  kpYears: data.kpYears,
  cloudYears: data.cloudYears,
};
