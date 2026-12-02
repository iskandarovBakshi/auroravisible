import type { Destination } from '@/lib/types';

export const levi: Destination = {
  slug: 'levi',
  name: 'Levi',
  country: 'Finland',
  flag: '🇫🇮',
  coords: { lat: 67.8048, lon: 24.8088 },
  timezone: 'Europe/Helsinki',
  magLat: 64.2,
  kpThreshold: 2,
  tagline: 'Finland’s biggest ski resort, with aurora above the slopes',
  intro:
    'Levi is a ski resort 15 minutes from Kittilä airport, as far north as Kiruna. It pairs a full resort (skiing, huskies, restaurants) with dark fells and open bogs a short drive away, so most clear nights from late August to April bring some aurora.',
  viewspots: [
    {
      name: 'Levi fell summit',
      coords: { lat: 67.8, lon: 24.8167 },
      description: 'The 531 m summit rises above the resort lights with views in every direction.',
      travelTime: '10 min drive or gondola',
    },
    {
      name: 'Immeljärvi lake',
      coords: { lat: 67.7783, lon: 24.8344 },
      description: 'Small frozen lake just south of the resort, dark and open to the north.',
      travelTime: '5 min drive',
    },
    {
      name: 'Aakenus fell road',
      coords: { lat: 67.6, lon: 24.9 },
      description: 'Quiet road through forest and bog with pull-outs well away from any lights.',
      travelTime: '25 min drive',
    },
  ],
  webcams: [],
  tours: [],
  faq: [
    {
      q: 'Can I see the northern lights from Levi village?',
      a: 'On stronger nights yes, but the slope lighting washes out faint displays. Walk or drive 5-10 minutes out of the centre for much better contrast.',
    },
    {
      q: 'Levi or Rovaniemi?',
      a: 'Levi is about 150 km further north and much darker, so its odds are better. Rovaniemi wins on Santa-themed attractions and train access.',
    },
    {
      q: 'What Kp do I need in Levi?',
      a: 'Around Kp 2 puts the aurora overhead or high in the northern sky; Kp 3 and up can fill the whole sky.',
    },
  ],
};
