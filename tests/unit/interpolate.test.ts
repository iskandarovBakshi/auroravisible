import { describe, test, expect } from 'vitest';
import { bilinear, upsample } from '@/lib/maps/interpolate';

// 2×2 grid: NW=0, NE=100, SW=0, SE=100
const grid = [0, 100, 0, 100];

describe('bilinear', () => {
  test('returns the corner values at the corners', () => {
    expect(bilinear(grid, 2, 0, 0)).toBe(0);
    expect(bilinear(grid, 2, 1, 1)).toBe(100);
  });

  test('blends linearly in between', () => {
    expect(bilinear(grid, 2, 0.25, 0.5)).toBeCloseTo(25);
  });

  test('clamps outside the grid', () => {
    expect(bilinear(grid, 2, 1.5, -1)).toBe(100);
  });
});

describe('upsample', () => {
  test('produces out×out cells sampled at cell centres', () => {
    const cells = upsample(grid, 2, 4);
    expect(cells).toHaveLength(16);
    expect(cells[0]).toBeCloseTo(12.5);
    expect(cells[3]).toBeCloseTo(87.5);
  });
});
