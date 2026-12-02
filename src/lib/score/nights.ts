import type { BlockScore, CloudHour, Destination, KpEntry, NightScore } from '@/lib/types';
import { sunAltitudeDeg } from '@/lib/astro/darkness';
import { moonState } from '@/lib/astro/moon';
import {
  darknessFactor,
  effectiveCloud,
  geomagneticFactor,
  moonFactor,
  skyFactor,
} from './factors';
import { limitingFactorOf, scoreBlock } from './score';
import { nightOf } from '@/lib/time';

const BLOCK_HOURS = 3;
const HOUR_MS = 3600_000;

export interface NightInputs {
  destination: Pick<Destination, 'coords' | 'timezone' | 'kpThreshold'>;
  kpEntries: KpEntry[];
  cloudHours: CloudHour[];
}

/** Average effective cloud over a block, or null when no data covers it. */
function blockCloud(cloudByHour: Map<number, CloudHour>, startMs: number): number | null {
  const values: number[] = [];
  for (let i = 0; i < BLOCK_HOURS; i++) {
    const hour = cloudByHour.get(startMs + i * HOUR_MS);
    if (hour) values.push(effectiveCloud(hour.low, hour.mid, hour.high));
  }
  if (values.length === 0) return null;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function toBlock(
  entry: KpEntry,
  inputs: NightInputs,
  cloudByHour: Map<number, CloudHour>,
): BlockScore {
  const { coords, kpThreshold } = inputs.destination;
  const startMs = new Date(entry.timeUtc).getTime();
  const midpoint = new Date(startMs + (BLOCK_HOURS / 2) * HOUR_MS);

  const sunAlt = sunAltitudeDeg(midpoint, coords.lat, coords.lon);
  const moon = moonState(midpoint, coords.lat, coords.lon);
  const cloud = blockCloud(cloudByHour, startMs);

  const factors = {
    darkness: darknessFactor(sunAlt),
    geomagnetic: geomagneticFactor(entry.kp, kpThreshold),
    // No cloud data (beyond the 7-day weather horizon): stay neutral.
    sky: cloud === null ? 1 : skyFactor(cloud),
    moon: moonFactor(moon.illumination, moon.aboveHorizon),
  };

  return {
    startUtc: new Date(startMs).toISOString(),
    endUtc: new Date(startMs + BLOCK_HOURS * HOUR_MS).toISOString(),
    score: scoreBlock(factors),
    factors,
    kp: entry.kp,
    kpKind: entry.kind,
    lowConfidence: entry.lowConfidence ?? false,
  };
}

/**
 * Fold 3-hour Kp blocks and hourly cloud into per-night scores.
 * A night is keyed by the local date its evening falls on.
 */
export function computeNights(inputs: NightInputs): NightScore[] {
  const { timezone } = inputs.destination;
  const cloudByHour = new Map(
    inputs.cloudHours.map((h) => [new Date(h.timeUtc).getTime(), h]),
  );

  const byNight = new Map<string, BlockScore[]>();
  for (const entry of inputs.kpEntries) {
    const midpoint = new Date(new Date(entry.timeUtc).getTime() + (BLOCK_HOURS / 2) * HOUR_MS);
    const night = nightOf(midpoint, timezone);
    if (!night) continue;
    const blocks = byNight.get(night) ?? [];
    byNight.set(night, [...blocks, toBlock(entry, inputs, cloudByHour)]);
  }

  return [...byNight.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([dateLocal, blocks]) => {
      const bestBlock = blocks.reduce((best, b) => (b.score > best.score ? b : best));
      return {
        dateLocal,
        score: bestBlock.score,
        bestBlock,
        limitingFactor: limitingFactorOf(bestBlock.factors),
        blocks,
        highConfidence: blocks.every((b) => !b.lowConfidence),
      };
    });
}
