import { describe, test, expect } from 'vitest';
import { parseCloudBatch } from '@/lib/sources/openMeteo';
import { openMeteoEndpoint } from '@/lib/sources/fetchers';

const location = (low: number) => ({
  hourly: {
    time: ['2026-10-11T18:00', '2026-10-11T19:00'],
    cloud_cover_low: [low, low],
    cloud_cover_mid: [0, 10],
    cloud_cover_high: [0, 20],
  },
});

describe('parseCloudBatch', () => {
  test('parses cloud-only locations in request order', () => {
    const [a, b] = parseCloudBatch([location(5), location(50)], 2);
    expect(a![0]).toEqual({ timeUtc: '2026-10-11T18:00:00.000Z', low: 5, mid: 0, high: 0, total: 5 });
    expect(b![1].low).toBe(50);
  });

  test('a count mismatch nulls the whole batch', () => {
    expect(parseCloudBatch([location(5)], 2)).toEqual([null, null]);
  });

  test('a malformed location degrades to null on its own', () => {
    expect(parseCloudBatch([location(5), { hourly: {} }], 2)[1]).toBeNull();
  });
});

describe('openMeteoEndpoint', () => {
  test('uses the free API without a key', () => {
    expect(openMeteoEndpoint(undefined)).toEqual({
      url: 'https://api.open-meteo.com/v1/forecast',
      params: {},
    });
  });

  test('switches to the commercial host when a key is set', () => {
    expect(openMeteoEndpoint('k123')).toEqual({
      url: 'https://customer-api.open-meteo.com/v1/forecast',
      params: { apikey: 'k123' },
    });
  });
});
