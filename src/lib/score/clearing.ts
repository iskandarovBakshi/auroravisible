import type { CloudHour } from '@/lib/types';
import type { TimeWindow } from './window';
import { effectiveCloud } from './factors';

/** Effective cloud percent at or above which "now" counts as cloudy. */
export const CLOUDY_PCT = 70;
/** Effective cloud percent at or below which an hour counts as clear. */
export const CLEAR_PCT = 30;

const effective = (h: CloudHour): number => effectiveCloud(h.low, h.mid, h.high);

/**
 * When a cloudy sky is expected to open up: the first mostly clear hour
 * after now that falls inside the night window. Null when it is not cloudy
 * now, or when nothing clears before the night ends.
 */
export function clearingTime(
  cloudHours: CloudHour[],
  nowUtc: string,
  night: TimeWindow,
): string | null {
  const nowMs = new Date(nowUtc).getTime();
  const startMs = new Date(night.startUtc).getTime();
  const endMs = new Date(night.endUtc).getTime();
  const current = cloudHours.reduce<CloudHour | null>(
    (best, h) => (new Date(h.timeUtc).getTime() <= nowMs ? h : best),
    null,
  );
  if (!current || effective(current) < CLOUDY_PCT) return null;
  const clear = cloudHours.find((h) => {
    const ms = new Date(h.timeUtc).getTime();
    return ms > nowMs && ms >= startMs && ms < endMs && effective(h) <= CLEAR_PCT;
  });
  return clear?.timeUtc ?? null;
}
