import type { CloudHour, NightScore } from '@/lib/types';
import { nightSpan, type TimeWindow } from '@/lib/score/window';
import { effectiveCloud } from '@/lib/score/factors';

export interface SpotCloud {
  name: string;
  /** Effective cloud % per frame hour; empty when the spot has no data */
  values: number[];
  meanPct: number | null;
  clearestHourUtc: string | null;
}

export interface SkyFrames {
  /** Hour starts inside tonight's dark span, UTC ISO */
  hours: string[];
  /** Per hour: effective cloud % for every grid point, grid order */
  grid: number[][];
  spots: SpotCloud[];
}

interface FrameInputs {
  /** Cloud hours per grid point, grid order */
  grid: (CloudHour[] | null)[];
  spots: { name: string; hours: CloudHour[] | null }[];
  span: TimeWindow;
}

const blockage = (h: CloudHour) => Math.round(effectiveCloud(h.low, h.mid, h.high));

function spotSummary(name: string, byHour: Map<string, CloudHour> | null, hours: string[]): SpotCloud {
  const values = byHour ? hours.map((t) => byHour.get(t)).filter((h) => h !== undefined).map(blockage) : [];
  if (!byHour || values.length !== hours.length) {
    return { name, values: [], meanPct: null, clearestHourUtc: null };
  }
  const clearest = values.indexOf(Math.min(...values));
  return {
    name,
    values,
    meanPct: Math.round(values.reduce((a, b) => a + b, 0) / values.length),
    clearestHourUtc: hours[clearest],
  };
}

/**
 * Tonight's cloud field, hour by hour, for the sky map. Uses the same
 * effective-cloud number as the score so the map and the verdict agree.
 * Null when any grid point is missing (the field would have a hole) or
 * the forecast does not reach tonight's dark hours.
 */
export function tonightCloudFrames({ grid, spots, span }: FrameInputs): SkyFrames | null {
  if (grid.length === 0 || grid.some((g) => g === null)) return null;
  const startMs = Date.parse(span.startUtc);
  const endMs = Date.parse(span.endUtc);
  const index = (hours: CloudHour[]) => new Map(hours.map((h) => [new Date(h.timeUtc).toISOString(), h]));
  const points = (grid as CloudHour[][]).map(index);

  const hours = (grid[0] as CloudHour[])
    .map((h) => new Date(h.timeUtc).toISOString())
    .filter((t) => {
      const ms = Date.parse(t);
      return ms >= startMs && ms < endMs && points.every((p) => p.has(t));
    });
  if (hours.length === 0) return null;

  return {
    hours,
    grid: hours.map((t) => points.map((p) => blockage(p.get(t)!))),
    spots: spots.map((s) => spotSummary(s.name, s.hours ? index(s.hours) : null, hours)),
  };
}

/**
 * Tonight's mean effective cloud % over the dark hours, for one marker.
 * Null when there is no dark night or the forecast does not cover it.
 */
export function tonightCloudPct(cloudHours: CloudHour[], tonight: NightScore | null): number | null {
  const span = tonight ? nightSpan(tonight) : null;
  if (!span) return null;
  const startMs = Date.parse(span.startUtc);
  const endMs = Date.parse(span.endUtc);
  const dark = cloudHours.filter((h) => {
    const ms = Date.parse(h.timeUtc);
    return ms >= startMs && ms < endMs;
  });
  if (dark.length === 0) return null;
  return Math.round(dark.reduce((sum, h) => sum + blockage(h), 0) / dark.length);
}
