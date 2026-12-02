import type { Tour } from '@/lib/types';

/**
 * Affiliate tracking parameters. These are public link identifiers
 * (visible in every outbound URL), not secrets. One place to update.
 */
const GYG_PARAMS = {
  partner_id: 'FFVETYQ',
  utm_medium: 'online_publisher',
  cmp: 'auroravisible',
};

const VIATOR_PARAMS = {
  pid: 'P00324986',
  mcid: '42383',
  medium: 'link',
};

const PARAMS_BY_PROVIDER: Partial<Record<Tour['provider'], Record<string, string>>> = {
  getyourguide: GYG_PARAMS,
  viator: VIATOR_PARAMS,
  // klook: no affiliate program yet — links pass through unchanged
};

/** Append the provider's tracking params, preserving any existing query. */
export function withAffiliate(url: string, provider: Tour['provider']): string {
  const params = PARAMS_BY_PROVIDER[provider];
  if (!params) return url;
  const u = new URL(url);
  for (const [key, value] of Object.entries(params)) {
    u.searchParams.set(key, value);
  }
  return u.toString();
}
