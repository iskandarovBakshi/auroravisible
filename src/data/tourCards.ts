import type { Tour } from '@/lib/types';

export type CardAccent = 'green' | 'blue' | 'violet' | 'magenta';

export interface TourCard {
  title: string;
  subtitle: string;
  url: string;
  provider: Tour['provider'];
  /** A single emoji used as the card icon */
  icon: string;
  accent: CardAccent;
}

/**
 * The sitewide tour-card row. Hand-curated —
 * affiliate tracking is added at render by withAffiliate(). Empty array
 * hides the row everywhere.
 *
 * Example entry:
 * {
 *   title: 'Aurora chases in Tromsø',
 *   subtitle: 'Minibus hunts that drive to clear sky',
 *   url: 'https://www.getyourguide.com/...',
 *   provider: 'getyourguide',
 *   icon: '🚐',
 *   accent: 'green',
 * },
 */
export const TOUR_CARDS: TourCard[] = [
  {
    title: 'Aurora Cruise',
    subtitle: 'Whales and lights, Tromsø',
    url: 'https://www.getyourguide.com/en-gb/tromso-l32375/tromso-24-hr-northern-lights-whale-watching-cruise-t523371/',
    provider: 'getyourguide',
    icon: '\u{1F433}',
    accent: 'green',
  },
  {
    title: 'Aurora Yacht',
    subtitle: 'Sail out from Reykjavík',
    url: 'https://www.getyourguide.com/en-gb/reykjavik-l30/reykjavik-northern-lights-yacht-tour-t174270/',
    provider: 'getyourguide',
    icon: '\u26F5',
    accent: 'blue',
  },
  {
    title: 'Aurora BBQ',
    subtitle: 'Campfire hunt, Rovaniemi',
    url: 'https://www.getyourguide.com/en-gb/rovaniemi-l2653/northern-lights-tour-with-bbq-and-drinks-t1073735/',
    provider: 'getyourguide',
    icon: '\u{1F525}',
    accent: 'violet',
  },
  {
    title: 'Husky Aurora',
    subtitle: 'Huskies and lights, Tromsø',
    url: 'https://www.getyourguide.com/en-gb/tromso-l32375/tromso-northern-lights-husky-visit-t77380/',
    provider: 'getyourguide',
    icon: '\u{1F415}',
    accent: 'magenta',
  },
];
