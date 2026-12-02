import { describe, test, expect } from 'vitest';
import { computeNights } from '@/lib/score/nights';
import type { CloudHour, KpEntry } from '@/lib/types';

const TROMSO = {
  coords: { lat: 69.6492, lon: 18.9553 },
  timezone: 'Europe/Oslo',
  kpThreshold: 1,
};

function kpAt(timeUtc: string, kp: number, lowConfidence = false): KpEntry {
  return { timeUtc, kp, kind: 'predicted', lowConfidence };
}

function clearHours(startUtc: string, count: number): CloudHour[] {
  const out: CloudHour[] = [];
  const start = new Date(startUtc).getTime();
  for (let i = 0; i < count; i++) {
    out.push({
      timeUtc: new Date(start + i * 3600_000).toISOString(),
      low: 0, mid: 0, high: 0, total: 0,
    });
  }
  return out;
}

describe('computeNights', () => {
  test('a strong, clear January night in Tromso scores high', () => {
    const nights = computeNights({
      destination: TROMSO,
      kpEntries: [kpAt('2026-01-15T18:00:00Z', 4), kpAt('2026-01-15T21:00:00Z', 4)],
      cloudHours: clearHours('2026-01-15T18:00:00Z', 6),
    });
    expect(nights).toHaveLength(1);
    const night = nights[0];
    expect(night.dateLocal).toBe('2026-01-15');
    expect(night.score).toBeGreaterThanOrEqual(6);
    expect(night.bestBlock).not.toBeNull();
    expect(night.highConfidence).toBe(true);
  });

  test('early-morning UTC blocks fold into the previous local night', () => {
    const nights = computeNights({
      destination: TROMSO,
      kpEntries: [
        kpAt('2026-01-15T21:00:00Z', 3),
        kpAt('2026-01-16T00:00:00Z', 3),
        kpAt('2026-01-16T03:00:00Z', 3),
      ],
      cloudHours: clearHours('2026-01-15T21:00:00Z', 9),
    });
    expect(nights).toHaveLength(1);
    expect(nights[0].dateLocal).toBe('2026-01-15');
    expect(nights[0].blocks).toHaveLength(3);
  });

  test('midnight sun in June yields score 0 with darkness as the limit', () => {
    const nights = computeNights({
      destination: TROMSO,
      kpEntries: [kpAt('2026-06-21T21:00:00Z', 6)],
      cloudHours: clearHours('2026-06-21T21:00:00Z', 3),
    });
    expect(nights[0].score).toBe(0);
    expect(nights[0].limitingFactor).toBe('darkness');
  });

  test('daytime blocks are dropped entirely', () => {
    const nights = computeNights({
      destination: TROMSO,
      kpEntries: [kpAt('2026-01-15T09:00:00Z', 5)],
      cloudHours: clearHours('2026-01-15T09:00:00Z', 3),
    });
    expect(nights).toHaveLength(0);
  });

  test('full overcast beats a strong Kp', () => {
    const cloud = clearHours('2026-01-15T18:00:00Z', 6).map((h) => ({
      ...h, low: 100, total: 100,
    }));
    const nights = computeNights({
      destination: TROMSO,
      kpEntries: [kpAt('2026-01-15T21:00:00Z', 7)],
      cloudHours: cloud,
    });
    expect(nights[0].score).toBe(0);
    expect(nights[0].limitingFactor).toBe('sky');
  });

  test('a night with any low-confidence block is flagged', () => {
    const nights = computeNights({
      destination: TROMSO,
      kpEntries: [
        kpAt('2026-01-15T18:00:00Z', 3),
        kpAt('2026-01-15T21:00:00Z', 3, true),
      ],
      cloudHours: clearHours('2026-01-15T18:00:00Z', 6),
    });
    expect(nights[0].highConfidence).toBe(false);
  });

  test('missing cloud data falls back to a neutral sky factor', () => {
    const nights = computeNights({
      destination: TROMSO,
      kpEntries: [kpAt('2026-01-15T21:00:00Z', 4)],
      cloudHours: [],
    });
    expect(nights[0].score).toBeGreaterThan(0);
    expect(nights[0].blocks[0].factors.sky).toBe(1);
  });

  test('nights come back sorted by date', () => {
    const nights = computeNights({
      destination: TROMSO,
      kpEntries: [
        kpAt('2026-01-16T21:00:00Z', 3),
        kpAt('2026-01-15T21:00:00Z', 3),
      ],
      cloudHours: clearHours('2026-01-15T18:00:00Z', 36),
    });
    expect(nights.map((n) => n.dateLocal)).toEqual(['2026-01-15', '2026-01-16']);
  });
});
