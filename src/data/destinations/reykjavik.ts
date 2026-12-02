import type { Destination } from '@/lib/types';

export const reykjavik: Destination = {
  slug: 'reykjavik',
  name: 'Reykjavík',
  country: 'Iceland',
  flag: '🇮🇸',
  coords: { lat: 64.1466, lon: -21.9426 },
  timezone: 'Atlantic/Reykjavik',
  magLat: 64.9,
  kpThreshold: 2,
  tagline: 'Aurora over the land of fire and ice',
  intro:
    'Reykjavík sits just south of the auroral oval, so displays need a touch more geomagnetic activity than in Arctic Norway. In exchange, Iceland rewards you with volcanic foregrounds and easy self-drive escapes from city light.',
  viewspots: [
    {
      name: 'Grótta lighthouse',
      coords: { lat: 64.1649, lon: -22.0223 },
      description: 'The classic in-city spot at the tip of the Seltjarnarnes peninsula, dark toward the sea.',
      travelTime: '10 min drive from downtown',
    },
    {
      name: 'Þingvellir National Park',
      coords: { lat: 64.2559, lon: -21.1295 },
      description: 'UNESCO rift valley with near-zero light pollution and dramatic foregrounds.',
      travelTime: '45 min drive',
    },
    {
      name: 'Kleifarvatn lake',
      coords: { lat: 63.9219, lon: -21.9736 },
      description: 'Black-sand shores on the Reykjanes peninsula, often clearer than the city.',
      travelTime: '40 min drive',
    },
  ],
  webcams: [
    { name: 'Live from Iceland — Reykjavík and volcano cams', url: 'https://www.livefromiceland.is/' },
  ],
  tours: [],
  faq: [
    {
      q: 'Can I see the northern lights from Reykjavík itself?',
      a: 'Yes, on active nights (Kp 3+): head to Grótta or a dark park. For moderate activity you will want to drive 30-45 minutes out of the city glow.',
    },
    {
      q: 'What months work best in Iceland?',
      a: 'Late August to mid-April. September and March statistically combine dark skies with milder weather and the equinox activity peak.',
    },
    {
      q: 'Why do forecasts here change so fast?',
      a: 'Iceland sits in the North Atlantic storm track, so cloud systems move through quickly. That is also why a flexible self-drive hunt often beats a fixed-location wait.',
    },
  ],
};
