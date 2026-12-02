import type { Destination } from '@/lib/types';

export const whitehorse: Destination = {
  slug: 'whitehorse',
  name: 'Whitehorse',
  country: 'Canada',
  flag: '🇨🇦',
  coords: { lat: 60.7212, lon: -135.0568 },
  timezone: 'America/Whitehorse',
  magLat: 63.3,
  kpThreshold: 2.5,
  tagline: 'Yukon wilderness aurora, one flight from Vancouver',
  intro:
    'Whitehorse is the capital of Canada’s Yukon, a small city surrounded by mountains, lakes and almost empty wilderness. It sits just south of the auroral oval, so moderate activity puts the lights high in the northern sky. The dry interior climate keeps winter skies fairly clear.',
  viewspots: [
    {
      name: 'Fish Lake Road',
      coords: { lat: 60.7, lon: -135.2 },
      description: 'Climbs out of town to a frozen lake ringed by mountains, the local favourite.',
      travelTime: '25 min drive',
    },
    {
      name: 'Long Lake',
      coords: { lat: 60.7667, lon: -135.05 },
      description: 'Dark, accessible lake on the edge of town with a northern view.',
      travelTime: '10 min drive',
    },
    {
      name: 'Takhini Hot Springs',
      coords: { lat: 60.8775, lon: -135.3583 },
      description: 'Watch from the hot pools on clear nights, well away from the city lights.',
      travelTime: '30 min drive',
    },
  ],
  webcams: [],
  tours: [],
  faq: [
    {
      q: 'Whitehorse or Yellowknife?',
      a: 'Yellowknife sits right under the oval and is flatter and clearer, so its raw odds are higher. Whitehorse has better scenery (mountains, hot springs) and needs a slightly higher Kp, around 2-3.',
    },
    {
      q: 'How cold is it?',
      a: 'January nights are often -20 °C to -30 °C. Late August to September and March are milder and still dark enough.',
    },
    {
      q: 'Do I need a car?',
      a: 'It helps a lot. The best spots are 10-30 minutes out of town; otherwise book a guided aurora tour with heated cabins.',
    },
  ],
};
