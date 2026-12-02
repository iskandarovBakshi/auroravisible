import { describe, test, expect } from 'vitest';
import { REFRESH_INTERVAL_MS, RETURN_MIN_GAP_MS, shouldRefresh } from '@/features/live/refreshPolicy';

const MIN = 60_000;
const base = { lastMs: 0, visible: true, online: true };

describe('shouldRefresh', () => {
  test('interval refresh fires at 5 minutes, not before', () => {
    expect(REFRESH_INTERVAL_MS).toBe(5 * MIN);
    expect(shouldRefresh({ ...base, nowMs: 4 * MIN, reason: 'interval' })).toBe(false);
    expect(shouldRefresh({ ...base, nowMs: 5 * MIN, reason: 'interval' })).toBe(true);
  });

  test('never refreshes a hidden tab or while offline', () => {
    expect(shouldRefresh({ ...base, nowMs: 60 * MIN, visible: false, reason: 'interval' })).toBe(false);
    expect(shouldRefresh({ ...base, nowMs: 60 * MIN, online: false, reason: 'interval' })).toBe(false);
  });

  test('returning to the tab refreshes after a short gap, not right away', () => {
    expect(RETURN_MIN_GAP_MS).toBe(2 * MIN);
    expect(shouldRefresh({ ...base, nowMs: 30_000, reason: 'return' })).toBe(false);
    expect(shouldRefresh({ ...base, nowMs: 2 * MIN, reason: 'return' })).toBe(true);
  });
});
