/** Greedy label placement for map markers: no overlaps, kept inside the frame. */

export interface LabelAnchor {
  /** Marker position */
  x: number;
  y: number;
  /** Label box size */
  w: number;
  h: number;
}

export interface LabelRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

const GAP = 14;

function candidates({ x, y, w, h }: LabelAnchor): LabelRect[] {
  const right = x + GAP;
  const left = x - GAP - w;
  const mid = y - h / 2;
  return [
    { x: right, y: mid, w, h },
    { x: left, y: mid, w, h },
    { x: x - w / 2, y: y - GAP - h, w, h },
    { x: x - w / 2, y: y + GAP, w, h },
    { x: right, y: mid - h - GAP / 2, w, h },
    { x: right, y: mid + h + GAP / 2, w, h },
    { x: left, y: mid - h - GAP / 2, w, h },
    { x: left, y: mid + h + GAP / 2, w, h },
    { x: right, y: mid - 2 * (h + GAP / 2), w, h },
    { x: right, y: mid + 2 * (h + GAP / 2), w, h },
  ];
}

function overlapArea(a: LabelRect, b: LabelRect): number {
  const dx = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const dy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  return dx > 0 && dy > 0 ? dx * dy : 0;
}

function inside(r: LabelRect, box: { width: number; height: number }): boolean {
  return r.x >= 0 && r.y >= 0 && r.x + r.w <= box.width && r.y + r.h <= box.height;
}

/**
 * Place labels in anchor order (put the most important first). Each takes
 * the first candidate position that stays in the frame and clears every
 * label placed so far and every marker (obstacles, as squares of
 * 2 × obstacleRadius), and passes `within`; failing that, the in-frame
 * spot with least overlap.
 */
export function placeLabels(
  anchors: LabelAnchor[],
  box: { width: number; height: number },
  obstacles: { x: number; y: number }[] = [],
  obstacleRadius = 0,
  /** Extra containment test, e.g. "inside the round disc" */
  within: (r: LabelRect) => boolean = () => true,
): LabelRect[] {
  const blocked: LabelRect[] = obstacles.map((o) => ({
    x: o.x - obstacleRadius,
    y: o.y - obstacleRadius,
    w: obstacleRadius * 2,
    h: obstacleRadius * 2,
  }));
  const placed: LabelRect[] = [];
  for (const anchor of anchors) {
    const options = candidates(anchor).filter((r) => inside(r, box) && within(r));
    const pool = options.length > 0 ? options : candidates(anchor);
    const cost = (r: LabelRect) => [...placed, ...blocked].reduce((sum, p) => sum + overlapArea(r, p), 0);
    const best = pool.find((r) => cost(r) === 0) ?? pool.reduce((a, b) => (cost(b) < cost(a) ? b : a));
    placed.push(best);
  }
  return placed;
}
