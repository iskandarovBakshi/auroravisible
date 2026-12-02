import { describe, test, expect } from 'vitest';
import {
  dayTense,
  mergeKpSeries,
  parseStormDate,
  stormDays,
  visibilityAt,
} from '@/lib/stormNights';
import type { KpEntry } from '@/lib/types';

function entry(timeUtc: string, kp: number, kind: KpEntry['kind'] = 'observed'): KpEntry {
  return { timeUtc, kp, kind };
}

const NOW = new Date('2026-10-24T13:00:00Z');

describe('parseStormDate', () => {
  test('accepts real dates up to three days ahead', () => {
    expect(parseStormDate('2024-05-10', NOW)).toBe('2024-05-10');
    expect(parseStormDate('2026-10-27', NOW)).toBe('2026-10-27');
  });

  test('rejects malformed, impossible and far-future dates', () => {
    expect(parseStormDate('2024-5-10', NOW)).toBeNull();
    expect(parseStormDate('2024-02-30', NOW)).toBeNull();
    expect(parseStormDate('2026-10-28', NOW)).toBeNull();
    expect(parseStormDate('1931-12-31', NOW)).toBeNull();
    expect(parseStormDate('tonight', NOW)).toBeNull();
  });
});

describe('dayTense', () => {
  test('classifies relative to the UTC day of now', () => {
    expect(dayTense('2026-10-23', NOW)).toBe('past');
    expect(dayTense('2026-10-24', NOW)).toBe('today');
    expect(dayTense('2026-10-25', NOW)).toBe('upcoming');
  });
});

describe('mergeKpSeries', () => {
  test('prefers measured history over forecast for the same block', () => {
    const merged = mergeKpSeries(
      [entry('2026-10-24T00:00:00.000Z', 6)],
      [
        entry('2026-10-24T00:00:00.000Z', 4, 'estimated'),
        entry('2026-10-24T03:00:00.000Z', 5, 'predicted'),
      ],
    );
    expect(merged).toEqual([
      entry('2026-10-24T00:00:00.000Z', 6),
      entry('2026-10-24T03:00:00.000Z', 5, 'predicted'),
    ]);
  });
});

describe('stormDays', () => {
  test('lists days reaching Kp 5, newest first', () => {
    const days = stormDays([
      entry('2026-10-20T03:00:00.000Z', 5.33),
      entry('2026-10-20T06:00:00.000Z', 6.67),
      entry('2026-10-21T06:00:00.000Z', 4.67),
      entry('2026-10-22T21:00:00.000Z', 5),
    ]);
    expect(days).toEqual([
      { dateUtc: '2026-10-22', maxKp: 5 },
      { dateUtc: '2026-10-20', maxKp: 6.67 },
    ]);
  });
});

describe('visibilityAt', () => {
  const places = [
    { slug: 'north', kpThreshold: 1 },
    { slug: 'mid', kpThreshold: 4 },
    { slug: 'south', kpThreshold: 6 },
    { slug: 'far', kpThreshold: 8 },
  ];

  test('grades each place against its own threshold, best reach first', () => {
    const result = visibilityAt(5, places);
    expect(result.map((r) => [r.place.slug, r.reach])).toEqual([
      ['north', 'visible'],
      ['mid', 'visible'],
      ['south', 'horizon'],
      ['far', 'none'],
    ]);
  });
});
