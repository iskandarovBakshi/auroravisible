/**
 * The four visibility factors, each mapping raw conditions to [0, 1].
 * Constants are exported so they can be recalibrated against real nights.
 */

/** Sun altitude (deg) at or below which the sky counts as fully dark. */
export const DARK_ALT_DEG = -10;
/** Sun altitude (deg) at or above which aurora is washed out entirely. */
export const BRIGHT_ALT_DEG = -4;

/** Kp margin below threshold at which the geomagnetic factor reaches 0. */
export const KP_RAMP_BELOW = 2;
/** Total width of the Kp ramp (threshold - 2 ... threshold + 1). */
export const KP_RAMP_WIDTH = 3;

/** Weight of mid-level cloud relative to low cloud. */
export const MID_CLOUD_WEIGHT = 0.7;
/** Weight of high (cirrus) cloud relative to low cloud. */
export const HIGH_CLOUD_WEIGHT = 0.3;
/** Exponent making the sky factor slightly harsher than linear. */
export const SKY_EXPONENT = 1.2;

/** Maximum dimming by a full moon above the horizon. */
export const MOON_MAX_DIMMING = 0.25;

const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));

/** 1 in full darkness, 0 in twilight/daylight, linear ramp between. */
export function darknessFactor(sunAltDeg: number): number {
  return clamp01((BRIGHT_ALT_DEG - sunAltDeg) / (BRIGHT_ALT_DEG - DARK_ALT_DEG));
}

/**
 * Soft ramp around the destination's Kp threshold: 0 at threshold-2,
 * ~0.67 at threshold ("low on the horizon"), 1 from threshold+1 up.
 */
export function geomagneticFactor(kp: number, kpThreshold: number): number {
  return clamp01((kp - kpThreshold + KP_RAMP_BELOW) / KP_RAMP_WIDTH);
}

/** Combined cloud blockage percent: low blocks fully, mid and high partially. */
export function effectiveCloud(lowPct: number, midPct: number, highPct: number): number {
  return Math.min(100, Math.max(0, lowPct + MID_CLOUD_WEIGHT * midPct + HIGH_CLOUD_WEIGHT * highPct));
}

/** 1 for a clear sky, 0 for overcast, harsher than linear in between. */
export function skyFactor(effectiveCloudPct: number): number {
  return clamp01(1 - effectiveCloudPct / 100) ** SKY_EXPONENT;
}

/** Full moon above the horizon dims, but never kills, visibility. */
export function moonFactor(illuminationFraction: number, aboveHorizon: boolean): number {
  if (!aboveHorizon) return 1;
  return 1 - MOON_MAX_DIMMING * clamp01(illuminationFraction);
}
