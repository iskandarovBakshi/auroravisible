import { describe, test, expect } from 'vitest';
import { clearingTime } from '@/lib/score/clearing';
import type { CloudHour } from '@/lib/types';

function hour(timeUtc: string, low: number, mid = 0, high = 0): CloudHour {
  return { timeUtc, low, mid, high, total: Math.max(low, mid, high) };
}

const NOW = '2026-10-24T18:20:00Z';
const NIGHT = { startUtc: '2026-10-24T15:00:00Z', endUtc: '2026-10-25T06:00:00Z' };

describe('clearingTime', () => {
  test('returns null when the sky is already clear', () => {
    const hours = [hour('2026-10-24T18:00:00Z', 10), hour('2026-10-24T19:00:00Z', 90)];
    expect(clearingTime(hours, NOW, NIGHT)).toBeNull();
  });

  test('returns the first later hour that is mostly clear', () => {
    const hours = [
      hour('2026-10-24T18:00:00Z', 95),
      hour('2026-10-24T19:00:00Z', 80),
      hour('2026-10-24T22:00:00Z', 20),
      hour('2026-10-24T23:00:00Z', 5),
    ];
    expect(clearingTime(hours, NOW, NIGHT)).toBe('2026-10-24T22:00:00Z');
  });

  test('returns null when it never clears before the cut-off', () => {
    const hours = [
      hour('2026-10-24T18:00:00Z', 95),
      hour('2026-10-25T05:00:00Z', 90),
      hour('2026-10-25T07:00:00Z', 0),
    ];
    expect(clearingTime(hours, NOW, NIGHT)).toBeNull();
  });

  test('treats thin high cloud as not cloudy', () => {
    const hours = [hour('2026-10-24T18:00:00Z', 0, 0, 95), hour('2026-10-24T20:00:00Z', 0)];
    expect(clearingTime(hours, NOW, NIGHT)).toBeNull();
  });

  test('ignores daytime clearing before the night starts', () => {
    const hours = [
      hour('2026-10-24T09:00:00Z', 95),
      hour('2026-10-24T11:00:00Z', 10),
      hour('2026-10-24T15:00:00Z', 90),
      hour('2026-10-24T20:00:00Z', 10),
    ];
    expect(clearingTime(hours, '2026-10-24T09:40:00Z', NIGHT)).toBe('2026-10-24T20:00:00Z');
  });

  test('returns null without cloud data', () => {
    expect(clearingTime([], NOW, NIGHT)).toBeNull();
  });
});
