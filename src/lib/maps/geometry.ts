import type { Bounds } from './projection';

/** viewBox width of every local sky map; height follows the ground aspect. */
export const LOCAL_MAP_WIDTH = 800;

export interface LocalGeometry {
  bounds: Bounds;
  width: number;
  height: number;
  /** Land as one SVG path, already projected */
  d: string;
  /** Lakes, drawn over the land */
  lakes: string;
}

export interface MapGeometry {
  local: Record<string, LocalGeometry>;
}

/**
 * The polar view's land layer ships as a static, browser-cached SVG rather
 * than inline paths, which would weigh ~65 KB in every page's HTML (and
 * again in the RSC payload).
 */
export const ARCTIC_LAND_SRC = '/maps/arctic-land.svg';
