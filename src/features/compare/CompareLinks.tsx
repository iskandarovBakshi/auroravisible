import Link from 'next/link';
import type { Destination } from '@/lib/types';
import { comparePartners, isCanonicalOrder, pairSlug, seasonStats } from '@/lib/compare';
import { monthlyOddsFor } from '@/lib/odds/monthlyOdds';
import { monthName } from '@/lib/months';
import { LOCALE_META, getMessages, localeHref, type Locale } from '@/i18n';
import styles from './CompareLinks.module.css';

interface CompareLinksProps {
  destination: Destination;
  locale: Locale;
  /** Slug of a destination to leave out, e.g. the other side of the current pair */
  exclude?: string;
}

/** The comparison links for one destination, with the numbers up front. */
export function CompareLinks({ destination, locale, exclude }: CompareLinksProps) {
  const m = getMessages(locale);
  const tag = LOCALE_META[locale].intl;
  const ownOdds = monthlyOddsFor(destination.slug);
  const own = ownOdds ? seasonStats(ownOdds) : null;
  const others = comparePartners(destination.slug).filter((d) => d.slug !== exclude);

  return (
    <ul className={styles.list}>
      {others.map((other) => {
        const pair: [Destination, Destination] = [destination, other];
        const slug = isCanonicalOrder(pair)
          ? pairSlug(destination, other)
          : pairSlug(other, destination);
        const otherOdds = monthlyOddsFor(other.slug);
        const stats = otherOdds ? seasonStats(otherOdds) : null;
        const ahead = own && stats ? stats.avgOdds > own.avgOdds : false;
        return (
          <li key={other.slug} className={styles.item}>
            <Link href={localeHref(locale, `/compare/${slug}`)} className={styles.link}>
              <span className={styles.name}>
                {m.dest.vs} <span aria-hidden="true">{other.flag}</span> {other.name}
              </span>
              {own && stats && (
                <span className={styles.hint}>
                  <span className={ahead ? styles.ahead : undefined}>{stats.avgOdds}%</span>{' '}
                  {m.dest.compareHintTail(
                    destination.name,
                    own.avgOdds,
                    monthName(stats.bestMonth.month, tag),
                    stats.bestMonth.odds,
                  )}
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
