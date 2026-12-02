import type { OutlookDay } from '@/lib/sources/outlook27';
import { gScaleFor, isoWeekdayIndex, kpBand, type KpBand } from '@/lib/storm';
import { currentTime } from '@/lib/clock';
import { LOCALE_META, getMessages, type Locale } from '@/i18n';
import styles from './OutlookChart.module.css';
import { KpNote } from '@/features/glossary/KpNote';

const BAND_ORDER: KpBand[] = ['storm', 'active', 'quiet'];
const WEEK = 7;
/** A known Monday; the next six days give localized weekday initials. */
const MONDAY_UTC = Date.UTC(2026, 9, 12, 12);
const DAY_MS = 86_400_000;

function weekdayInitials(tag: string): string[] {
  const format = new Intl.DateTimeFormat(tag, { weekday: 'narrow', timeZone: 'UTC' });
  return Array.from({ length: WEEK }, (_, i) => format.format(MONDAY_UTC + i * DAY_MS));
}

/** Tooltips near the grid's edges open inward so they stay on screen. */
function tipSide(column: number): string {
  if (column <= 1) return styles.tipStart;
  if (column >= WEEK - 2) return styles.tipEnd;
  return '';
}

interface OutlookChartProps {
  outlook: OutlookDay[];
  locale: Locale;
  /** Half-width column: key goes under the calendar as band labels only. */
  stacked?: boolean;
}

/** The NOAA 27-day outlook as a calendar heatmap, one cell per day. */
export function OutlookChart({ outlook, locale, stacked = false }: OutlookChartProps) {
  const m = getMessages(locale);
  const tag = LOCALE_META[locale].intl;
  const today = currentTime().toISOString().slice(0, 10);
  const offset = outlook.length > 0 ? isoWeekdayIndex(outlook[0].dateUtc) : 0;
  const label = (day: OutlookDay): string => {
    const date = new Date(`${day.dateUtc}T12:00:00Z`).toLocaleDateString(tag, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    });
    return m.storm.barTooltip(date, day.maxKp, gScaleFor(day.maxKp).level);
  };
  return (
    // Calendars keep reading left-to-right in RTL locales, like the time axes.
    <div dir="ltr" className={stacked ? styles.stacked : styles.layout}>
      <div className={styles.calendar}>
        <div className={styles.weekdays} aria-hidden="true">
          {weekdayInitials(tag).map((initial, i) => (
            <span key={i}>{initial}</span>
          ))}
        </div>
        <ol className={styles.grid}>
          {outlook.map((day, i) => {
            const band = kpBand(day.maxKp);
            const dayNum = Number(day.dateUtc.slice(8, 10));
            const showMonth = i === 0 || dayNum === 1;
            const month = new Date(`${day.dateUtc}T12:00:00Z`).toLocaleDateString(tag, {
              month: 'short',
              timeZone: 'UTC',
            });
            const classes = [styles.cell, styles[band], tipSide((offset + i) % WEEK)];
            if (day.dateUtc === today) classes.push(styles.today);
            return (
              <li
                key={day.dateUtc}
                className={classes.join(' ')}
                style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
                tabIndex={0}
                aria-label={`${label(day)} · ${m.storm.bandLegend[band]}`}
              >
                <span className={styles.date} aria-hidden="true">
                  {dayNum}
                  {showMonth && <span className={styles.month}> {month}</span>}
                </span>
                <span className={styles.kp} aria-hidden="true">
                  {day.maxKp}
                </span>
                <span className={styles.tip} aria-hidden="true">
                  {label(day)}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
      <dl className={stacked ? styles.keyInline : styles.key}>
        {BAND_ORDER.map((band) => (
          <div key={band} className={styles.keyItem}>
            <dt>
              <span className={`${styles.swatch} ${styles[band]}`} aria-hidden="true" />
              {m.storm.bandLegend[band]}
            </dt>
            {!stacked && <dd>{m.storm.bandMeaning[band]}</dd>}
          </div>
        ))}
      </dl>
      {stacked && <KpNote locale={locale} />}
    </div>
  );
}
