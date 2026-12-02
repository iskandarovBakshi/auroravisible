import Link from 'next/link';
import { DESTINATIONS } from '@/data/destinations';
import { monthlyOddsFor } from '@/lib/odds/monthlyOdds';
import { monthName, monthSlug } from '@/lib/months';
import { LOCALE_META, getMessages, localeHref, type Locale } from '@/i18n';
import { bestMonthOf } from './bestMonth';
import styles from './BestMonthGrid.module.css';

/** The booking answer, front and center: each destination's best month. */
export function BestMonthGrid({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const tag = LOCALE_META[locale].intl;
  const entries = DESTINATIONS.map((destination) => {
    const odds = monthlyOddsFor(destination.slug);
    const best = odds ? bestMonthOf(odds) : null;
    return { destination, best };
  }).filter((e) => e.best !== null);

  return (
    <ul className={styles.grid}>
      {entries.map(({ destination, best }) => (
        <li key={destination.slug} className={styles.cell}>
          <span className={styles.place}>{destination.name}</span>
          <Link
            href={localeHref(locale, `/${destination.slug}/${monthSlug(best!.month)}`)}
            className={styles.month}
          >
            {monthName(best!.month, tag)} <span className={styles.odds}>{best!.odds}%</span>
          </Link>
          <span className={styles.year}>
            <Link href={localeHref(locale, `/${destination.slug}/best-time`)}>
              {m.home.fullYear}
            </Link>
          </span>
        </li>
      ))}
    </ul>
  );
}
