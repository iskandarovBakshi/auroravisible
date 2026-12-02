import { describe, expect, test } from 'vitest';
import { DESTINATIONS } from '@/data/destinations';
import {
  clamp01,
  hashSeed,
  lerpColor,
  monthTint,
  tonightIntensity,
  ridgePath,
  starField,
} from '@/features/illustration/sky';
import { PAGE_SCENE_IDS, SCENES, isSceneId } from '@/features/illustration/scenes';

describe('scene registry', () => {
  test('every destination has its own scene', () => {
    for (const d of DESTINATIONS) {
      expect(isSceneId(d.slug), d.slug).toBe(true);
      expect(SCENES[d.slug as keyof typeof SCENES]).toBeDefined();
    }
  });

  test('every page-level scene resolves', () => {
    for (const id of PAGE_SCENE_IDS) expect(SCENES[id]).toBeDefined();
  });

  test('rejects unknown scene ids', () => {
    expect(isSceneId('atlantis')).toBe(false);
  });
});

describe('starField', () => {
  test('is deterministic for a seed', () => {
    expect(starField(42, 30)).toEqual(starField(42, 30));
  });

  test('differs between seeds', () => {
    expect(starField(1, 30)).not.toEqual(starField(2, 30));
  });

  test('keeps stars inside the sky area', () => {
    for (const s of starField(7, 200)) {
      expect(s.x).toBeGreaterThanOrEqual(0);
      expect(s.x).toBeLessThanOrEqual(1600);
      expect(s.y).toBeGreaterThanOrEqual(0);
      expect(s.y).toBeLessThanOrEqual(260);
    }
  });
});

describe('hashSeed', () => {
  test('is stable and distinguishes strings', () => {
    expect(hashSeed('tromso')).toBe(hashSeed('tromso'));
    expect(hashSeed('tromso')).not.toBe(hashSeed('abisko'));
  });
});

describe('clamp01', () => {
  test('clamps to the unit interval', () => {
    expect(clamp01(-1)).toBe(0);
    expect(clamp01(0.4)).toBe(0.4);
    expect(clamp01(3)).toBe(1);
    expect(clamp01(Number.NaN)).toBe(0);
  });
});

describe('lerpColor', () => {
  test('interpolates hex colours', () => {
    expect(lerpColor('#000000', '#ffffff', 0)).toBe('#000000');
    expect(lerpColor('#000000', '#ffffff', 1)).toBe('#ffffff');
    expect(lerpColor('#000000', '#ffffff', 0.5)).toBe('#808080');
  });
});

describe('monthTint', () => {
  test('dark winter month with good odds gives a strong aurora and no daylight', () => {
    const t = monthTint({ odds: 54, avgDarkHours: 12 });
    expect(t.intensity).toBe(1);
    expect(t.daylight).toBe(0);
  });

  test('midnight-sun month gives no aurora and full daylight', () => {
    const t = monthTint({ odds: 0, avgDarkHours: 0 });
    expect(t.intensity).toBe(0);
    expect(t.daylight).toBe(1);
  });

  test('shoulder month sits in between', () => {
    const t = monthTint({ odds: 15, avgDarkHours: 2 });
    expect(t.intensity).toBeGreaterThan(0);
    expect(t.intensity).toBeLessThan(1);
    expect(t.daylight).toBeGreaterThan(0);
    expect(t.daylight).toBeLessThan(1);
  });
});

describe('ridgePath', () => {
  test('closes the silhouette along the bottom edge', () => {
    const d = ridgePath([
      [0, 200],
      [800, 100],
      [1600, 220],
    ]);
    expect(d.startsWith('M0 360')).toBe(true);
    expect(d.endsWith('Z')).toBe(true);
  });

  test('smooth ridges use curves', () => {
    const d = ridgePath(
      [
        [0, 200],
        [800, 100],
        [1600, 220],
      ],
      { smooth: true },
    );
    expect(d).toContain('C');
  });
});

describe('tonightIntensity', () => {
  test('a great night gives a full aurora', () => {
    expect(tonightIntensity(8.4)).toBe(1);
  });

  test('a poor night keeps only a faint glow', () => {
    expect(tonightIntensity(0)).toBeGreaterThan(0);
    expect(tonightIntensity(0)).toBeLessThan(0.3);
  });

  test('scales with the score in between', () => {
    expect(tonightIntensity(2.4)).toBeLessThan(tonightIntensity(5.1));
  });

  test('falls back to a middling sky without a forecast', () => {
    expect(tonightIntensity(undefined)).toBe(0.6);
  });
});
