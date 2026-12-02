import { getMessages, type Locale } from '@/i18n';
import styles from './KpNote.module.css';

/**
 * One visible line defining Kp next to any chart that prints Kp values,
 * so a first-time visitor never meets the number unexplained.
 */
export function KpNote({ locale }: { locale: Locale }) {
  // dir="auto": it can sit inside LTR-forced charts on RTL pages.
  return (
    <p className={styles.note} dir="auto">
      {getMessages(locale).glossary.kp}
    </p>
  );
}
