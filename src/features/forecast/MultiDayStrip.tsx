import type { NightScore } from '@/lib/types';
import { LOCALE_META, getMessages, type Locale } from '@/i18n';
import styles from './MultiDayStrip.module.css';
import { scoreColor } from '@/features/verdict/tone';
import { getScoreGuideCopy, guideBandFor } from '@/features/guide/guideBands';

interface MultiDayStripProps {
  nights: NightScore[];
  timezone: string;
  locale: Locale;
}

function nightLabel(dateLocal: string, timezone: string, localeTag: string): string {
  const date = new Date(`${dateLocal}T12:00:00Z`);
  return date.toLocaleDateString(localeTag, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: timezone,
  });
}

/** The 7-night outlook. Nights beyond the precise Kp forecast say so. */
export function MultiDayStrip({ nights, timezone, locale }: MultiDayStripProps) {
  const m = getMessages(locale);
  const tag = LOCALE_META[locale].intl;
  const guide = getScoreGuideCopy(locale);
  return (
    <ol className={styles.strip} dir="ltr">
      {nights.map((night, i) => (
        <li
          key={night.dateLocal}
          className={styles.night}
          style={{ '--tone': scoreColor(night.score) } as React.CSSProperties}
        >
          <span className={styles.day}>
            {i === 0 ? m.strip.tonight : nightLabel(night.dateLocal, timezone, tag)}
          </span>
          <span className={styles.score}>{night.score.toFixed(1)}</span>
          <span className={styles.verdict}>{guide.bands[guideBandFor(night.score)].title}</span>
          <span className={styles.note}>
            {night.highConfidence ? '\u00a0' : m.strip.roughEstimate}
          </span>
        </li>
      ))}
    </ol>
  );
}
