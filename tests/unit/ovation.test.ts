import { describe, test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { ovationAt, ovationCells, parseOvation, OVATION_MIN_LAT } from '@/lib/sources/ovation';

const fixture = JSON.parse(readFileSync('tests/fixtures/ovation-latest.json', 'utf8'));

function synthetic(prob: (lon: number, lat: number) => number) {
  const coordinates: number[][] = [];
  for (let lon = 0; lon < 360; lon++) {
    for (let lat = OVATION_MIN_LAT; lat <= 90; lat++) coordinates.push([lon, lat, prob(lon, lat)]);
  }
  return {
    'Observation Time': '2026-10-11T17:30:00Z',
    'Forecast Time': '2026-10-11T18:40:00Z',
    coordinates,
  };
}

describe('parseOvation', () => {
  test('parses the real feed with UTC timestamps', () => {
    const ovation = parseOvation(fixture)!;
    expect(ovation).not.toBeNull();
    expect(ovation.observedUtc.endsWith('Z')).toBe(true);
    expect(ovation.forecastUtc.endsWith('Z')).toBe(true);
    expect(ovation.grid).toHaveLength(360 * (91 - OVATION_MIN_LAT));
  });

  test('rejects malformed payloads instead of guessing', () => {
    expect(parseOvation(null)).toBeNull();
    expect(parseOvation({ coordinates: 'x' })).toBeNull();
    expect(parseOvation({ ...synthetic(() => 1), 'Forecast Time': 'soon' })).toBeNull();
    expect(parseOvation({ ...synthetic(() => 1), coordinates: [[0, 60, 'high']] })).toBeNull();
  });

  test('rejects a feed missing part of the northern grid', () => {
    const partial = synthetic(() => 1);
    partial.coordinates = partial.coordinates.slice(0, 1000);
    expect(parseOvation(partial)).toBeNull();
  });
});

describe('ovationAt', () => {
  const ovation = parseOvation(synthetic((lon, lat) => (lon === 19 && lat === 70 ? 42 : 0)))!;

  test('reads the nearest grid cell', () => {
    expect(ovationAt(ovation, { lat: 69.65, lon: 18.96 })).toBe(42);
  });

  test('wraps western longitudes onto 0-359', () => {
    const west = parseOvation(synthetic((lon, lat) => (lon === 212 && lat === 65 ? 30 : 0)))!;
    expect(ovationAt(west, { lat: 64.84, lon: -147.72 })).toBe(30);
  });

  test('returns 0 south of the stored grid', () => {
    expect(ovationAt(ovation, { lat: 20, lon: 0 })).toBe(0);
  });
});

describe('ovationCells', () => {
  test('keeps the block maximum and skips empty blocks', () => {
    const ovation = parseOvation(synthetic((lon, lat) => (lon === 5 && lat === 61 ? 20 : 0)))!;
    const cells = ovationCells(ovation, 2, 4);
    expect(cells).toEqual([{ lat: 60, lon: 4, latStep: 2, lonStep: 4, prob: 20 }]);
  });
});
