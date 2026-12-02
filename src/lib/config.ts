/** Site-wide feature switches. */

/**
 * Tour sections (future affiliate placements) are hidden until affiliate
 * accounts exist. Data stays in the destination files and the link
 * checker keeps watching the URLs — flip to true to show the sections.
 */
export const SHOW_TOURS = false;

/**
 * True only when tours are enabled AND at least one destination actually
 * lists one — keeps empty sections and the footer disclosure away while
 * the curated link set is being picked.
 */
import { DESTINATIONS } from '@/data/destinations';

export const TOURS_VISIBLE = SHOW_TOURS && DESTINATIONS.some((d) => d.tours.length > 0);
