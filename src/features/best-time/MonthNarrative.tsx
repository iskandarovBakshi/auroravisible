import type { MonthlyOdds } from '@/lib/odds/computeOdds';
import { monthName } from '@/lib/months';
import { LOCALE_META, getMessages, type Locale } from '@/i18n';

interface MonthNarrativeProps {
  odds: MonthlyOdds[];
  locale: Locale;
}

/** Why each month scores what it scores — the components, spelled out. */
export function MonthNarrative({ odds, locale }: MonthNarrativeProps) {
  const m = getMessages(locale);
  const tag = LOCALE_META[locale].intl;
  const open = odds.filter((o) => o.avgDarkHours >= 0.25);
  const best = [...open].sort((a, b) => b.odds - a.odds).slice(0, 3);
  return (
    <div>
      <h3>{m.bestTime.topMonthsHeading}</h3>
      <ol>
        {best.map((o) => (
          <li key={o.month}>
            <strong>{monthName(o.month, tag)}</strong> — {m.bestTime.monthItem(o.odds)}{' '}
            {m.bestTime.describe(
              Math.round(o.avgDarkHours),
              Math.round(o.pKp * 100),
              Math.round(o.pClear * 100),
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
