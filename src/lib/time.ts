/** Timezone helpers built on Intl — no date library needed. */

const NIGHT_START_HOUR = 18;
const NIGHT_END_HOUR = 6;

function parts(utc: string | Date, timeZone: string): { hour: number; dateKey: string } {
  const date = typeof utc === 'string' ? new Date(utc) : utc;
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23',
  });
  const map: Record<string, string> = {};
  for (const p of fmt.formatToParts(date)) map[p.type] = p.value;
  return {
    hour: Number(map.hour),
    dateKey: `${map.year}-${map.month}-${map.day}`,
  };
}

/** Local hour (0-23) of a UTC instant in the given timezone. */
export function localHour(utc: string | Date, timeZone: string): number {
  return parts(utc, timeZone).hour;
}

/** Local calendar date (YYYY-MM-DD) of a UTC instant. */
export function localDateKey(utc: string | Date, timeZone: string): string {
  return parts(utc, timeZone).dateKey;
}

/** Shift a YYYY-MM-DD key by n days (calendar arithmetic in UTC). */
export function shiftDateKey(dateKey: string, days: number): string {
  const d = new Date(`${dateKey}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/**
 * Which local night (keyed by the evening's date) an instant belongs to.
 * Evenings (>= 18:00) belong to that date; early mornings (< 06:00) to the
 * previous date; daytime instants belong to no night.
 */
export function nightOf(utc: string | Date, timeZone: string): string | null {
  const { hour, dateKey } = parts(utc, timeZone);
  if (hour >= NIGHT_START_HOUR) return dateKey;
  if (hour < NIGHT_END_HOUR) return shiftDateKey(dateKey, -1);
  return null;
}

/** "HH:00" for a 0-24 hour. */
export function hourLabel(hour: number): string {
  return `${String(hour).padStart(2, '0')}:00`;
}
