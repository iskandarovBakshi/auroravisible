import { describe, test, expect } from 'vitest';
import { localHour, localDateKey, nightOf } from '@/lib/time';

const TROMSO = 'Europe/Oslo';

describe('localHour', () => {
  test('converts UTC to destination local hour', () => {
    // 2026-01-15T20:00Z is 21:00 in Oslo (CET, +1)
    expect(localHour('2026-01-15T20:00:00Z', TROMSO)).toBe(21);
  });

  test('handles day rollover', () => {
    // 2026-01-15T23:30Z is 00:30 next day in Oslo
    expect(localHour('2026-01-15T23:30:00Z', TROMSO)).toBe(0);
  });
});

describe('localDateKey', () => {
  test('gives the local calendar date', () => {
    expect(localDateKey('2026-01-15T23:30:00Z', TROMSO)).toBe('2026-01-16');
    expect(localDateKey('2026-01-15T12:00:00Z', TROMSO)).toBe('2026-01-15');
  });
});

describe('nightOf', () => {
  test('evening hours belong to the night of that local date', () => {
    // 21:00 local on Jan 15 -> night of Jan 15
    expect(nightOf('2026-01-15T20:00:00Z', TROMSO)).toBe('2026-01-15');
  });

  test('early-morning hours belong to the previous local date', () => {
    // 2026-01-16T02:00Z = 03:00 local Jan 16 -> night of Jan 15
    expect(nightOf('2026-01-16T02:00:00Z', TROMSO)).toBe('2026-01-15');
  });

  test('daytime hours belong to no night', () => {
    // 12:00 local
    expect(nightOf('2026-01-15T11:00:00Z', TROMSO)).toBeNull();
  });

  test('works across UTC date boundaries in American timezones', () => {
    // 2026-01-16T05:00Z = 20:00 Jan 15 in Fairbanks (UTC-9)
    expect(nightOf('2026-01-16T05:00:00Z', 'America/Anchorage')).toBe('2026-01-15');
  });
});
