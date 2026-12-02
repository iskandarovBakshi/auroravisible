import type { KpEntry } from '@/lib/types';

const KINDS = new Set(['observed', 'estimated', 'predicted']);

interface RawKpRow {
  time_tag: string;
  kp: number;
  observed: string;
}

function isRawKpRow(row: unknown): row is RawKpRow {
  if (typeof row !== 'object' || row === null) return false;
  const r = row as Record<string, unknown>;
  return (
    typeof r.time_tag === 'string' &&
    !Number.isNaN(Date.parse(`${r.time_tag}Z`)) &&
    typeof r.kp === 'number' &&
    r.kp >= 0 &&
    r.kp <= 9 &&
    typeof r.observed === 'string' &&
    KINDS.has(r.observed)
  );
}

/**
 * Parse the SWPC planetary K-index forecast product.
 * Timestamps in the feed are UTC without a suffix; normalize to ISO Z.
 * Returns null on any malformed payload — never a partial guess.
 */
export function parseKpForecast(payload: unknown): KpEntry[] | null {
  if (!Array.isArray(payload) || payload.length === 0) return null;
  if (!payload.every(isRawKpRow)) return null;
  return payload.map((row) => ({
    timeUtc: new Date(`${row.time_tag}Z`).toISOString(),
    kp: row.kp,
    kind: row.observed as KpEntry['kind'],
  }));
}
