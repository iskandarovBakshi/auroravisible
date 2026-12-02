import { describe, test, expect } from 'vitest';
import { scoreBlock, limitingFactorOf } from '@/lib/score/score';
import type { FactorSet } from '@/lib/types';

describe('scoreBlock', () => {
  test('perfect night scores 10', () => {
    expect(scoreBlock({ darkness: 1, geomagnetic: 1, sky: 1, moon: 1 })).toBe(10);
  });

  test('midnight sun kills the score regardless of Kp', () => {
    expect(scoreBlock({ darkness: 0, geomagnetic: 1, sky: 1, moon: 1 })).toBe(0);
  });

  test('Kp 7 under full overcast is ~0', () => {
    expect(scoreBlock({ darkness: 1, geomagnetic: 1, sky: 0, moon: 1 })).toBe(0);
  });

  test('rounds to one decimal', () => {
    const s = scoreBlock({ darkness: 0.5, geomagnetic: 2 / 3, sky: 0.9, moon: 1 });
    expect(s).toBe(3);
    expect(Number.isInteger(s * 10)).toBe(true);
  });
});

describe('limitingFactorOf', () => {
  test('names the weakest factor', () => {
    const f: FactorSet = { darkness: 1, geomagnetic: 0.3, sky: 0.8, moon: 1 };
    expect(limitingFactorOf(f)).toBe('geomagnetic');
  });

  test('clouds win the blame when weakest', () => {
    const f: FactorSet = { darkness: 0.9, geomagnetic: 0.67, sky: 0.1, moon: 0.9 };
    expect(limitingFactorOf(f)).toBe('sky');
  });
});
