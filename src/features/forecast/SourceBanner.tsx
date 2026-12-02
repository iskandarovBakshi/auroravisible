import type { SourceHealth } from '@/lib/forecast';
import { getMessages, type Locale } from '@/i18n';
import styles from './SourceBanner.module.css';

/** Shown only when a feed is down — says what is missing and what still works. */
export function SourceBanner({ sources, locale }: { sources: SourceHealth; locale: Locale }) {
  if (sources.kp && sources.cloud) return null;
  const m = getMessages(locale);
  const message = !sources.kp ? m.banner.kpDown : m.banner.cloudDown;
  return (
    <p className={styles.banner} role="status">
      {message}
    </p>
  );
}
