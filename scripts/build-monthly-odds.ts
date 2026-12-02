/**
 * Precompute per-destination monthly aurora odds from:
 *  - GFZ Kp history (1996-2025)  -> P(Kp >= threshold) per month
 *  - Open-Meteo archive 2015-2024 -> P(clear dark window) per month
 *
 * Run manually: pnpm build:odds
 * Raw downloads are cached in .cache/ (gitignored); the output JSON is
 * committed at src/data/generated/monthly-odds.json.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { DESTINATIONS } from '../src/data/destinations';
import { parseGfzDailyMax } from '../src/lib/odds/parseGfzKp';
import {
  assembleMonthlyOdds,
  monthlyNightStats,
  monthlyPKp,
  type ClimatologyHour,
} from '../src/lib/odds/computeOdds';

const GFZ_URL = 'https://kp.gfz.de/app/files/Kp_ap_since_1932.txt';
const ARCHIVE_URL = 'https://archive-api.open-meteo.com/v1/archive';
const KP_YEARS: [number, number] = [1996, 2025];
const CLOUD_RANGE = { start: '2015-01-01', end: '2024-12-31' };
const CACHE_DIR = '.cache';
const OUT_FILE = 'src/data/generated/monthly-odds.json';
const REQUEST_GAP_MS = 500;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function cached(name: string, fetchFresh: () => Promise<string>): Promise<string> {
  const path = `${CACHE_DIR}/${name}`;
  if (existsSync(path)) return readFile(path, 'utf8');
  const text = await fetchFresh();
  await mkdir(CACHE_DIR, { recursive: true });
  await writeFile(path, text);
  return text;
}

async function fetchTextOrThrow(url: string): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.text();
}

function archiveHours(payload: unknown): ClimatologyHour[] {
  const hourly = (payload as { hourly?: { time?: string[]; cloud_cover?: number[] } }).hourly;
  if (!hourly?.time || !hourly.cloud_cover || hourly.time.length !== hourly.cloud_cover.length) {
    throw new Error('Malformed archive payload');
  }
  return hourly.time.map((t, i) => ({
    timeUtc: `${t}:00Z`,
    cloudTotal: hourly.cloud_cover![i],
  }));
}

async function main() {
  console.log('Loading GFZ Kp history...');
  const gfzText = await cached('Kp_ap_since_1932.txt', () => fetchTextOrThrow(GFZ_URL));
  const dailyMax = parseGfzDailyMax(gfzText, KP_YEARS[0], KP_YEARS[1]);
  if (!dailyMax) throw new Error('GFZ file failed to parse');
  console.log(`  ${dailyMax.length} days of Kp history (${KP_YEARS[0]}-${KP_YEARS[1]})`);

  const out: Record<string, unknown> = {};
  for (const dest of DESTINATIONS) {
    console.log(`Processing ${dest.name}...`);
    const params = new URLSearchParams({
      latitude: String(dest.coords.lat),
      longitude: String(dest.coords.lon),
      start_date: CLOUD_RANGE.start,
      end_date: CLOUD_RANGE.end,
      hourly: 'cloud_cover',
      timezone: 'UTC',
    });
    const text = await cached(`archive-${dest.slug}.json`, async () => {
      await sleep(REQUEST_GAP_MS);
      return fetchTextOrThrow(`${ARCHIVE_URL}?${params}`);
    });
    const hours = archiveHours(JSON.parse(text));
    const stats = monthlyNightStats(hours, dest.coords, dest.timezone);
    const pKp = monthlyPKp(dailyMax, dest.kpThreshold);
    out[dest.slug] = assembleMonthlyOdds(pKp, stats);
    const odds = out[dest.slug] as { month: number; odds: number }[];
    console.log(`  odds: ${odds.map((o) => o.odds).join(' ')}`);
  }

  await writeFile(
    OUT_FILE,
    JSON.stringify(
      {
        generated: new Date().toISOString().slice(0, 10),
        kpYears: KP_YEARS,
        cloudYears: [2015, 2024],
        destinations: out,
      },
      null,
      1,
    ),
  );
  console.log(`Wrote ${OUT_FILE}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
