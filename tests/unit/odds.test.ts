import { describe, test, expect } from 'vitest';
import { parseGfzDailyMax } from '@/lib/odds/parseGfzKp';
import { monthlyPKp, monthlyNightStats, assembleMonthlyOdds } from '@/lib/odds/computeOdds';

const GFZ_SAMPLE = `# comment line
1996 01 01 00.0 01.50     0.00000     0.06250  3.333   18 1
1996 01 01 03.0 04.50     0.12500     0.18750  5.667   12 1
1996 01 01 06.0 07.50     0.25000     0.31250  2.333    9 1
1996 01 02 00.0 01.50     1.00000     1.06250  1.000    4 1
1996 01 02 03.0 04.50     1.12500     1.18750  0.667    3 1
1996 06 15 00.0 01.50   166.00000   166.06250  4.000   27 1
1995 12 31 21.0 22.50    -0.12500    -0.06250  9.000  400 1
`;

describe('parseGfzDailyMax', () => {
  test('aggregates 3-hourly rows to daily max Kp within the year range', () => {
    const days = parseGfzDailyMax(GFZ_SAMPLE, 1996, 2025);
    expect(days).toEqual([
      { dateUtc: '1996-01-01', maxKp: 5.667 },
      { dateUtc: '1996-01-02', maxKp: 1 },
      { dateUtc: '1996-06-15', maxKp: 4 },
    ]);
  });

  test('returns null for garbage', () => {
    expect(parseGfzDailyMax('hello', 1996, 2025)).toBeNull();
  });
});

describe('monthlyPKp', () => {
  test('fraction of days per month with max Kp at or above threshold', () => {
    const days = [
      { dateUtc: '1996-01-01', maxKp: 5 },
      { dateUtc: '1996-01-02', maxKp: 1 },
      { dateUtc: '1997-01-01', maxKp: 3 },
      { dateUtc: '1996-06-15', maxKp: 0.5 },
    ];
    const pKp = monthlyPKp(days, 2);
    expect(pKp[0]).toBeCloseTo(2 / 3, 5); // January: 2 of 3 days
    expect(pKp[5]).toBe(0); // June: 0 of 1
  });
});

describe('monthlyNightStats', () => {
  // Tromso, January: fully dark nights. June: midnight sun.
  const TROMSO = { lat: 69.6492, lon: 18.9553 };
  const TZ = 'Europe/Oslo';

  function hours(startIso: string, count: number, cloud: number) {
    const start = new Date(startIso).getTime();
    return Array.from({ length: count }, (_, i) => ({
      timeUtc: new Date(start + i * 3600_000).toISOString(),
      cloudTotal: cloud,
    }));
  }

  test('clear January nights count as clear-window nights with many dark hours', () => {
    const stats = monthlyNightStats(hours('2020-01-05T00:00:00Z', 24 * 5, 10), TROMSO, TZ);
    const jan = stats[0];
    expect(jan.nights).toBeGreaterThanOrEqual(4);
    expect(jan.pClear).toBe(1);
    expect(jan.avgDarkHours).toBeGreaterThan(8);
  });

  test('overcast January nights count zero clear windows', () => {
    const stats = monthlyNightStats(hours('2020-01-05T00:00:00Z', 24 * 5, 95), TROMSO, TZ);
    expect(stats[0].pClear).toBe(0);
  });

  test('June has no dark hours under the midnight sun', () => {
    const stats = monthlyNightStats(hours('2020-06-10T00:00:00Z', 24 * 5, 10), TROMSO, TZ);
    expect(stats[5].avgDarkHours).toBe(0);
    expect(stats[5].pClear).toBe(0);
  });
});

describe('assembleMonthlyOdds', () => {
  test('multiplies pKp and pClear, zeroing months without darkness', () => {
    const pKp = Array(12).fill(0.8);
    const stats = Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      nights: 30,
      pClear: i === 5 ? 0 : 0.5,
      avgDarkHours: i === 5 ? 0 : 10,
    }));
    const odds = assembleMonthlyOdds(pKp, stats);
    expect(odds[0]).toEqual({ month: 1, odds: 40, pKp: 0.8, pClear: 0.5, avgDarkHours: 10 });
    expect(odds[5].odds).toBe(0);
  });
});
