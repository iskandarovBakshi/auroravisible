import { describe, test, expect } from 'vitest';
import { tonightCloudFrames, tonightCloudPct } from '@/lib/maps/skyFrames';
import type { CloudHour, NightScore } from '@/lib/types';

const hour = (h: number, low: number, mid = 0, high = 0): CloudHour => ({
  timeUtc: new Date(Date.UTC(2026, 9, 11, h)).toISOString(),
  low,
  mid,
  high,
  total: low,
});

const series = (lows: number[]) => lows.map((l, i) => hour(16 + i, l));
const span = {
  startUtc: '2026-10-11T18:00:00.000Z',
  endUtc: '2026-10-11T21:00:00.000Z',
};

describe('tonightCloudFrames', () => {
  test('keeps only the hours inside the dark span', () => {
    const frames = tonightCloudFrames({
      grid: [series([9, 9, 10, 20, 30, 9, 9])],
      spots: [],
      span,
    })!;
    expect(frames.hours).toEqual([
      '2026-10-11T18:00:00.000Z',
      '2026-10-11T19:00:00.000Z',
      '2026-10-11T20:00:00.000Z',
    ]);
    expect(frames.grid).toEqual([[10], [20], [30]]);
  });

  test('uses effective cloud, so thin high cloud counts for less', () => {
    const frames = tonightCloudFrames({
      grid: [[hour(18, 0, 0, 100), hour(19, 0, 0, 100), hour(20, 0, 0, 100)]],
      spots: [],
      span,
    })!;
    expect(frames.grid[0][0]).toBeLessThan(100);
    expect(frames.grid[0][0]).toBeGreaterThan(0);
  });

  test('summarises each spot with its mean and clearest hour', () => {
    const frames = tonightCloudFrames({
      grid: [series([0, 0, 0, 0, 0])],
      spots: [{ name: 'Sommarøy', hours: series([5, 5, 60, 10, 40]) }],
      span,
    })!;
    expect(frames.spots[0]).toEqual({
      name: 'Sommarøy',
      values: [60, 10, 40],
      meanPct: 37,
      clearestHourUtc: '2026-10-11T19:00:00.000Z',
    });
  });

  test('gives up when any grid point is missing', () => {
    expect(tonightCloudFrames({ grid: [series([1, 2, 3]), null], spots: [], span })).toBeNull();
  });

  test('gives up when the dark span has no forecast hours', () => {
    const late = { startUtc: '2026-10-13T18:00:00.000Z', endUtc: '2026-10-13T21:00:00.000Z' };
    expect(tonightCloudFrames({ grid: [series([1, 2, 3])], spots: [], span: late })).toBeNull();
  });

  test('a spot without data keeps its name but no values', () => {
    const frames = tonightCloudFrames({
      grid: [series([0, 0, 0, 0, 0])],
      spots: [{ name: 'Kvaløya', hours: null }],
      span,
    })!;
    expect(frames.spots[0]).toEqual({ name: 'Kvaløya', values: [], meanPct: null, clearestHourUtc: null });
  });
});

describe('tonightCloudPct', () => {
  const tonight = (startUtc: string, endUtc: string): NightScore => ({
    dateLocal: '2026-10-11',
    score: 5,
    bestBlock: null,
    limitingFactor: 'sky',
    blocks: [
      {
        startUtc,
        endUtc,
        score: 5,
        factors: { darkness: 1, geomagnetic: 1, sky: 0.5, moon: 1 },
        kp: 3,
        kpKind: 'predicted',
        lowConfidence: false,
      },
    ],
    highConfidence: true,
  });

  test('averages effective cloud over the dark hours only', () => {
    const night = tonight(span.startUtc, span.endUtc);
    expect(tonightCloudPct(series([90, 90, 10, 20, 30, 90]), night)).toBe(20);
  });

  test('thin high cloud counts for less than low cloud', () => {
    const night = tonight(span.startUtc, span.endUtc);
    const high = [hour(18, 0, 0, 60), hour(19, 0, 0, 60), hour(20, 0, 0, 60)];
    expect(tonightCloudPct(high, night)).toBeLessThan(60);
  });

  test('null without a dark night or without forecast hours', () => {
    expect(tonightCloudPct(series([10, 10]), null)).toBeNull();
    const late = tonight('2026-10-13T18:00:00.000Z', '2026-10-13T21:00:00.000Z');
    expect(tonightCloudPct(series([10, 10]), late)).toBeNull();
  });
});
