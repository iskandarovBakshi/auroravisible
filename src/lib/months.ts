/** Month slug helpers for the per-month SEO pages. */

export const MONTH_SLUGS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
] as const;

/** 1-12 for a valid lowercase slug, null otherwise. */
export function monthFromSlug(slug: string): number | null {
  const index = (MONTH_SLUGS as readonly string[]).indexOf(slug);
  return index === -1 ? null : index + 1;
}

/** Localized full month name via Intl (defaults to English). */
export function monthName(month: number, localeTag = 'en'): string {
  return new Intl.DateTimeFormat(localeTag, { month: 'long', timeZone: 'UTC' }).format(
    new Date(Date.UTC(2026, month - 1, 15)),
  );
}

/** Localized short month name via Intl. */
export function monthShort(month: number, localeTag = 'en'): string {
  return new Intl.DateTimeFormat(localeTag, { month: 'short', timeZone: 'UTC' }).format(
    new Date(Date.UTC(2026, month - 1, 15)),
  );
}

export function monthSlug(month: number): string {
  return MONTH_SLUGS[month - 1];
}

export function nextMonth(month: number): number {
  return (month % 12) + 1;
}

export function prevMonth(month: number): number {
  return ((month + 10) % 12) + 1;
}
