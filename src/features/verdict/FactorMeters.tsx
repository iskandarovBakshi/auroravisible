import type { FactorName, FactorSet } from '@/lib/types';
import { getMessages, type Locale } from '@/i18n';
import styles from './FactorMeters.module.css';

const FACTOR_ICONS: Record<FactorName, string> = {
  darkness: '\u{1F311}',
  geomagnetic: '☀️',
  sky: '☁️',
  moon: '\u{1F315}',
};

const FACTOR_ORDER: FactorName[] = ['darkness', 'geomagnetic', 'sky', 'moon'];

interface FactorMetersProps {
  factors: FactorSet;
  limiting: FactorName | null;
  locale: Locale;
}

/** Four 0-1 meters, value shown inline; tooltips explain each. The limiting factor is singled out. */
export function FactorMeters({ factors, limiting, locale }: FactorMetersProps) {
  const m = getMessages(locale);
  return (
    <ul className={styles.list}>
      {FACTOR_ORDER.map((name) => {
        const value = factors[name];
        const pct = Math.round(value * 100);
        const isLimiting = name === limiting && value < 0.95;
        const tipId = `factor-tip-${name}`;
        return (
          <li
            key={name}
            className={isLimiting ? `${styles.row} ${styles.limiting}` : styles.row}
            tabIndex={0}
            aria-describedby={tipId}
          >
            <span className={styles.name}>
              <span aria-hidden="true">{FACTOR_ICONS[name]}</span> {m.factors.names[name]}
            </span>
            <span
              className={styles.track}
              role="meter"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
              aria-label={m.factors.names[name]}
            >
              <span
                className={styles.fill}
                style={{ '--w': `${pct}%` } as React.CSSProperties}
              />
            </span>
            <span className={styles.pct} aria-hidden="true">
              {pct}%
            </span>
            <span id={tipId} role="tooltip" className={styles.tip}>
              <strong>
                {m.factors.names[name]}: {pct}%{isLimiting ? ` ${m.factors.weakSpot}` : ''}
              </strong>
              <br />
              {m.factors.explainers[name]}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
