import { describe, test, expect } from 'vitest';
import { MONTH_SLUGS, monthFromSlug, monthName, nextMonth, prevMonth } from '@/lib/months';

describe('months', () => {
  test('twelve lowercase slugs in calendar order', () => {
    expect(MONTH_SLUGS).toHaveLength(12);
    expect(MONTH_SLUGS[0]).toBe('january');
    expect(MONTH_SLUGS[11]).toBe('december');
  });

  test('monthFromSlug resolves valid slugs to 1-12 and rejects junk', () => {
    expect(monthFromSlug('january')).toBe(1);
    expect(monthFromSlug('december')).toBe(12);
    expect(monthFromSlug('notamonth')).toBeNull();
    expect(monthFromSlug('March')).toBeNull(); // slugs are lowercase-only
  });

  test('monthName gives English names', () => {
    expect(monthName(3)).toBe('March');
    expect(monthName(9)).toBe('September');
  });

  test('prev/next wrap around the year', () => {
    expect(nextMonth(12)).toBe(1);
    expect(prevMonth(1)).toBe(12);
    expect(nextMonth(6)).toBe(7);
  });
});
