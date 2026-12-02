import Link from 'next/link';
import type { Destination } from '@/lib/types';
import type { MonthlyOdds } from '@/lib/odds/computeOdds';
import { monthShort, monthSlug } from '@/lib/months';
import { LOCALE_META, getMessages, localeHref, type Locale } from '@/i18n';
import styles from './CompareChart.module.css';

const SERIES_TONES = ['var(--aurora-deep)', 'var(--compare-b)'];
const NO_DARKNESS_HOURS = 0.25;

interface CompareChartProps {
  sides: { destination: Destination; odds: MonthlyOdds[] }[];
  locale: Locale;
}

/** Month-by-month odds, two destinations side by side. */
export function CompareChart({ sides, locale }: CompareChartProps) {
  const msg = getMessages(locale);
  const tag = LOCALE_META[locale].intl;
  const valueNote = (m: MonthlyOdds): string =>
    m.avgDarkHours < NO_DARKNESS_HOURS ? msg.bestTime.monthsShortNote : `${m.odds}%`;
  return (
    // Time axes keep reading left-to-right in RTL locales.
    <div dir="ltr">
      <div className={styles.legend}>
        {sides.map(({ destination }, i) => (
          <span key={destination.slug} className={styles.legendItem}>
            <span
              className={styles.dot}
              style={{ '--tone': SERIES_TONES[i] } as React.CSSProperties}
            />
            {destination.name}
          </span>
        ))}
      </div>
      <ol className={styles.chart}>
        {Array.from({ length: 12 }, (_, monthIndex) => (
          <li key={monthIndex} className={styles.row}>
            <span className={styles.month}>
              <Link
                href={localeHref(
                  locale,
                  `/${sides[0].destination.slug}/${monthSlug(monthIndex + 1)}`,
                )}
              >
                {monthShort(monthIndex + 1, tag)}
              </Link>
            </span>
            <span className={styles.bars}>
              {sides.map(({ destination, odds }, i) => {
                const m = odds[monthIndex];
                return (
                  <span key={destination.slug} className={styles.barLine}>
                    <span className={styles.track}>
                      <span
                        className={styles.fill}
                        style={
                          {
                            '--w': `${Math.max(m.odds, 1)}%`,
                            '--tone':
                              m.avgDarkHours < NO_DARKNESS_HOURS
                                ? 'var(--night-700)'
                                : SERIES_TONES[i],
                          } as React.CSSProperties
                        }
                      />
                    </span>
                    <span className={styles.value}>{valueNote(m)}</span>
                  </span>
                );
              })}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
