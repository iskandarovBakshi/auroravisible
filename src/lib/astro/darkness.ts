import * as SunCalc from 'suncalc';

/**
 * Sun altitude in degrees at a given instant and location.
 * suncalc >= 2.0 returns degrees (1.x returned radians) — do not convert.
 */
export function sunAltitudeDeg(date: Date, lat: number, lon: number): number {
  return SunCalc.getPosition(date, lat, lon).altitude;
}
