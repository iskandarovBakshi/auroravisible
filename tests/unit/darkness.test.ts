import { describe, test, expect } from 'vitest';
import { sunAltitudeDeg } from '@/lib/astro/darkness';
import { moonState } from '@/lib/astro/moon';

const TROMSO = { lat: 69.6492, lon: 18.9553 };

describe('sunAltitudeDeg', () => {
  test('returns degrees, not radians: sun nearly overhead at equator equinox noon', () => {
    const alt = sunAltitudeDeg(new Date('2026-03-20T12:00:00Z'), 0, 0);
    expect(alt).toBeGreaterThan(85);
    expect(alt).toBeLessThanOrEqual(90.5);
  });

  test('stays within [-90, 90] through a polar day cycle', () => {
    for (let h = 0; h < 24; h += 3) {
      const alt = sunAltitudeDeg(new Date(Date.UTC(2026, 5, 21, h)), 62.454, -114.3718);
      expect(alt).toBeGreaterThanOrEqual(-90);
      expect(alt).toBeLessThanOrEqual(90.5);
    }
  });

  test('Yellowknife never reaches astronomical darkness at midsummer', () => {
    let minAlt = 90;
    for (let h = 0; h < 24; h++) {
      const alt = sunAltitudeDeg(new Date(Date.UTC(2026, 5, 21, h)), 62.454, -114.3718);
      minAlt = Math.min(minAlt, alt);
    }
    expect(minAlt).toBeGreaterThan(-10);
  });

  test('polar night: sun stays below horizon in Tromso mid-January noon', () => {
    const alt = sunAltitudeDeg(new Date('2026-01-10T11:00:00Z'), TROMSO.lat, TROMSO.lon);
    expect(alt).toBeLessThan(0);
  });

  test('midnight sun: sun above horizon in Tromso at midnight in late June', () => {
    const alt = sunAltitudeDeg(new Date('2026-06-21T23:00:00Z'), TROMSO.lat, TROMSO.lon);
    expect(alt).toBeGreaterThan(0);
  });

  test('deep darkness on a January night', () => {
    const alt = sunAltitudeDeg(new Date('2026-01-10T22:00:00Z'), TROMSO.lat, TROMSO.lon);
    expect(alt).toBeLessThan(-10);
  });
});

describe('moonState', () => {
  test('returns illumination fraction in [0,1] and a boolean', () => {
    const m = moonState(new Date('2026-01-10T22:00:00Z'), TROMSO.lat, TROMSO.lon);
    expect(m.illumination).toBeGreaterThanOrEqual(0);
    expect(m.illumination).toBeLessThanOrEqual(1);
    expect(typeof m.aboveHorizon).toBe('boolean');
  });
});
