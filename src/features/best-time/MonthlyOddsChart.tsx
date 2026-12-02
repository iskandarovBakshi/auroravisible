import Link from 'next/link';
import type { MonthlyOdds } from '@/lib/odds/computeOdds';
import { monthShort, monthSlug } from '@/lib/months';
import { LOCALE_META, getMessages, localeHref, type Locale } from '@/i18n';
import styles from './MonthlyOddsChart.module.css';

interface MonthlyOddsChartProps {
  odds: MonthlyOdds[];
  locale: Locale;
  /** When set, month labels link to `${linkBase}/<month-slug>` (unprefixed path) */
  linkBase?: string;
  /** 1-12: visually marks the month the current page is about */
  highlightMonth?: number;
}

/** Twelve months, one bar each: the chance a night offers a real viewing window. */
export function MonthlyOddsChart({ odds, locale, linkBase, highlightMonth }: MonthlyOddsChartProps) {
  const m = getMessages(locale);
  const tag = LOCALE_META[locale].intl;
  const best = Math.max(...odds.map((o) => o.odds));
  return (
    <ol className={styles.chart} dir="ltr">
      {odds.map((o) => {
        const closed = o.avgDarkHours < 0.25;
        const className = [
          styles.row,
          !closed && o.odds === best ? styles.best : '',
          closed ? styles.closed : '',
          o.month === highlightMonth ? styles.current : '',
        ]
          .filter(Boolean)
          .join(' ');
        const label = monthShort(o.month, tag);
        return (
          <li key={o.month} className={className}>
            <span className={styles.month}>
              {linkBase ? (
                <Link href={localeHref(locale, `${linkBase}/${monthSlug(o.month)}`)}>{label}</Link>
              ) : (
                label
              )}
            </span>
            <span className={styles.track}>
              <span
                className={styles.fill}
                style={{ '--w': `${Math.max(o.odds, 1)}%` } as React.CSSProperties}
              />
            </span>
            <span className={styles.value}>
              {closed ? m.bestTime.monthsShortNote : m.monthPage.pctOfNights(o.odds)}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
