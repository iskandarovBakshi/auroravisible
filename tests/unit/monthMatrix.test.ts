import { describe, test, expect } from 'vitest';
import { isViewableMonth } from '@/lib/compare';
import { monthMatrixRows } from '@/features/destinations/monthMatrixRows';
import { DESTINATIONS } from '@/data/destinations';
import type { MonthlyOdds } from '@/lib/odds/computeOdds';

function month(avgDarkHours: number): MonthlyOdds {
  return { month: 6, odds: 0, pKp: 0.9, pClear: 0.5, avgDarkHours };
}

describe('isViewableMonth', () => {
  test('rejects months without real darkness', () => {
    expect(isViewableMonth(month(0))).toBe(false);
    expect(isViewableMonth(month(0.2))).toBe(false);
  });

  test('accepts months with at least a quarter hour of darkness', () => {
    expect(isViewableMonth(month(0.25))).toBe(true);
    expect(isViewableMonth(month(9))).toBe(true);
  });
});

describe('monthMatrixRows', () => {
  const rows = monthMatrixRows();

  test('has one row per destination in registry order', () => {
    expect(rows.map((r) => r.destination.slug)).toEqual(DESTINATIONS.map((d) => d.slug));
  });

  test('tromso lists its dark winter months but not the midnight sun', () => {
    const tromso = rows.find((r) => r.destination.slug === 'tromso');
    const slugs = tromso?.months.map((m) => m.slug) ?? [];
    expect(slugs).toContain('december');
    expect(slugs).toContain('january');
    expect(slugs).not.toContain('june');
    expect(slugs).not.toContain('july');
  });

  test('months are in calendar order with month page slugs and odds', () => {
    for (const row of rows) {
      const numbers = row.months.map((m) => m.month);
      expect(numbers).toEqual([...numbers].sort((a, b) => a - b));
      for (const m of row.months) {
        expect(m.odds).toBeGreaterThanOrEqual(0);
        expect(m.odds).toBeLessThanOrEqual(100);
      }
    }
  });
});
