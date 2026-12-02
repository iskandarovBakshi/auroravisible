import { describe, test, expect } from 'vitest';
import { daylightRuns, probabilityBins, wedgesPath } from '@/lib/maps/layers';
import { placeLabels } from '@/lib/maps/labels';

describe('daylightRuns', () => {
  test('the whole Arctic is sunlit at the June solstice noon over Greenwich', () => {
    const runs = daylightRuns(new Date('2026-06-21T12:00:00Z'), 4, 1);
    const greenwich = runs.find((r) => r.lon === 0)!;
    expect(greenwich.latTo).toBe(90);
    expect(greenwich.latFrom).toBe(45);
  });

  test("polar night: nothing brighter than civil twilight far north in late December", () => {
    const runs = daylightRuns(new Date('2026-12-21T12:00:00Z'), 4, 1);
    expect(runs.every((r) => r.latTo <= 73)).toBe(true);
    // ...but the far side of the disc toward the sun still is lit at the rim
    expect(runs.some((r) => r.lon === 0 && r.latFrom === 45)).toBe(true);
    expect(runs.some((r) => r.lon === 180)).toBe(false);
  });
});

describe('probabilityBins', () => {
  test('sorts cells into the first bin whose floor they reach', () => {
    const cells = [3, 12, 60, 1].map((prob, i) => ({ lat: 60, lon: i * 4, latStep: 2, lonStep: 4, prob }));
    const bins = probabilityBins(cells, [2, 10, 50]);
    expect(bins.map((b) => b.length)).toEqual([1, 1, 1]);
    expect(bins[2][0].prob).toBe(60);
  });
});

describe('wedgesPath', () => {
  test('draws one closed quad per wedge', () => {
    const d = wedgesPath([{ lon: 0, lonStep: 4, latFrom: 60, latTo: 62 }], ({ lat, lon }) => [lon, lat]);
    expect(d).toBe('M0 60L4 60L4 62L0 62Z');
  });
});

describe('placeLabels', () => {
  const box = { width: 800, height: 800 };

  test('keeps a lone label right of its anchor', () => {
    const [p] = placeLabels([{ x: 100, y: 100, w: 80, h: 30 }], box);
    expect(p.x).toBeGreaterThan(100);
    expect(Math.abs(p.y + 15 - 100)).toBeLessThan(1);
  });

  test('pushes overlapping labels apart', () => {
    const placed = placeLabels(
      [
        { x: 400, y: 400, w: 80, h: 30 },
        { x: 405, y: 402, w: 80, h: 30 },
        { x: 398, y: 405, w: 80, h: 30 },
      ],
      box,
    );
    for (let i = 0; i < placed.length; i++) {
      for (let j = i + 1; j < placed.length; j++) {
        const a = placed[i];
        const b = placed[j];
        const overlap = a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
        expect(overlap).toBe(false);
      }
    }
  });

  test('keeps labels off other markers', () => {
    const obstacles = [{ x: 400, y: 400 }, { x: 460, y: 400 }];
    const [p] = placeLabels([{ x: 400, y: 400, w: 80, h: 30 }], box, obstacles, 10);
    const hit = obstacles.some((o) => o.x + 10 > p.x && o.x - 10 < p.x + p.w && o.y + 10 > p.y && o.y - 10 < p.y + p.h);
    expect(hit).toBe(false);
  });

  test('keeps labels inside a custom shape such as the round disc', () => {
    const disc = { width: 1000, height: 1000 };
    const inDisc = (r: { x: number; y: number; w: number; h: number }) =>
      [
        [r.x, r.y],
        [r.x + r.w, r.y],
        [r.x, r.y + r.h],
        [r.x + r.w, r.y + r.h],
      ].every(([x, y]) => Math.hypot(x - 500, y - 500) <= 490);
    // Near the right rim at 3 o'clock: the default right-hand spot would poke out.
    const [p] = placeLabels([{ x: 960, y: 500, w: 120, h: 26 }], disc, [], 0, inDisc);
    expect(inDisc(p)).toBe(true);
  });

  test('flips labels inward at the right edge', () => {
    const [p] = placeLabels([{ x: 790, y: 400, w: 80, h: 30 }], box);
    expect(p.x + p.w).toBeLessThanOrEqual(800);
  });
});
