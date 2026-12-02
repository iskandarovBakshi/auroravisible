import { describe, test, expect } from 'vitest';
import {
  darknessFactor,
  geomagneticFactor,
  effectiveCloud,
  skyFactor,
  moonFactor,
} from '@/lib/score/factors';

describe('darknessFactor', () => {
  test('is 1 in full astronomical-ish darkness (sun at -10 deg or lower)', () => {
    expect(darknessFactor(-10)).toBe(1);
    expect(darknessFactor(-30)).toBe(1);
  });

  test('is 0 in twilight brighter than -4 deg (incl. midnight sun)', () => {
    expect(darknessFactor(-4)).toBe(0);
    expect(darknessFactor(0)).toBe(0);
    expect(darknessFactor(25)).toBe(0);
  });

  test('ramps linearly between -4 and -10 deg', () => {
    expect(darknessFactor(-7)).toBeCloseTo(0.5, 5);
    expect(darknessFactor(-5.5)).toBeCloseTo(0.25, 5);
  });
});

describe('geomagneticFactor', () => {
  test('is 0 at 2 Kp below threshold', () => {
    expect(geomagneticFactor(0, 2)).toBe(0);
    expect(geomagneticFactor(1, 3)).toBe(0);
  });

  test('is ~0.67 exactly at threshold', () => {
    expect(geomagneticFactor(2, 2)).toBeCloseTo(2 / 3, 5);
  });

  test('saturates at 1 from one Kp above threshold', () => {
    expect(geomagneticFactor(3, 2)).toBe(1);
    expect(geomagneticFactor(9, 2)).toBe(1);
  });

  test('never leaves [0, 1]', () => {
    expect(geomagneticFactor(-5, 2)).toBe(0);
    expect(geomagneticFactor(99, 0.5)).toBe(1);
  });
});

describe('effectiveCloud', () => {
  test('low cloud counts fully, mid 0.7x, high 0.3x', () => {
    expect(effectiveCloud(50, 0, 0)).toBe(50);
    expect(effectiveCloud(0, 50, 0)).toBe(35);
    expect(effectiveCloud(0, 0, 50)).toBe(15);
  });

  test('clamps to 100', () => {
    expect(effectiveCloud(80, 80, 80)).toBe(100);
  });
});

describe('skyFactor', () => {
  test('clear sky gives 1, overcast gives 0', () => {
    expect(skyFactor(0)).toBe(1);
    expect(skyFactor(100)).toBe(0);
  });

  test('is slightly harsher than linear (exponent 1.2)', () => {
    expect(skyFactor(50)).toBeCloseTo(0.5 ** 1.2, 5);
    expect(skyFactor(50)).toBeLessThan(0.5);
  });
});

describe('moonFactor', () => {
  test('moon below horizon never dims', () => {
    expect(moonFactor(1, false)).toBe(1);
  });

  test('full moon above horizon dims by 25%', () => {
    expect(moonFactor(1, true)).toBe(0.75);
  });

  test('new moon above horizon does not dim', () => {
    expect(moonFactor(0, true)).toBe(1);
  });

  test('half moon above horizon dims by 12.5%', () => {
    expect(moonFactor(0.5, true)).toBeCloseTo(0.875, 5);
  });
});
