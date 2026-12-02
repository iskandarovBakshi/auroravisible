import { describe, test, expect } from 'vitest';
import { describeMonth } from '@/lib/odds/monthCopy';
import { en } from '@/i18n/messages/en';
import { monthName } from '@/lib/months';
import type { MonthlyOdds } from '@/lib/odds/computeOdds';

function odds(partial: Partial<MonthlyOdds>): MonthlyOdds {
  return { month: 1, odds: 30, pKp: 0.9, pClear: 0.4, avgDarkHours: 10, ...partial };
}

describe('describeMonth', () => {
  test('midnight sun months are impossible regardless of other numbers', () => {
    const d = describeMonth(odds({ month: 6, odds: 0, avgDarkHours: 0 }), 'Tromsø', monthName(6), en.monthCopy);
    expect(d.tone).toBe('impossible');
    expect(d.headline.toLowerCase()).toContain('midnight sun');
  });

  test('high odds read as excellent', () => {
    const d = describeMonth(odds({ month: 2, odds: 60 }), 'Yellowknife', monthName(2), en.monthCopy);
    expect(d.tone).toBe('excellent');
  });

  test('bands map correctly at edges', () => {
    expect(describeMonth(odds({ odds: 45 }), 'X', monthName(1), en.monthCopy).tone).toBe('excellent');
    expect(describeMonth(odds({ odds: 44 }), 'X', monthName(1), en.monthCopy).tone).toBe('good');
    expect(describeMonth(odds({ odds: 30 }), 'X', monthName(1), en.monthCopy).tone).toBe('good');
    expect(describeMonth(odds({ odds: 29 }), 'X', monthName(1), en.monthCopy).tone).toBe('fair');
    expect(describeMonth(odds({ odds: 15 }), 'X', monthName(1), en.monthCopy).tone).toBe('fair');
    expect(describeMonth(odds({ odds: 14 }), 'X', monthName(1), en.monthCopy).tone).toBe('poor');
  });

  test('equinox months mention the equinox effect', () => {
    const march = describeMonth(odds({ month: 3 }), 'Kiruna', monthName(1), en.monthCopy);
    const september = describeMonth(odds({ month: 9 }), 'Kiruna', monthName(1), en.monthCopy);
    const january = describeMonth(odds({ month: 1 }), 'Kiruna', monthName(1), en.monthCopy);
    expect(march.paragraphs.join(' ')).toMatch(/equinox/i);
    expect(september.paragraphs.join(' ')).toMatch(/equinox/i);
    expect(january.paragraphs.join(' ')).not.toMatch(/equinox/i);
  });

  test('narrative names the dominant limiter: clouds when pClear is low', () => {
    const cloudy = describeMonth(odds({ pClear: 0.25, pKp: 0.95, avgDarkHours: 14 }), 'Lofoten', monthName(1), en.monthCopy);
    expect(cloudy.paragraphs.join(' ')).toMatch(/cloud/i);
  });

  test('every page gets at least two paragraphs of copy', () => {
    for (const o of [odds({}), odds({ odds: 0, avgDarkHours: 0 }), odds({ odds: 55 })]) {
      expect(describeMonth(o, 'Abisko', monthName(o.month), en.monthCopy).paragraphs.length).toBeGreaterThanOrEqual(2);
    }
  });
});
