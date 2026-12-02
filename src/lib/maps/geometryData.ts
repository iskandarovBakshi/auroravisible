import generated from '@/data/generated/map-geometry.json';
import type { LocalGeometry, MapGeometry } from './geometry';

const GEOMETRY = generated as MapGeometry;

/** Baked local geometry; null until `pnpm build:maps` covers the slug. */
export function localGeometry(slug: string): LocalGeometry | null {
  return GEOMETRY.local[slug] ?? null;
}
