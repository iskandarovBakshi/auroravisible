import { describe, test, expect } from 'vitest';
import { bestMonthOf } from '@/features/home/bestMonth';
import type { MonthlyOdds } from '@/lib/odds/computeOdds';

function year(oddsByMonth: number[], darkless: number[] = []): MonthlyOdds[] {
  return oddsByMonth.map((odds, i) => ({
    month: i + 1,
    odds,
    pKp: 0.9,
    pClear: 0.5,
    avgDarkHours: darkless.includes(i + 1) ? 0 : 10,
  }));
}

describe('bestMonthOf', () => {
  test('picks the month with the highest odds', () => {
    const odds = year([32, 27, 29, 15, 0, 0, 0, 3, 28, 33, 26, 21], [5, 6, 7]);
    expect(bestMonthOf(odds)?.month).toBe(10);
  });

  test('never picks a midnight-sun month even if odds were nonzero by accident', () => {
    const odds = year([10, 10, 10, 10, 99, 10, 10, 10, 10, 10, 10, 10], [5]);
    expect(bestMonthOf(odds)?.month).not.toBe(5);
  });

  test('null when every month is dark-less (degenerate data)', () => {
    const odds = year(Array(12).fill(0), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(bestMonthOf(odds)).toBeNull();
  });
});
