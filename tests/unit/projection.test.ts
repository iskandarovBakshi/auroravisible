import { describe, test, expect } from 'vitest';
import {
  densifyRing,
  localProject,
  localSize,
  polarProject,
  ringsToLines,
  ringsToPath,
  POLAR_SIZE,
} from '@/lib/maps/projection';

const bounds = { south: 69, west: 18, north: 70, east: 20 };

describe('polarProject', () => {
  test('maps the North Pole to the centre', () => {
    expect(polarProject({ lat: 90, lon: 0 })).toEqual([POLAR_SIZE / 2, POLAR_SIZE / 2]);
  });

  test('places the edge latitude on the disc rim, Greenwich straight down', () => {
    const [x, y] = polarProject({ lat: 45, lon: 0 });
    expect(x).toBeCloseTo(POLAR_SIZE / 2);
    expect(y).toBeCloseTo(POLAR_SIZE);
  });

  test('puts 90°E to the right of the pole', () => {
    const [x, y] = polarProject({ lat: 67.5, lon: 90 });
    expect(x).toBeCloseTo(POLAR_SIZE * 0.75);
    expect(y).toBeCloseTo(POLAR_SIZE / 2);
  });
});

describe('localProject', () => {
  test('maps the north-west corner to the origin and the south-east to the far corner', () => {
    const { width, height } = localSize(bounds, 800);
    expect(localProject({ lat: 70, lon: 18 }, bounds, 800)).toEqual([0, 0]);
    const [x, y] = localProject({ lat: 69, lon: 20 }, bounds, 800);
    expect(x).toBeCloseTo(width);
    expect(y).toBeCloseTo(height);
  });

  test('shrinks longitude by cos(latitude) so the map is not stretched', () => {
    const { height } = localSize(bounds, 800);
    // 2° lon * cos(69.5°) ≈ 0.70° of "real" width vs 1° of height
    expect(height).toBeCloseTo(800 / (2 * Math.cos((69.5 * Math.PI) / 180)), 0);
  });
});

describe('densifyRing', () => {
  test('inserts points on long segments so polar edges curve', () => {
    const ring = densifyRing([[0, 40], [20, 40]], 5);
    expect(ring.length).toBe(5);
    expect(ring[2]).toEqual([10, 40]);
  });

  test('leaves short segments alone', () => {
    expect(densifyRing([[0, 40], [1, 41]], 5)).toEqual([[0, 40], [1, 41]]);
  });
});

describe('ringsToPath', () => {
  test('emits closed subpaths with rounded coordinates', () => {
    const d = ringsToPath([[[0, 0], [1.234, 0], [1, 1]]], ([x, y]) => [x * 10, y * 10]);
    expect(d).toBe('M0 0L12.3 0L10 10Z');
  });

  test('drops degenerate rings', () => {
    expect(ringsToPath([[[0, 0], [1, 1]]], (p) => p)).toBe('');
  });
});

describe('ringsToLines', () => {
  const identity = (p: [number, number]) => p;

  test('strokes a ring as one open polyline', () => {
    expect(ringsToLines([[[0, 0], [10, 0], [10, 10], [0, 0]]], identity, () => true)).toBe('M0 0L10 0L10 10L0 0');
  });

  test('breaks the line where a segment is skipped', () => {
    const onClipEdge = (a: [number, number], b: [number, number]) => !(a[1] === 0 && b[1] === 0);
    expect(ringsToLines([[[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]]], identity, onClipEdge)).toBe(
      'M10 0L10 10L0 10L0 0',
    );
  });

  test('drops polylines left with a single point', () => {
    const none = () => false;
    expect(ringsToLines([[[0, 0], [1, 1], [2, 2]]], identity, none)).toBe('');
  });
});
