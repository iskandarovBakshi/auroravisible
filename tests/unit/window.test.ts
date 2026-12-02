import { describe, test, expect } from 'vitest';
import { bestWindow, nightSpan } from '@/lib/score/window';
import type { BlockScore, NightScore } from '@/lib/types';

function block(startUtc: string, score: number): BlockScore {
  return {
    startUtc,
    endUtc: new Date(new Date(startUtc).getTime() + 3 * 3600_000).toISOString(),
    score,
    factors: { darkness: 1, geomagnetic: 1, sky: 1, moon: 1 },
    kp: 4,
    kpKind: 'predicted',
    lowConfidence: false,
  };
}

function night(scores: number[]): NightScore {
  const blocks = scores.map((s, i) =>
    block(new Date(Date.UTC(2026, 9, 24, 15 + i * 3)).toISOString(), s),
  );
  const max = Math.max(...scores);
  const bestBlock = blocks.find((b) => b.score === max) ?? null;
  return {
    dateLocal: '2026-10-24',
    score: max,
    bestBlock,
    limitingFactor: null,
    blocks,
    highConfidence: true,
  };
}

describe('bestWindow', () => {
  test('a lone peak is a single 3-hour window', () => {
    expect(bestWindow(night([1, 7, 2, 1]))).toEqual({
      startUtc: '2026-10-24T18:00:00.000Z',
      endUtc: '2026-10-24T21:00:00.000Z',
    });
  });

  test('extends over neighbours within one point of the peak', () => {
    expect(bestWindow(night([2, 6.5, 7, 6.2, 3]))).toEqual({
      startUtc: '2026-10-24T18:00:00.000Z',
      endUtc: '2026-10-25T03:00:00.000Z',
    });
  });

  test('stops at the first block that drops away', () => {
    expect(bestWindow(night([6.5, 4, 7, 6.8, 6.5]))).toEqual({
      startUtc: '2026-10-24T21:00:00.000Z',
      endUtc: '2026-10-25T06:00:00.000Z',
    });
  });

  test('names only the peak block when the window would cover most of the night', () => {
    // 19:00–04:00 tells nobody anything; the peak block does.
    expect(bestWindow(night([2.7, 2.9, 3, 2.5]))).toEqual({
      startUtc: '2026-10-24T21:00:00.000Z',
      endUtc: '2026-10-25T00:00:00.000Z',
    });
  });

  test('keeps a wide window on short nights where it cannot be narrowed usefully', () => {
    expect(bestWindow(night([6.5, 7]))).toEqual({
      startUtc: '2026-10-24T15:00:00.000Z',
      endUtc: '2026-10-24T21:00:00.000Z',
    });
  });

  test('returns null when the night barely scores', () => {
    expect(bestWindow(night([0.5, 1.2, 1]))).toBeNull();
  });

  test('returns null without a best block', () => {
    expect(bestWindow({ ...night([3]), bestBlock: null })).toBeNull();
  });
});

describe('nightSpan', () => {
  test('spans first block start to last block end', () => {
    expect(nightSpan(night([1, 2, 3]))).toEqual({
      startUtc: '2026-10-24T15:00:00.000Z',
      endUtc: '2026-10-25T00:00:00.000Z',
    });
  });

  test('returns null for a night without blocks', () => {
    expect(nightSpan({ ...night([1]), blocks: [] })).toBeNull();
  });
});
