import { describe, test, expect } from 'vitest';
import { bestWindowCopy } from '@/features/home/bestWindow';
import { en } from '@/i18n/messages/en';
import type { BlockScore, NightScore } from '@/lib/types';

const TZ = 'Europe/Oslo';

function block(startUtc: string, score: number): BlockScore {
  return {
    startUtc,
    endUtc: new Date(new Date(startUtc).getTime() + 3 * 3600_000).toISOString(),
    score,
    factors: { darkness: 1, geomagnetic: 1, sky: 0.9, moon: 1 },
    kp: 4,
    kpKind: 'predicted',
    lowConfidence: false,
  };
}

function night(bestBlock: BlockScore | null, score: number): NightScore {
  return {
    dateLocal: '2026-10-10',
    score,
    bestBlock,
    limitingFactor: 'sky',
    blocks: bestBlock ? [bestBlock] : [],
    highConfidence: true,
  };
}

describe('bestWindowCopy', () => {
  test('evening window says tonight, no date needed', () => {
    // 19:00Z = 21:00 Oslo, Oct 10 — same local date as the night
    const copy = bestWindowCopy(night(block('2026-10-10T19:00:00Z', 8.5), 8.5), TZ, en);
    expect(copy).toBe('Best around 21:00–24:00 tonight');
  });

  test('after-midnight window carries the next local date', () => {
    // 22:00Z Oct 10 = 00:00 Oslo, Oct 11 — window belongs to the night of Oct 10
    const copy = bestWindowCopy(night(block('2026-10-10T22:00:00Z', 9), 9), TZ, en);
    expect(copy).toBe('Best around 00:00–03:00 overnight into Sun 11 Oct');
  });

  test('a "Head out" night (6+) gets the window, not a downbeat limiter', () => {
    expect(bestWindowCopy(night(block('2026-10-10T19:00:00Z', 6.1), 6.1), TZ, en)).toMatch(/^Best around/);
  });

  test('null below the head-out threshold or without a block', () => {
    expect(bestWindowCopy(night(block('2026-10-10T19:00:00Z', 5.9), 5.9), TZ, en)).toBeNull();
    expect(bestWindowCopy(night(null, 9), TZ, en)).toBeNull();
  });
});
