/**
 * Bilinear sample of an n×n row-major grid at fractional position
 * (fx, fy), both 0-1 from the north-west corner. Clamped to the edges.
 */
export function bilinear(values: number[], n: number, fx: number, fy: number): number {
  const clamp = (v: number) => Math.min(1, Math.max(0, v)) * (n - 1);
  const x = clamp(fx);
  const y = clamp(fy);
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const x1 = Math.min(n - 1, x0 + 1);
  const y1 = Math.min(n - 1, y0 + 1);
  const tx = x - x0;
  const ty = y - y0;
  const at = (cx: number, cy: number) => values[cy * n + cx];
  const top = at(x0, y0) * (1 - tx) + at(x1, y0) * tx;
  const bottom = at(x0, y1) * (1 - tx) + at(x1, y1) * tx;
  return top * (1 - ty) + bottom * ty;
}

/** Resample an n×n grid to out×out cells, each sampled at its centre. */
export function upsample(values: number[], n: number, out: number): number[] {
  const cells: number[] = [];
  for (let row = 0; row < out; row++) {
    for (let col = 0; col < out; col++) {
      cells.push(bilinear(values, n, (col + 0.5) / out, (row + 0.5) / out));
    }
  }
  return cells;
}
