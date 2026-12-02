import styles from './ScoreBadge.module.css';
import { scoreColor } from './tone';

interface ScoreBadgeProps {
  /** `null` when there is no forecast: shows a dash, never a fake zero. */
  score: number | null;
  compact?: boolean;
}

export function ScoreBadge({ score, compact = false }: ScoreBadgeProps) {
  return (
    <span
      className={compact ? `${styles.badge} ${styles.compact}` : styles.badge}
      style={{ '--tone': score === null ? 'var(--ice-faint)' : scoreColor(score) } as React.CSSProperties}
    >
      <span className={styles.value}>{score === null ? '—' : score.toFixed(1)}</span>
      <span className={styles.scale}>/10</span>
    </span>
  );
}
