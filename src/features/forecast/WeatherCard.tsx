import type { CloudHour } from '@/lib/types';
import type { TimeWindow } from '@/lib/score/window';
import type { WeatherHour } from '@/lib/sources/openMeteo';
import { getMessages, type Locale } from '@/i18n';
import { clearingTime } from '@/lib/score/clearing';
import { hourLabel, localHour } from '@/lib/time';
import styles from './WeatherCard.module.css';

interface WeatherCardProps {
  weatherHours: WeatherHour[];
  nowUtc: string;
  locale: Locale;
  cloudHours: CloudHour[];
  timezone: string;
  /** Tonight's dark span; clearing is only reported inside it */
  night: TimeWindow | null;
  /** US destinations add Fahrenheit and mph next to the metric values. */
  imperial?: boolean;
}

const fahrenheit = (c: number) => Math.round((c * 9) / 5 + 32);
const mph = (kmh: number) => Math.round(kmh / 1.609);

/** Current conditions, from the hour nearest to now, plus when clouds should clear. */
export function WeatherCard({
  weatherHours,
  nowUtc,
  locale,
  cloudHours,
  timezone,
  night,
  imperial = false,
}: WeatherCardProps) {
  const m = getMessages(locale);
  const nowMs = new Date(nowUtc).getTime();
  const current = weatherHours.reduce<WeatherHour | null>((best, h) => {
    if (new Date(h.timeUtc).getTime() > nowMs) return best;
    return h;
  }, weatherHours[0] ?? null);
  if (!current) return null;
  const clearsAt = night ? clearingTime(cloudHours, nowUtc, night) : null;

  return (
    <div className={styles.card}>
      <div className={styles.item}>
        <span className={styles.value}>
          {Math.round(current.tempC)}°C
          {imperial && <span className={styles.alt}> / {fahrenheit(current.tempC)}°F</span>}
        </span>
        <span className={styles.label}>{m.weather.temp}</span>
      </div>
      <div className={styles.item}>
        <span className={styles.value}>
          {Math.round(current.windKmh)} km/h
          {imperial && <span className={styles.alt}> / {mph(current.windKmh)} mph</span>}
        </span>
        <span className={styles.label}>{m.weather.wind}</span>
      </div>
      <div className={styles.item}>
        <span className={styles.value}>{Math.round(current.cloudTotal)}%</span>
        <span className={styles.label}>{m.weather.cloudNow}</span>
      </div>
      {clearsAt && (
        <p className={styles.note}>{m.weather.clearingAt(hourLabel(localHour(clearsAt, timezone)))}</p>
      )}
    </div>
  );
}
