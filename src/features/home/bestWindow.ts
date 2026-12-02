import type { NightScore } from '@/lib/types';
import type { Messages } from '@/i18n/types';
import { localDateKey, localHour } from '@/lib/time';

/** From "Head out" up, the board names when to go instead of what's wrong. */
const WINDOW_SCORE = 6;
const BLOCK_HOURS = 3;

const two = (n: number) => String(n).padStart(2, '0');

function dateLabel(dateKey: string, localeTag: string): string {
  return new Date(`${dateKey}T12:00:00Z`).toLocaleDateString(localeTag, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
}

/**
 * "Best around 21:00–24:00 tonight" for nights worth heading out for — with the
 * explicit date when the window falls after midnight, so "tonight" is
 * never ambiguous (Reddit feedback).
 */
export function bestWindowCopy(
  night: NightScore,
  timezone: string,
  m: Messages,
  localeTag = 'en-GB',
): string | null {
  if (night.score < WINDOW_SCORE || !night.bestBlock) return null;
  const start = night.bestBlock.startUtc;
  const from = localHour(start, timezone);
  const to = (from + BLOCK_HOURS) % 24;
  const window = `${two(from)}:00–${two(to === 0 ? 24 : to)}:00`;
  const blockDate = localDateKey(start, timezone);
  if (blockDate === night.dateLocal) return m.board.bestWindowTonight(window);
  return m.board.bestWindowOvernight(window, dateLabel(blockDate, localeTag));
}
