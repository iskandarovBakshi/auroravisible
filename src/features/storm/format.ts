export const formatKp = (kp: number): string => kp.toFixed(1);

/** Long localized date for a UTC calendar day, e.g. "10 October 2026". */
export function dateLabel(dateUtc: string, localeTag: string): string {
  return new Date(`${dateUtc}T12:00:00Z`).toLocaleDateString(localeTag, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
