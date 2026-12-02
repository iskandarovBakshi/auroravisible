export interface DailyMaxKp {
  /** YYYY-MM-DD, UTC */
  dateUtc: string;
  maxKp: number;
}

// "1996 01 01 00.0 01.50  0.00000  0.06250  3.333  18 1"
const ROW = /^(\d{4})\s+(\d{2})\s+(\d{2})\s+\d{2}\.\d\s+\d{2}\.\d{2}\s+\S+\s+\S+\s+(\d+(?:\.\d+)?)\s+\d+\s+\d$/;

/**
 * Parse the GFZ Kp_ap_since_1932 file into daily max Kp, restricted to
 * [fromYear, toYear]. Returns null when no rows parse.
 */
export function parseGfzDailyMax(
  text: string,
  fromYear: number,
  toYear: number,
): DailyMaxKp[] | null {
  const byDay = new Map<string, number>();
  for (const line of text.split('\n')) {
    const m = ROW.exec(line.trim());
    if (!m) continue;
    const year = Number(m[1]);
    if (year < fromYear || year > toYear) continue;
    const dateUtc = `${m[1]}-${m[2]}-${m[3]}`;
    const kp = Number(m[4]);
    const prev = byDay.get(dateUtc);
    if (prev === undefined || kp > prev) byDay.set(dateUtc, kp);
  }
  if (byDay.size === 0) return null;
  return [...byDay.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([dateUtc, maxKp]) => ({ dateUtc, maxKp }));
}
