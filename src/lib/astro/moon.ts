import * as SunCalc from 'suncalc';

export interface MoonState {
  /** Illuminated fraction, 0 (new) to 1 (full) */
  illumination: number;
  aboveHorizon: boolean;
}

/**
 * Moon illumination and whether it is above the horizon at an instant.
 * suncalc >= 2.0 reports altitude in degrees; only the sign matters here.
 */
export function moonState(date: Date, lat: number, lon: number): MoonState {
  const illumination = SunCalc.getMoonIllumination(date).fraction;
  const altitude = SunCalc.getMoonPosition(date, lat, lon).altitude;
  return { illumination, aboveHorizon: altitude > 0 };
}
