import { describe, test, expect } from 'vitest';
import { upcomingOutlook, type OutlookDay } from '@/lib/sources/outlook27';

const DAYS: OutlookDay[] = [
  { dateUtc: '2026-10-19', maxKp: 5 },
  { dateUtc: '2026-10-23', maxKp: 3 },
  { dateUtc: '2026-10-24', maxKp: 4 },
  { dateUtc: '2026-10-25', maxKp: 2 },
];

describe('upcomingOutlook', () => {
  test('drops days before today (UTC) and keeps today', () => {
    const result = upcomingOutlook(DAYS, new Date('2026-10-24T09:30:00Z'));
    expect(result.map((d) => d.dateUtc)).toEqual(['2026-10-24', '2026-10-25']);
  });

  test('returns an empty list when every day has passed', () => {
    expect(upcomingOutlook(DAYS, new Date('2026-11-01T00:00:00Z'))).toEqual([]);
  });

  test('does not mutate the input', () => {
    upcomingOutlook(DAYS, new Date('2026-10-24T00:00:00Z'));
    expect(DAYS).toHaveLength(4);
  });
});
