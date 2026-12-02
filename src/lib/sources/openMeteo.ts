import type { CloudHour } from '@/lib/types';

export interface WeatherHour {
  timeUtc: string;
  tempC: number;
  windKmh: number;
  cloudTotal: number;
}

export interface OpenMeteoParsed {
  cloudHours: CloudHour[];
  weatherHours: WeatherHour[];
}

interface HourlyArrays {
  time: string[];
  cloud_cover: number[];
  cloud_cover_low: number[];
  cloud_cover_mid: number[];
  cloud_cover_high: number[];
  temperature_2m: number[];
  wind_speed_10m: number[];
}

const REQUIRED: (keyof HourlyArrays)[] = [
  'time', 'cloud_cover', 'cloud_cover_low', 'cloud_cover_mid',
  'cloud_cover_high', 'temperature_2m', 'wind_speed_10m',
];

type CloudArrays = Pick<HourlyArrays, 'time' | 'cloud_cover_low' | 'cloud_cover_mid' | 'cloud_cover_high'>;

const CLOUD_ONLY: (keyof CloudArrays)[] = ['time', 'cloud_cover_low', 'cloud_cover_mid', 'cloud_cover_high'];

function hourlyOf(payload: unknown): HourlyArrays | null {
  return hourlyWith(payload, REQUIRED) as HourlyArrays | null;
}

function hourlyWith(payload: unknown, required: string[]): Record<string, unknown[]> | null {
  if (typeof payload !== 'object' || payload === null) return null;
  const hourly = (payload as Record<string, unknown>).hourly;
  if (typeof hourly !== 'object' || hourly === null) return null;
  const h = hourly as Record<string, unknown>;
  const len = Array.isArray(h.time) ? h.time.length : 0;
  if (len === 0) return null;
  for (const key of required) {
    if (!Array.isArray(h[key]) || (h[key] as unknown[]).length !== len) return null;
  }
  return h as Record<string, unknown[]>;
}

/**
 * Parse a multi-location Open-Meteo response into one entry per requested
 * location, in request order. Open-Meteo returns a bare object when a
 * single location was requested and an array otherwise. A malformed
 * element degrades to null; a length mismatch degrades the whole batch.
 */
export function parseOpenMeteoBatch(payload: unknown, expected: number): (OpenMeteoParsed | null)[] {
  return batchOf(payload, expected, parseOpenMeteoHourly);
}

/**
 * Parse a cloud-only multi-location response (low/mid/high layers, as the
 * sky map requests). `total` is the thickest layer, a lower bound on cover.
 */
export function parseCloudBatch(payload: unknown, expected: number): (CloudHour[] | null)[] {
  return batchOf(payload, expected, parseCloudHourly);
}

function parseCloudHourly(payload: unknown): CloudHour[] | null {
  const h = hourlyWith(payload, CLOUD_ONLY) as CloudArrays | null;
  if (!h) return null;
  const hours: CloudHour[] = [];
  for (let i = 0; i < h.time.length; i++) {
    const ms = Date.parse(`${h.time[i]}:00Z`);
    const [low, mid, high] = [h.cloud_cover_low[i], h.cloud_cover_mid[i], h.cloud_cover_high[i]];
    if (Number.isNaN(ms) || ![low, mid, high].every((v) => typeof v === 'number')) return null;
    hours.push({ timeUtc: new Date(ms).toISOString(), low, mid, high, total: Math.max(low, mid, high) });
  }
  return hours;
}

function batchOf<T>(payload: unknown, expected: number, parse: (p: unknown) => T | null): (T | null)[] {
  const list = Array.isArray(payload)
    ? payload
    : expected === 1 && payload !== null
      ? [payload]
      : null;
  if (!list || list.length !== expected) return new Array(expected).fill(null);
  return list.map(parse);
}

/**
 * Parse an Open-Meteo hourly forecast (requested with timezone=UTC) into
 * cloud and weather hours. Returns null on malformed payloads.
 */
export function parseOpenMeteoHourly(payload: unknown): OpenMeteoParsed | null {
  const h = hourlyOf(payload);
  if (!h) return null;

  const cloudHours: CloudHour[] = [];
  const weatherHours: WeatherHour[] = [];
  for (let i = 0; i < h.time.length; i++) {
    const ms = Date.parse(`${h.time[i]}:00Z`);
    if (Number.isNaN(ms)) return null;
    const timeUtc = new Date(ms).toISOString();
    cloudHours.push({
      timeUtc,
      low: h.cloud_cover_low[i],
      mid: h.cloud_cover_mid[i],
      high: h.cloud_cover_high[i],
      total: h.cloud_cover[i],
    });
    weatherHours.push({
      timeUtc,
      tempC: h.temperature_2m[i],
      windKmh: h.wind_speed_10m[i],
      cloudTotal: h.cloud_cover[i],
    });
  }
  return { cloudHours, weatherHours };
}
