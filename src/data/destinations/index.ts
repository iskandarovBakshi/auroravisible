import type { Destination } from '@/lib/types';
import { tromso } from './tromso';
import { lofoten } from './lofoten';
import { abisko } from './abisko';
import { rovaniemi } from './rovaniemi';
import { reykjavik } from './reykjavik';
import { fairbanks } from './fairbanks';
import { yellowknife } from './yellowknife';
import { saariselka } from './saariselka';
import { levi } from './levi';
import { whitehorse } from './whitehorse';

/**
 * Ordered by tourist popularity: this is the order every list and board
 * shows. Compare-page URLs use their own frozen order (see `lib/compare.ts`),
 * so this list can be reordered freely.
 */
export const DESTINATIONS: Destination[] = [
  tromso,
  rovaniemi,
  reykjavik,
  abisko,
  yellowknife,
  fairbanks,
  lofoten,
  levi,
  saariselka,
  whitehorse,
];

export function getDestination(slug: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}
