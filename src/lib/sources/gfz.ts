import type { KpEntry } from '@/lib/types';

interface RawGfzKp {
  Kp: unknown[];
  datetime: unknown[];
}

function isRawGfzKp(payload: unknown): payload is RawGfzKp {
  if (typeof payload !== 'object' || payload === null) return false;
  const p = payload as Record<string, unknown>;
  return Array.isArray(p.Kp) && Array.isArray(p.datetime) && p.Kp.length === p.datetime.length;
}

const isKp = (v: unknown): v is number => typeof v === 'number' && v >= 0 && v <= 9;
const isTime = (v: unknown): v is string => typeof v === 'string' && !Number.isNaN(Date.parse(v));

/**
 * Parse the GFZ Potsdam Kp JSON API (kp.gfz.de/app/json). Measured
 * values only, so every entry is 'observed'. Returns null on any malformed
 * payload, an empty list for a range with no data yet.
 */
export function parseGfzKpJson(payload: unknown): KpEntry[] | null {
  if (!isRawGfzKp(payload)) return null;
  if (!payload.Kp.every(isKp) || !payload.datetime.every(isTime)) return null;
  return payload.datetime.map((time, i) => ({
    timeUtc: new Date(time as string).toISOString(),
    kp: payload.Kp[i] as number,
    kind: 'observed' as const,
  }));
}
