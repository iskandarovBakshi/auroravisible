import { describe, test, expect } from 'vitest';
import { extendWithOutlook } from '@/lib/sources/extend';
import type { KpEntry } from '@/lib/types';
import type { OutlookDay } from '@/lib/sources/outlook27';

function kpDay(dateUtc: string, kp: number): KpEntry[] {
  return [0, 3, 6, 9, 12, 15, 18, 21].map((h) => ({
    timeUtc: `${dateUtc}T${String(h).padStart(2, '0')}:00:00.000Z`,
    kp,
    kind: 'predicted' as const,
  }));
}

const NOW = new Date('2026-10-05T10:00:00Z');

describe('extendWithOutlook', () => {
  const threeDay = [...kpDay('2026-10-05', 3), ...kpDay('2026-10-06', 4), ...kpDay('2026-10-07', 2)];
  const outlook: OutlookDay[] = [
    { dateUtc: '2026-10-05', maxKp: 5 },
    { dateUtc: '2026-10-06', maxKp: 4 },
    { dateUtc: '2026-10-07', maxKp: 3 },
    { dateUtc: '2026-10-08', maxKp: 3 },
    { dateUtc: '2026-10-09', maxKp: 2 },
    { dateUtc: '2026-10-10', maxKp: 2 },
    { dateUtc: '2026-10-11', maxKp: 6 },
    { dateUtc: '2026-10-12', maxKp: 6 },
  ];

  test('keeps the 3-day product untouched and appends outlook days up to the horizon', () => {
    const merged = extendWithOutlook(threeDay, outlook, NOW, 7);
    const days = new Set(merged.map((e) => e.timeUtc.slice(0, 10)));
    expect(days).toEqual(new Set([
      '2026-10-05', '2026-10-06', '2026-10-07', // from 3-day product
      '2026-10-08', '2026-10-09', '2026-10-10', '2026-10-11', // outlook fill
    ]));
    // original entries unchanged
    expect(merged.filter((e) => e.timeUtc.startsWith('2026-10-06'))[0].kp).toBe(4);
  });

  test('synthetic days carry the lowConfidence flag and the daily max Kp', () => {
    const merged = extendWithOutlook(threeDay, outlook, NOW, 7);
    const day8 = merged.filter((e) => e.timeUtc.startsWith('2026-10-08'));
    expect(day8).toHaveLength(8);
    expect(day8.every((e) => e.kp === 3 && e.lowConfidence === true)).toBe(true);
  });

  test('fills the remaining blocks of a partially covered day', () => {
    // The 3-day product often ends mid-day: here Oct 7 only has its first block.
    const partial = [...kpDay('2026-10-05', 3), ...kpDay('2026-10-06', 4),
      { timeUtc: '2026-10-07T00:00:00.000Z', kp: 2, kind: 'predicted' as const }];
    const merged = extendWithOutlook(partial, outlook, NOW, 7);
    const day7 = merged.filter((e) => e.timeUtc.startsWith('2026-10-07'));
    expect(day7).toHaveLength(8);
    // the product block is kept, the other 7 come from the outlook
    expect(day7.filter((e) => e.lowConfidence)).toHaveLength(7);
    expect(day7.find((e) => e.timeUtc === '2026-10-07T00:00:00.000Z')?.kp).toBe(2);
  });

  test('handles a missing outlook gracefully', () => {
    const merged = extendWithOutlook(threeDay, null, NOW, 7);
    expect(merged).toEqual(threeDay);
  });
});
