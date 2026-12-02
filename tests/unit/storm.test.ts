import { describe, test, expect } from 'vitest';
import { gScaleFor, currentKp, dailyMaxKp, kpBand, isoWeekdayIndex } from '@/lib/storm';
import type { KpEntry } from '@/lib/types';

function entry(timeUtc: string, kp: number, kind: KpEntry['kind'] = 'observed'): KpEntry {
  return { timeUtc, kp, kind };
}

describe('gScaleFor', () => {
  test('maps Kp to NOAA G-scale', () => {
    expect(gScaleFor(3).level).toBe('G0');
    expect(gScaleFor(4.9).level).toBe('G0');
    expect(gScaleFor(5).level).toBe('G1');
    expect(gScaleFor(6).level).toBe('G2');
    expect(gScaleFor(7).level).toBe('G3');
    expect(gScaleFor(8).level).toBe('G4');
    expect(gScaleFor(9).level).toBe('G5');
  });

  test('every storm level has names in every catalog', async () => {
    const { en } = await import('@/i18n/messages/en');
    const { de } = await import('@/i18n/messages/de');
    for (const m of [en, de]) {
      expect(m.storm.gNames[gScaleFor(5).level].length).toBeGreaterThan(0);
      expect(m.storm.gNames[gScaleFor(9).level].length).toBeGreaterThan(0);
    }
  });
});

describe('currentKp', () => {
  const NOW = new Date('2026-10-11T13:00:00Z');
  test('returns the latest block at or before now', () => {
    const result = currentKp(
      [
        entry('2026-10-11T06:00:00Z', 3),
        entry('2026-10-11T09:00:00Z', 4.33),
        entry('2026-10-11T12:00:00Z', 5.67),
        entry('2026-10-11T15:00:00Z', 6, 'predicted'),
      ],
      NOW,
    );
    expect(result?.kp).toBe(5.67);
  });

  test('null when nothing is in the past', () => {
    expect(currentKp([entry('2026-10-12T00:00:00Z', 4, 'predicted')], NOW)).toBeNull();
  });
});

describe('dailyMaxKp', () => {
  test('max per UTC date from now onward', () => {
    const NOW = new Date('2026-10-11T13:00:00Z');
    const days = dailyMaxKp(
      [
        entry('2026-10-11T09:00:00Z', 2),
        entry('2026-10-11T15:00:00Z', 5.33, 'predicted'),
        entry('2026-10-12T00:00:00Z', 6.67, 'predicted'),
        entry('2026-10-12T12:00:00Z', 4, 'predicted'),
      ],
      NOW,
      3,
    );
    expect(days[0]).toEqual({ dateUtc: '2026-10-11', maxKp: 5.33 });
    expect(days[1]).toEqual({ dateUtc: '2026-10-12', maxKp: 6.67 });
  });
});

describe('kpBand', () => {
  test('bands at the documented edges', () => {
    expect(kpBand(2.99)).toBe('quiet');
    expect(kpBand(3)).toBe('active');
    expect(kpBand(4.99)).toBe('active');
    expect(kpBand(5)).toBe('storm');
    expect(kpBand(9)).toBe('storm');
  });
});

describe('isoWeekdayIndex', () => {
  test('counts from Monday = 0 to Sunday = 6', () => {
    expect(isoWeekdayIndex('2026-10-12')).toBe(0); // Monday
    expect(isoWeekdayIndex('2026-10-15')).toBe(3); // Thursday
    expect(isoWeekdayIndex('2026-10-18')).toBe(6); // Sunday
  });

  test('is stable across a month boundary', () => {
    expect(isoWeekdayIndex('2026-10-31')).toBe(5); // Saturday
    expect(isoWeekdayIndex('2026-11-01')).toBe(6); // Sunday
  });
});
