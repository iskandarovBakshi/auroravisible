import Link from 'next/link';
import type { DayMax } from '@/lib/storm';
import { gScaleFor } from '@/lib/storm';
import { LOCALE_META, localeHref, type Locale } from '@/i18n';
import { dateLabel, formatKp } from './format';
import styles from './StormNightList.module.css';

interface StormNightListProps {
  days: DayMax[];
  locale: Locale;
}

/** Links to storm-night pages, one per date, with the day's peak. */
export function StormNightList({ days, locale }: StormNightListProps) {
  const tag = LOCALE_META[locale].intl;
  return (
    <ul className={styles.list}>
      {days.map((d) => (
        <li key={d.dateUtc} className={styles.item} data-level={gScaleFor(d.maxKp).level}>
          <Link href={localeHref(locale, `/storm/${d.dateUtc}`)}>{dateLabel(d.dateUtc, tag)}</Link>
          <span className={styles.kp}>
            Kp {formatKp(d.maxKp)} · {gScaleFor(d.maxKp).level}
          </span>
        </li>
      ))}
    </ul>
  );
}
