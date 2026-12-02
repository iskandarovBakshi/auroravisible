import { describe, test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { parseKpForecast } from '@/lib/sources/swpc';
import { parse27DayOutlook } from '@/lib/sources/outlook27';
import { parseOpenMeteoBatch, parseOpenMeteoHourly } from '@/lib/sources/openMeteo';

const fixture = (name: string) => readFileSync(`tests/fixtures/${name}`, 'utf8');

describe('parseKpForecast', () => {
  const entries = parseKpForecast(JSON.parse(fixture('swpc-kp-forecast.json')))!;

  test('parses all 3-hour entries with UTC ISO timestamps', () => {
    expect(entries.length).toBeGreaterThan(50);
    expect(entries[0].timeUtc.endsWith('Z')).toBe(true);
    expect(entries[0].kp).toBeGreaterThanOrEqual(0);
    expect(entries[0].kp).toBeLessThanOrEqual(9);
  });

  test('carries the observed/estimated/predicted kind through', () => {
    const kinds = new Set(entries.map((e) => e.kind));
    expect(kinds.has('observed')).toBe(true);
    expect(kinds.has('predicted')).toBe(true);
  });

  test('rejects malformed payloads instead of guessing', () => {
    expect(parseKpForecast({ nonsense: true })).toBeNull();
    expect(parseKpForecast([{ time_tag: 'x' }])).toBeNull();
    expect(parseKpForecast(null)).toBeNull();
  });
});

describe('parse27DayOutlook', () => {
  const days = parse27DayOutlook(fixture('27-day-outlook.txt'));

  test('parses 27 daily rows with max Kp', () => {
    expect(days).toHaveLength(27);
    expect(days![0]).toEqual({ dateUtc: '2026-10-05', maxKp: 5 });
  });

  test('rejects garbage text', () => {
    expect(parse27DayOutlook('hello world')).toBeNull();
  });
});

describe('parseOpenMeteoHourly', () => {
  const parsed = parseOpenMeteoHourly(JSON.parse(fixture('open-meteo-forecast.json')));

  test('returns one CloudHour per forecast hour with UTC ISO times', () => {
    expect(parsed!.cloudHours).toHaveLength(168);
    const h = parsed!.cloudHours[0];
    expect(h.timeUtc).toBe('2026-10-10T00:00:00.000Z');
    expect(h.low).toBeGreaterThanOrEqual(0);
    expect(h.low).toBeLessThanOrEqual(100);
  });

  test('returns weather hours for the weather card', () => {
    const w = parsed!.weatherHours[0];
    expect(typeof w.tempC).toBe('number');
    expect(typeof w.windKmh).toBe('number');
  });

  test('rejects malformed payloads', () => {
    expect(parseOpenMeteoHourly({})).toBeNull();
    expect(parseOpenMeteoHourly({ hourly: { time: ['x'] } })).toBeNull();
  });
});

describe('parseOpenMeteoBatch', () => {
  const single = JSON.parse(fixture('open-meteo-forecast.json'));

  test('parses a multi-location array response in order', () => {
    const batch = parseOpenMeteoBatch([single, single, single], 3);
    expect(batch).toHaveLength(3);
    for (const entry of batch) {
      expect(entry!.cloudHours).toHaveLength(168);
    }
  });

  test('accepts a bare object when one location was requested', () => {
    const batch = parseOpenMeteoBatch(single, 1);
    expect(batch).toHaveLength(1);
    expect(batch[0]!.cloudHours).toHaveLength(168);
  });

  test('returns all nulls when the response length does not match', () => {
    expect(parseOpenMeteoBatch([single], 3)).toEqual([null, null, null]);
    expect(parseOpenMeteoBatch(null, 2)).toEqual([null, null]);
  });

  test('maps a malformed element to null without dropping the rest', () => {
    const batch = parseOpenMeteoBatch([single, {}], 2);
    expect(batch[0]).not.toBeNull();
    expect(batch[1]).toBeNull();
  });
});
