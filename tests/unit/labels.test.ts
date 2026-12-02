import { describe, test, expect } from 'vitest';
import { toneForScore } from '@/lib/score/labels';

describe('toneForScore', () => {
  test('maps bands to tones', () => {
    expect(toneForScore(9.1)).toBe('yes');
    expect(toneForScore(8)).toBe('yes');
    expect(toneForScore(7)).toBe('good');
    expect(toneForScore(5)).toBe('maybe');
    expect(toneForScore(3)).toBe('unlikely');
    expect(toneForScore(1)).toBe('very-unlikely');
    expect(toneForScore(0.2)).toBe('no');
    expect(toneForScore(0)).toBe('no');
  });
});
