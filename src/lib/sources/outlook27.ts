export interface OutlookDay {
  /** YYYY-MM-DD, UTC */
  dateUtc: string;
  /** Largest expected daily Kp */
  maxKp: number;
}

const MONTHS: Record<string, string> = {
  Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06',
  Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12',
};

const ROW = /^(\d{4})\s+([A-Z][a-z]{2})\s+(\d{1,2})\s+\d+\s+\d+\s+(\d+(?:\.\d+)?)\s*$/;

/**
 * Parse the SWPC 27-day outlook text table into daily max-Kp rows.
 * Returns null when the text contains no recognizable rows.
 */
export function parse27DayOutlook(text: string): OutlookDay[] | null {
  const days: OutlookDay[] = [];
  for (const line of text.split('\n')) {
    const m = ROW.exec(line.trim());
    if (!m) continue;
    const month = MONTHS[m[2]];
    if (!month) continue;
    days.push({
      dateUtc: `${m[1]}-${month}-${m[3].padStart(2, '0')}`,
      maxKp: Number(m[4]),
    });
  }
  return days.length > 0 ? days : null;
}

/** Outlook days from today (UTC) onward; the table starts on its issue Monday. */
export function upcomingOutlook(days: OutlookDay[], now: Date): OutlookDay[] {
  const today = now.toISOString().slice(0, 10);
  return days.filter((d) => d.dateUtc >= today);
}
