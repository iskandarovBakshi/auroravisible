/** How often a visible data page pulls a fresh server render. */
export const REFRESH_INTERVAL_MS = 5 * 60_000;
/** Coming back to the tab refreshes only if the page is at least this stale. */
export const RETURN_MIN_GAP_MS = 2 * 60_000;

export interface RefreshCheck {
  nowMs: number;
  lastMs: number;
  visible: boolean;
  online: boolean;
  /** 'interval' = periodic tick; 'return' = tab became visible / came back online */
  reason: 'interval' | 'return';
}

/**
 * Whether to re-fetch the page's server data now. Hidden tabs and offline
 * browsers never refresh; the data behind the page only changes every
 * 30 minutes (ISR), so polling faster than this buys nothing.
 */
export function shouldRefresh({ nowMs, lastMs, visible, online, reason }: RefreshCheck): boolean {
  if (!visible || !online) return false;
  const gap = reason === 'interval' ? REFRESH_INTERVAL_MS : RETURN_MIN_GAP_MS;
  return nowMs - lastMs >= gap;
}
