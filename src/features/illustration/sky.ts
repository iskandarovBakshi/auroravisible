/** Pure geometry and colour helpers for the page illustrations. */

export const VIEW_W = 1600;
export const VIEW_H = 360;
const SKY_H = 260;

/** Month odds at or above this read as a full-strength aurora. */
const FULL_AURORA_ODDS = 45;
/** Below this many dark hours the sky starts to brighten. */
const DARK_HOURS_FOR_NIGHT = 6;
/** Tonight's 0–10 score at or above this reads as a full-strength aurora. */
const FULL_AURORA_SCORE = 7;
/** A faint glow is kept even on hopeless nights so the band never goes blank. */
const MIN_TONIGHT_INTENSITY = 0.15;
const NO_FORECAST_INTENSITY = 0.6;

export type Point = readonly [number, number];

export interface Star {
  x: number;
  y: number;
  r: number;
  o: number;
}

export interface MonthTint {
  intensity: number;
  daylight: number;
}

export function clamp01(n: number): number {
  if (Number.isNaN(n)) return 0;
  return Math.min(1, Math.max(0, n));
}

/** mulberry32: tiny seeded PRNG so server and client draw the same stars. */
export function createRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const round1 = (n: number) => Math.round(n * 10) / 10;

export function starField(seed: number, count: number): Star[] {
  const rng = createRng(seed);
  return Array.from({ length: count }, () => {
    const y = rng() ** 1.4 * SKY_H; // denser toward the zenith
    return {
      x: round1(rng() * VIEW_W),
      y: round1(y),
      r: round1(0.6 + rng() * 1.3),
      o: round1(0.25 + rng() * 0.6),
    };
  });
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function lerpColor(from: string, to: string, t: number): string {
  const a = hexToRgb(from);
  const b = hexToRgb(to);
  const k = clamp01(t);
  return `#${a
    .map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0'))
    .join('')}`;
}

export function monthTint({ odds, avgDarkHours }: { odds: number; avgDarkHours: number }): MonthTint {
  return {
    intensity: clamp01(odds / FULL_AURORA_ODDS),
    daylight: clamp01(1 - avgDarkHours / DARK_HOURS_FOR_NIGHT),
  };
}

export function tonightIntensity(score: number | undefined): number {
  if (score === undefined) return NO_FORECAST_INTENSITY;
  const k = clamp01(score / FULL_AURORA_SCORE);
  return MIN_TONIGHT_INTENSITY + (1 - MIN_TONIGHT_INTENSITY) * k;
}

/**
 * A silhouette closed along the bottom of the canvas. `smooth` turns the
 * points into a Catmull-Rom curve for rolling hills; otherwise peaks stay sharp.
 */
export function ridgePath(points: readonly Point[], { smooth = false } = {}): string {
  const start = `M0 ${VIEW_H} L${points[0][0]} ${points[0][1]}`;
  const end = `L${VIEW_W} ${VIEW_H} Z`;
  if (!smooth) {
    const body = points.slice(1).map(([x, y]) => `L${x} ${y}`).join(' ');
    return `${start} ${body} ${end}`;
  }
  const segs = points.slice(1).map((p2, i) => {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const c1x = round1(p1[0] + (p2[0] - p0[0]) / 6);
    const c1y = round1(p1[1] + (p2[1] - p0[1]) / 6);
    const c2x = round1(p2[0] - (p3[0] - p1[0]) / 6);
    const c2y = round1(p2[1] - (p3[1] - p1[1]) / 6);
    return `C${c1x} ${c1y} ${c2x} ${c2y} ${p2[0]} ${p2[1]}`;
  });
  return `${start} ${segs.join(' ')} ${end}`;
}
