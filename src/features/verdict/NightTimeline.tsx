import type { BlockScore } from '@/lib/types';
import type { TimeWindow } from '@/lib/score/window';
import { getMessages, type Locale } from '@/i18n';
import { hourLabel, localHour } from '@/lib/time';
import styles from './NightTimeline.module.css';
import { scoreColor } from './tone';

const STORM_KP = 5;

interface NightTimelineProps {
  blocks: BlockScore[];
  timezone: string;
  locale: Locale;
  /** Blocks inside this window are highlighted as tonight's best */
  window?: TimeWindow | null;
}

const inWindow = (block: BlockScore, window: TimeWindow | null | undefined): boolean =>
  !!window && block.startUtc >= window.startUtc && block.endUtc <= window.endUtc;

/** Tonight hour by hour: one tile per 3-hour block, tone and number = score. */
export function NightTimeline({ blocks, timezone, locale, window }: NightTimelineProps) {
  const m = getMessages(locale);
  return (
    <ol className={styles.timeline} dir="ltr">
      {blocks.map((block) => {
        const from = localHour(block.startUtc, timezone);
        const isBest = inWindow(block, window);
        return (
          <li
            key={block.startUtc}
            className={isBest ? `${styles.block} ${styles.best}` : styles.block}
            title={m.verdict.blockTitle(
              hourLabel(from),
              block.score.toFixed(1),
              block.kp.toFixed(1),
            )}
          >
            <span
              className={styles.bar}
              style={{ '--tone': scoreColor(block.score) } as React.CSSProperties}
            />
            <span className={styles.score}>{block.score.toFixed(1)}</span>
            <span className={styles.hour}>{hourLabel(from)}</span>
            <span className={block.kp >= STORM_KP ? `${styles.kp} ${styles.storm}` : styles.kp}>
              Kp {block.kp.toFixed(0)}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
