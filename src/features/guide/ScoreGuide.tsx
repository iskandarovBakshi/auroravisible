import type { FactorName } from '@/lib/types';
import type { Locale } from '@/i18n';
import { GUIDE_BANDS, bandColor, getScoreGuideCopy, guideBandFor } from './guideBands';
import { FactorIcon } from './FactorIcon';
import styles from './ScoreGuide.module.css';

const REASON_ORDER: FactorName[] = ['sky', 'darkness', 'geomagnetic', 'moon'];
/** Matches limitingCopy(): at 8+ nothing is holding the night back. */
const NO_LIMIT_FROM = 8;

interface ScoreGuideProps {
  locale: Locale;
  /** Tonight's night at one destination; highlights where it lands. */
  night?: { score: number; limitingFactor: FactorName | null };
}

/** Score bands and limiting reasons turned into what to actually do. */
export function ScoreGuide({ locale, night }: ScoreGuideProps) {
  const copy = getScoreGuideCopy(locale);

  const currentBand = night ? guideBandFor(night.score) : null;
  const currentReason =
    night && night.score < NO_LIMIT_FROM ? night.limitingFactor : null;

  return (
    <section aria-labelledby="score-guide-heading" className={styles.guide}>
      <h2 id="score-guide-heading">{copy.heading}</h2>
      <p className={styles.intro}>{copy.intro}</p>

      <ol className={styles.bands}>
        {GUIDE_BANDS.map((band) => {
          const isCurrent = band === currentBand;
          const entry = copy.bands[band];
          return (
            <li
              key={band}
              className={isCurrent ? `${styles.tile} ${styles.current}` : styles.tile}
              aria-current={isCurrent ? 'true' : undefined}
              style={{ '--tone': bandColor(band) } as React.CSSProperties}
            >
              {isCurrent && <span className={styles.chip}>{copy.tonightChip}</span>}
              <span className={styles.range} dir="ltr">
                {entry.range}
              </span>
              <h3 className={styles.title}>{entry.title}</h3>
              <p className={styles.body}>{entry.body}</p>
            </li>
          );
        })}
      </ol>

      <h3 className={styles.reasonsHeading}>{copy.reasonsHeading}</h3>
      <ul className={styles.reasons}>
        {REASON_ORDER.map((factor) => {
          const isCurrent = factor === currentReason;
          const entry = copy.reasons[factor];
          return (
            <li
              key={factor}
              className={isCurrent ? `${styles.reason} ${styles.current}` : styles.reason}
              aria-current={isCurrent ? 'true' : undefined}
            >
              {isCurrent && <span className={styles.chip}>{copy.tonightChip}</span>}
              <span className={styles.icon}>
                <FactorIcon factor={factor} />
              </span>
              <h4 className={styles.title}>{entry.title}</h4>
              <p className={styles.body}>{entry.body}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
