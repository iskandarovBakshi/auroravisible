import { describe, test, expect } from 'vitest';
import { GUIDE_BANDS, bandColor, guideBandFor, getScoreGuideCopy } from '@/features/guide/guideBands';
import type { FactorName } from '@/lib/types';
import { SHIPPED_LOCALES } from '@/i18n/locales';

const FACTORS: FactorName[] = ['darkness', 'geomagnetic', 'sky', 'moon'];

describe('guideBandFor', () => {
  test.each([
    [10, 'go'],
    [8, 'go'],
    [7.9, 'head-out'],
    [6, 'head-out'],
    [5.9, 'ready'],
    [4, 'ready'],
    [3.9, 'glance'],
    [2, 'glance'],
    [1.9, 'rest'],
    [0.4, 'rest'],
    [0, 'rest'],
  ] as const)('score %s falls in %s', (score, band) => {
    expect(guideBandFor(score)).toBe(band);
  });
});

describe('getScoreGuideCopy', () => {
  test.each(SHIPPED_LOCALES)('%s has copy for every band and limiting factor', (locale) => {
    const copy = getScoreGuideCopy(locale);
    expect(copy).not.toBeNull();
    for (const band of GUIDE_BANDS) {
      expect(copy?.bands[band].title).toBeTruthy();
      expect(copy?.bands[band].body).toBeTruthy();
    }
    for (const factor of FACTORS) {
      expect(copy?.reasons[factor].title).toBeTruthy();
      expect(copy?.reasons[factor].body).toBeTruthy();
    }
  });

  test.each(SHIPPED_LOCALES.filter((l) => l !== 'en'))('%s is translated, not English', (locale) => {
    expect(getScoreGuideCopy(locale)?.heading).not.toBe(getScoreGuideCopy('en')?.heading);
  });
});

describe('bandColor', () => {
  test('rest uses faint ice; the rest follow the score ramp', () => {
    expect(bandColor('rest')).toBe('var(--ice-faint)');
    expect(bandColor('go')).toBe('var(--score-5)');
    expect(bandColor('ready')).toBe('var(--score-3)');
  });
});
