import Link from 'next/link';
import { LOCALE_META, getMessages, localeHref, type Locale } from '@/i18n';
import { monthName, monthShort } from '@/lib/months';
import { monthMatrixRows } from './monthMatrixRows';
import styles from './MonthMatrix.module.css';

interface MonthMatrixProps {
  locale: Locale;
}

/** Every destination's viewable months, each linking to its month page. */
export function MonthMatrix({ locale }: MonthMatrixProps) {
  const m = getMessages(locale);
  const tag = LOCALE_META[locale].intl;
  const href = (path: string) => localeHref(locale, path);

  return (
    <section aria-labelledby="month-matrix-heading">
      <h2 id="month-matrix-heading">{m.destinations.monthMatrixHeading}</h2>
      <p>{m.destinations.monthMatrixIntro}</p>
      <ul className={styles.rows}>
        {monthMatrixRows().map(({ destination, months }) => (
          <li key={destination.slug} className={styles.row}>
            <Link href={href(`/${destination.slug}/best-time`)} className={styles.name}>
              <span aria-hidden="true">{destination.flag}</span> {destination.name}
            </Link>
            <ul className={styles.months}>
              {months.map((month) => (
                <li key={month.slug}>
                  <Link
                    href={href(`/${destination.slug}/${month.slug}`)}
                    className={styles.chip}
                    aria-label={`${destination.name}, ${monthName(month.month, tag)}: ${month.odds}%`}
                  >
                    <span className={styles.month}>{monthShort(month.month, tag)}</span>
                    <span className={styles.odds}>{month.odds}%</span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
