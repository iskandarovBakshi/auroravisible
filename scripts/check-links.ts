/**
 * Link-rot check for destination data: every outbound URL plus every
 * YouTube embed ID (via oEmbed). Run manually: pnpm check:links
 *
 * 404/410/5xx and failed oEmbeds fail the run; 403 is assumed to be
 * bot-blocking and only reported.
 */
import { DESTINATIONS } from '../src/data/destinations';

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/127 Safari/537.36';
const HARD_FAIL = new Set([404, 410]);

interface CheckResult {
  label: string;
  status: number | 'error';
  failed: boolean;
}

async function statusOf(url: string): Promise<number | 'error'> {
  try {
    const res = await fetch(url, { headers: { 'user-agent': UA }, redirect: 'follow' });
    return res.status;
  } catch {
    return 'error';
  }
}

async function main() {
  const checks: { label: string; url: string; isEmbed: boolean }[] = [];
  for (const dest of DESTINATIONS) {
    for (const list of [dest.webcams, dest.tours] as const) {
      for (const item of list) {
        checks.push({ label: `${dest.slug}: ${'title' in item ? item.title : item.name}`, url: item.url, isEmbed: false });
      }
    }
    for (const cam of dest.webcams) {
      if (cam.youtubeId) {
        checks.push({
          label: `${dest.slug}: embed ${cam.youtubeId}`,
          url: `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${cam.youtubeId}&format=json`,
          isEmbed: true,
        });
      }
    }
  }

  const results: CheckResult[] = [];
  for (const check of checks) {
    const status = await statusOf(check.url);
    const failed =
      status === 'error' ||
      HARD_FAIL.has(status as number) ||
      (typeof status === 'number' && status >= 500) ||
      (check.isEmbed && status !== 200);
    const note = status === 403 && !failed ? ' (403: likely bot-blocking, check in a browser)' : '';
    console.log(`${failed ? 'FAIL' : ' ok '}  ${String(status).padStart(5)}  ${check.label}${note}`);
    results.push({ label: check.label, status, failed });
  }

  const failures = results.filter((r) => r.failed);
  console.log(`\n${results.length} checked, ${failures.length} failing`);
  if (failures.length > 0) process.exit(1);
}

main();
