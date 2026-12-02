/**
 * Thin I/O shell around the parsers. Each getter returns parsed data or
 * null — callers degrade gracefully, pages never throw on feed failures.
 *
 * SOURCE_FIXTURES=1 makes every getter read committed fixtures instead of
 * the network (deterministic e2e runs).
 */
import type { CloudHour, Coords, KpEntry } from '@/lib/types';
import { parseKpForecast } from './swpc';
import { parseGfzKpJson } from './gfz';
import { parse27DayOutlook, type OutlookDay } from './outlook27';
import { parseCloudBatch, parseOpenMeteoBatch, parseOpenMeteoHourly, type OpenMeteoParsed } from './openMeteo';
import { parseOvation, type Ovation } from './ovation';

const KP_FORECAST_URL =
  'https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json';
const OUTLOOK_URL = 'https://services.swpc.noaa.gov/text/27-day-outlook.txt';
const GFZ_KP_URL = 'https://kp.gfz.de/app/json/';
const OPEN_METEO_URL = 'https://api.open-meteo.com/v1/forecast';
const OPEN_METEO_CUSTOMER_URL = 'https://customer-api.open-meteo.com/v1/forecast';
const OVATION_URL = 'https://services.swpc.noaa.gov/json/ovation_aurora_latest.json';
const OPEN_METEO_CLOUD_LAYERS = 'cloud_cover_low,cloud_cover_mid,cloud_cover_high';
const OPEN_METEO_HOURLY =
  'cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,temperature_2m,wind_speed_10m';

const REVALIDATE_FAST_S = 1800; // Kp + cloud: 30 min
const REVALIDATE_SLOW_S = 21600; // 27-day outlook: 6 h
const REVALIDATE_ARCHIVE_S = 604800; // settled Kp history: 7 days
const REVALIDATE_GRID_S = 10800; // sky-map cloud grid: 3 h keeps ~40 points per destination inside the free quota

const useFixtures = () => process.env.SOURCE_FIXTURES === '1';

async function readFixture(name: string): Promise<string | null> {
  try {
    const { readFile } = await import('node:fs/promises');
    return await readFile(`tests/fixtures/${name}`, 'utf8');
  } catch {
    return null;
  }
}

async function fetchText(url: string, revalidate: number, fixture: string): Promise<string | null> {
  if (useFixtures()) return readFixture(fixture);
  try {
    const res = await fetch(url, { next: { revalidate } });
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

function parseJsonSafe(text: string | null): unknown {
  if (text === null) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

/**
 * Open-Meteo's free host is for non-commercial use; OPEN_METEO_API_KEY
 * moves every request to the commercial host.
 */
export function openMeteoEndpoint(apiKey: string | undefined): { url: string; params: Record<string, string> } {
  return apiKey
    ? { url: OPEN_METEO_CUSTOMER_URL, params: { apikey: apiKey } }
    : { url: OPEN_METEO_URL, params: {} };
}

function openMeteoUrl(params: Record<string, string>): string {
  const endpoint = openMeteoEndpoint(process.env.OPEN_METEO_API_KEY || undefined);
  return `${endpoint.url}?${new URLSearchParams({ ...params, ...endpoint.params })}`;
}

/** NOAA SWPC 3-day Kp forecast in 3-hour blocks. */
export async function getKpForecast(): Promise<KpEntry[] | null> {
  const text = await fetchText(KP_FORECAST_URL, REVALIDATE_FAST_S, 'swpc-kp-forecast.json');
  return parseKpForecast(parseJsonSafe(text));
}

/** NOAA SWPC 27-day outlook (daily max Kp). */
export async function getOutlook(): Promise<OutlookDay[] | null> {
  const text = await fetchText(OUTLOOK_URL, REVALIDATE_SLOW_S, '27-day-outlook.txt');
  return text === null ? null : parse27DayOutlook(text);
}

/**
 * GFZ Potsdam measured Kp (3-hour blocks) for whole UTC days, inclusive.
 * Ranges ending before today are settled, so they cache for a week.
 */
export async function getKpHistory(fromDate: string, toDate: string, now: Date): Promise<KpEntry[] | null> {
  const params = new URLSearchParams({
    start: `${fromDate}T00:00:00Z`,
    end: `${toDate}T23:59:59Z`,
    index: 'Kp',
  });
  const settled = toDate < now.toISOString().slice(0, 10);
  const text = await fetchText(
    `${GFZ_KP_URL}?${params}`,
    settled ? REVALIDATE_ARCHIVE_S : REVALIDATE_FAST_S,
    'gfz-kp.json',
  );
  return parseGfzKpJson(parseJsonSafe(text));
}

/** Open-Meteo 7-day hourly cloud + weather for a location. */
export async function getOpenMeteo(coords: Coords): Promise<OpenMeteoParsed | null> {
  const url = openMeteoUrl({
    latitude: String(coords.lat),
    longitude: String(coords.lon),
    hourly: OPEN_METEO_HOURLY,
    forecast_days: '7',
    timezone: 'UTC',
  });
  const text = await fetchText(
    url,
    REVALIDATE_FAST_S,
    'open-meteo-forecast.json',
  );
  return parseOpenMeteoHourly(parseJsonSafe(text));
}

/**
 * Open-Meteo forecasts for several locations in ONE request (comma
 * lists), returned in request order. One shared URL means one fetch-cache
 * entry site-wide — on Cloudflare every cache miss costs subrequests, so
 * per-destination fetches here once blew the 50-per-invocation cap.
 */
export async function getOpenMeteoAll(coordsList: Coords[]): Promise<(OpenMeteoParsed | null)[]> {
  if (coordsList.length === 0) return [];
  const url = openMeteoUrl({
    latitude: coordsList.map((c) => c.lat).join(','),
    longitude: coordsList.map((c) => c.lon).join(','),
    hourly: OPEN_METEO_HOURLY,
    forecast_days: '7',
    timezone: 'UTC',
  });
  const text = await fetchText(
    url,
    REVALIDATE_FAST_S,
    'open-meteo-batch.json',
  );
  return parseOpenMeteoBatch(parseJsonSafe(text), coordsList.length);
}

/**
 * Cloud layers for one destination's sky map (grid points + viewspots) in
 * ONE request, request order. Cached 3 h: the map shows a pattern, not a
 * minute-by-minute number, and every location counts against the quota.
 */
export async function getCloudGrid(slug: string, coordsList: Coords[]): Promise<(CloudHour[] | null)[]> {
  if (coordsList.length === 0) return [];
  const url = openMeteoUrl({
    latitude: coordsList.map((c) => c.lat).join(','),
    longitude: coordsList.map((c) => c.lon).join(','),
    hourly: OPEN_METEO_CLOUD_LAYERS,
    forecast_days: '2',
    timezone: 'UTC',
  });
  const text = await fetchText(url, REVALIDATE_GRID_S, `open-meteo-grid-${slug}.json`);
  return parseCloudBatch(parseJsonSafe(text), coordsList.length);
}

/** NOAA SWPC OVATION aurora nowcast (northern band only). */
export async function getOvation(): Promise<Ovation | null> {
  const text = await fetchText(OVATION_URL, REVALIDATE_FAST_S, 'ovation-latest.json');
  return parseOvation(parseJsonSafe(text));
}
