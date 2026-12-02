import type { KpEntry } from '@/lib/types';
import type { OutlookDay } from './outlook27';
import { shiftDateKey } from '@/lib/time';

const BLOCK_START_HOURS = [0, 3, 6, 9, 12, 15, 18, 21];

/**
 * Extend the precise 3-day Kp forecast with crude 27-day-outlook values,
 * out to `horizonDays` from `now`. Filling is per 3-hour block — the Kp
 * product usually ends mid-day, and a partially covered day must still
 * get its remaining blocks. Outlook blocks carry the daily max Kp and
 * are flagged lowConfidence.
 */
export function extendWithOutlook(
  kpEntries: KpEntry[],
  outlook: OutlookDay[] | null,
  now: Date,
  horizonDays: number,
): KpEntry[] {
  if (!outlook) return kpEntries;

  const covered = new Set(kpEntries.map((e) => e.timeUtc));
  const today = now.toISOString().slice(0, 10);
  const horizon = shiftDateKey(today, horizonDays);

  const synthetic = outlook
    .filter((d) => d.dateUtc >= today && d.dateUtc < horizon)
    .flatMap((d) =>
      BLOCK_START_HOURS.map((h): KpEntry => ({
        timeUtc: `${d.dateUtc}T${String(h).padStart(2, '0')}:00:00.000Z`,
        kp: d.maxKp,
        kind: 'predicted',
        lowConfidence: true,
      })),
    )
    .filter((e) => !covered.has(e.timeUtc));

  return [...kpEntries, ...synthetic];
}
