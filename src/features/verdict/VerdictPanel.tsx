import type { NightScore } from '@/lib/types';
import { getMessages, type Locale } from '@/i18n';
import { bestWindow } from '@/lib/score/window';
import { hourLabel, localHour } from '@/lib/time';
import styles from './VerdictPanel.module.css';
import { ScoreBadge } from './ScoreBadge';
import { FactorMeters } from './FactorMeters';
import { NightTimeline } from './NightTimeline';
import { glowOf, limitingCopy } from './tone';
import { getScoreGuideCopy, guideBandFor } from '@/features/guide/guideBands';
import { KpNote } from '@/features/glossary/KpNote';

interface VerdictPanelProps {
  destinationName: string;
  /** Country flag emoji shown before the name */
  flag?: string;
  night: NightScore;
  timezone: string;
  updatedUtc: string;
  locale: Locale;
}

/** The destination-page hero: tonight's answer under a score-driven aurora curtain. */
export function VerdictPanel({
  destinationName,
  flag,
  night,
  timezone,
  updatedUtc,
  locale,
}: VerdictPanelProps) {
  const m = getMessages(locale);
  const updated = new Date(updatedUtc);
  const window = bestWindow(night);
  const localLabel = (utc: string) => hourLabel(localHour(utc, timezone));
  const windowEndHour = window ? localHour(window.endUtc, timezone) : 0;
  const windowLabel = window
    ? `${localLabel(window.startUtc)}–${hourLabel(windowEndHour === 0 ? 24 : windowEndHour)}`
    : null;

  return (
    <article
      className={styles.panel}
      style={{ '--glow': glowOf(night.score) } as React.CSSProperties}
    >
      <div className={styles.content}>
        <div className={styles.head}>
          <div>
            <h1 className={styles.headline}>
              {flag && <span aria-hidden="true">{flag} </span>}
              {m.verdict.headline(destinationName, getScoreGuideCopy(locale).bands[guideBandFor(night.score)].title)}
            </h1>
            <p className={styles.reason}>
              {limitingCopy(night.limitingFactor, night.score, m)}
            </p>
          </div>
          <ScoreBadge score={night.score} />
        </div>
        <div className={styles.grid}>
          <div>
            <p className={styles.timelineLabel}>{m.verdict.hourByHour}</p>
            {windowLabel && <p className={styles.bestWindow}>{m.verdict.bestWindow(windowLabel)}</p>}
            <NightTimeline
              blocks={night.blocks}
              timezone={timezone}
              locale={locale}
              window={window}
            />
            <KpNote locale={locale} />
          </div>
          {night.bestBlock && (
            <div>
              <p className={styles.timelineLabel}>
                {m.verdict.factorsAt(localLabel(night.bestBlock.startUtc))}
              </p>
              <FactorMeters
                factors={night.bestBlock.factors}
                limiting={night.score < 8 ? night.limitingFactor : null}
                locale={locale}
              />
            </div>
          )}
        </div>
        <p className={styles.updated}>
          {m.verdict.updated(
            updated.toLocaleTimeString('en-GB', {
              hour: '2-digit',
              minute: '2-digit',
              timeZone: timezone,
            }),
          )}
        </p>
      </div>
    </article>
  );
}
