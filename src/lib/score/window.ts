import type { NightScore } from '@/lib/types';

/** Blocks within this many points of the peak count as part of the window. */
export const WINDOW_TOLERANCE = 1;
/** Below this peak score there is no window worth naming. */
export const MIN_WINDOW_SCORE = 2;
/** A window covering this share of the night says nothing; name the peak instead. */
export const MAX_WINDOW_SHARE = 0.75;
/** Nights shorter than this keep their window: there is no useful narrowing. */
const MIN_BLOCKS_TO_NARROW = 3;

export interface TimeWindow {
  startUtc: string;
  endUtc: string;
}

/**
 * Tonight's best viewing window: the best block, widened over adjacent
 * blocks that score nearly as well. When that would span most of the night
 * ("19:00–04:00"), only the peak block is named.
 */
export function bestWindow(night: NightScore): TimeWindow | null {
  const { bestBlock, blocks } = night;
  if (!bestBlock || bestBlock.score < MIN_WINDOW_SCORE) return null;
  const peak = blocks.findIndex((b) => b.startUtc === bestBlock.startUtc);
  if (peak === -1) return null;
  const floor = bestBlock.score - WINDOW_TOLERANCE;
  let first = peak;
  while (first > 0 && blocks[first - 1].score >= floor) first -= 1;
  let last = peak;
  while (last < blocks.length - 1 && blocks[last + 1].score >= floor) last += 1;
  const share = (last - first + 1) / blocks.length;
  if (blocks.length >= MIN_BLOCKS_TO_NARROW && share >= MAX_WINDOW_SHARE) {
    return { startUtc: bestBlock.startUtc, endUtc: bestBlock.endUtc };
  }
  return { startUtc: blocks[first].startUtc, endUtc: blocks[last].endUtc };
}

/** The whole dark span of a night, first block start to last block end. */
export function nightSpan(night: NightScore): TimeWindow | null {
  const first = night.blocks[0];
  const last = night.blocks[night.blocks.length - 1];
  return first && last ? { startUtc: first.startUtc, endUtc: last.endUtc } : null;
}
