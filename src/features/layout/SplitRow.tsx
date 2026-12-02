import type { ReactNode } from 'react';
import styles from './SplitRow.module.css';

interface SplitRowProps {
  children: ReactNode;
}

/** Two sections side by side on wide screens, stacked below 1024px. */
export function SplitRow({ children }: SplitRowProps) {
  return <div className={styles.row}>{children}</div>;
}

/** One-line grey subtitle under a SplitRow column heading. */
export function SplitSubtitle({ children }: { children: ReactNode }) {
  return <p className={styles.subtitle}>{children}</p>;
}
