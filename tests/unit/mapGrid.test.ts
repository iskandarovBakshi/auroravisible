import { describe, test, expect } from 'vitest';
import { gridPoints, mapBoundsFor, MIN_HALF_SPAN_LAT } from '@/lib/maps/grid';
import { tromso } from '@/data/destinations/tromso';

describe('mapBoundsFor', () => {
  test('contains the destination and every viewspot', () => {
    const b = mapBoundsFor(tromso);
    for (const c of [tromso.coords, ...tromso.viewspots.map((s) => s.coords)]) {
      expect(c.lat).toBeGreaterThan(b.south);
      expect(c.lat).toBeLessThan(b.north);
      expect(c.lon).toBeGreaterThan(b.west);
      expect(c.lon).toBeLessThan(b.east);
    }
  });

  test('is at least ~220 km tall even when the spots are close together', () => {
    const b = mapBoundsFor(tromso);
    expect(b.north - b.south).toBeGreaterThanOrEqual(MIN_HALF_SPAN_LAT * 2);
  });

  test('roughly square on the ground (longitude widened by 1/cos(lat))', () => {
    const b = mapBoundsFor(tromso);
    const midLat = ((b.north + b.south) / 2) * (Math.PI / 180);
    const groundRatio = ((b.east - b.west) * Math.cos(midLat)) / (b.north - b.south);
    expect(groundRatio).toBeGreaterThan(0.9);
    expect(groundRatio).toBeLessThan(1.6);
  });

  test('honours a hand-set override', () => {
    const mapBounds = { south: 1, west: 2, north: 3, east: 4 };
    expect(mapBoundsFor({ ...tromso, mapBounds })).toEqual(mapBounds);
  });
});

describe('gridPoints', () => {
  test('builds an n×n lattice, north-west first, row by row', () => {
    const pts = gridPoints({ south: 0, west: 10, north: 5, east: 20 }, 6);
    expect(pts).toHaveLength(36);
    expect(pts[0]).toEqual({ lat: 5, lon: 10 });
    expect(pts[5]).toEqual({ lat: 5, lon: 20 });
    expect(pts[35]).toEqual({ lat: 0, lon: 20 });
  });
});
