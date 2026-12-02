import { describe, test, expect } from 'vitest';
import { parseGfzKpJson } from '@/lib/sources/gfz';

describe('parseGfzKpJson', () => {
  test('zips datetime and Kp arrays into observed entries', () => {
    const result = parseGfzKpJson({
      Kp: [1.333, 5.667],
      datetime: ['2026-10-20T00:00:00Z', '2026-10-20T03:00:00Z'],
      status: ['now', 'now'],
    });
    expect(result).toEqual([
      { timeUtc: '2026-10-20T00:00:00.000Z', kp: 1.333, kind: 'observed' },
      { timeUtc: '2026-10-20T03:00:00.000Z', kp: 5.667, kind: 'observed' },
    ]);
  });

  test('returns an empty list for a range with no data', () => {
    expect(parseGfzKpJson({ Kp: [], datetime: [], status: [] })).toEqual([]);
  });

  test('rejects malformed payloads', () => {
    expect(parseGfzKpJson(null)).toBeNull();
    expect(parseGfzKpJson({ Kp: [1], datetime: [] })).toBeNull();
    expect(parseGfzKpJson({ Kp: [12], datetime: ['2026-10-20T00:00:00Z'] })).toBeNull();
    expect(parseGfzKpJson({ Kp: [1], datetime: ['not a date'] })).toBeNull();
  });
});
