import type { Coords, Destination } from '@/lib/types';
import type { Bounds } from './projection';

/** Half the map's height in degrees latitude (~83 km each way). */
export const MIN_HALF_SPAN_LAT = 0.75;
/** Extra room around the outermost spot, as a share of their spread. */
const SPOT_PADDING = 1.3;
/** Cloud forecast lattice size: GRID_SIZE × GRID_SIZE points. */
export const GRID_SIZE = 6;

const RAD = Math.PI / 180;
const round3 = (n: number) => Math.round(n * 1000) / 1000;

/**
 * The area the sky map covers: every viewspot plus the town, padded, and
 * at least a day-trip's drive across. Longitude is widened by 1/cos(lat)
 * so the box is close to square on the ground.
 */
export function mapBoundsFor(destination: Destination): Bounds {
  if (destination.mapBounds) return destination.mapBounds;
  const points = [destination.coords, ...destination.viewspots.map((s) => s.coords)];
  const lats = points.map((p) => p.lat);
  const lons = points.map((p) => p.lon);
  const midLat = (Math.min(...lats) + Math.max(...lats)) / 2;
  const midLon = (Math.min(...lons) + Math.max(...lons)) / 2;
  const halfLat = Math.max(MIN_HALF_SPAN_LAT, ((Math.max(...lats) - Math.min(...lats)) / 2) * SPOT_PADDING);
  const halfLon = Math.max(
    halfLat / Math.cos(midLat * RAD),
    ((Math.max(...lons) - Math.min(...lons)) / 2) * SPOT_PADDING,
  );
  return {
    south: round3(midLat - halfLat),
    west: round3(midLon - halfLon),
    north: round3(midLat + halfLat),
    east: round3(midLon + halfLon),
  };
}

/** n×n evenly spaced points, north-west first, row by row (north to south). */
export function gridPoints(bounds: Bounds, n = GRID_SIZE): Coords[] {
  const points: Coords[] = [];
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      points.push({
        lat: round3(bounds.north - ((bounds.north - bounds.south) * row) / (n - 1)),
        lon: round3(bounds.west + ((bounds.east - bounds.west) * col) / (n - 1)),
      });
    }
  }
  return points;
}
