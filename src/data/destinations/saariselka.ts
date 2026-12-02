import type { Destination } from '@/lib/types';

export const saariselka: Destination = {
  slug: 'saariselka',
  name: 'Saariselkä',
  country: 'Finland',
  flag: '🇫🇮',
  coords: { lat: 68.4167, lon: 27.4167 },
  timezone: 'Europe/Helsinki',
  magLat: 64.4,
  kpThreshold: 2,
  tagline: 'Fell-top resort near Ivalo, deep in dark Finnish Lapland',
  intro:
    'Saariselkä is a small resort on the edge of Urho Kekkonen National Park, 25 minutes from Ivalo airport. It is about as far north as Abisko, inland and dark, so the aurora shows up on most clear nights. Glass-roofed cabins mean you can watch without leaving bed.',
  viewspots: [
    {
      name: 'Kaunispää fell',
      coords: { lat: 68.4294, lon: 27.4211 },
      description: 'Treeless summit at 438 m with a 360° horizon, reachable by road.',
      travelTime: '5 min drive from the village',
    },
    {
      name: 'Lake Inari shore (Ivalo)',
      coords: { lat: 68.7158, lon: 27.5583 },
      description: 'Frozen lake with an open northern horizon, away from village lights.',
      travelTime: '35 min drive',
    },
    {
      name: 'Urho Kekkonen National Park trails',
      coords: { lat: 68.4, lon: 27.45 },
      description: 'Snowshoe or ski a few hundred metres into the forest for total darkness.',
      travelTime: 'From the village edge',
    },
  ],
  webcams: [],
  tours: [],
  faq: [
    {
      q: 'Saariselkä or Ivalo: where should I stay?',
      a: 'Ivalo is the airport town; Saariselkä, 25 minutes south, has the hotels, glass igloos and fells. For aurora, stay in Saariselkä or a cabin outside either.',
    },
    {
      q: 'Is Saariselkä better than Rovaniemi for the aurora?',
      a: 'Yes, on two counts: it is about 200 km further north, so it needs a lower Kp, and it is far darker than a city of 65,000.',
    },
    {
      q: 'When is the season?',
      a: 'Late August to mid-April. Midwinter has the longest nights, but late winter (February-March) usually has more clear weather.',
    },
  ],
};
