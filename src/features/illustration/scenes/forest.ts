import { createRng } from '../sky';

export interface Tree {
  x: number;
  h: number;
}

/** A deterministic row of trees between `from` and `to`. */
export function treeRow(seed: number, from: number, to: number, step: number, minH: number, maxH: number): Tree[] {
  const rng = createRng(seed);
  const count = Math.floor((to - from) / step);
  return Array.from({ length: count }, (_, i) => ({
    x: Math.round(from + i * step + (rng() - 0.5) * step * 0.6),
    h: Math.round(minH + rng() * (maxH - minH)),
  }));
}
