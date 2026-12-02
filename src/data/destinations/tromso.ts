import type { Destination } from '@/lib/types';

export const tromso: Destination = {
  slug: 'tromso',
  name: 'Tromsø',
  country: 'Norway',
  flag: '🇳🇴',
  coords: { lat: 69.6492, lon: 18.9553 },
  timezone: 'Europe/Oslo',
  magLat: 66.7,
  kpThreshold: 1,
  tagline: 'The aurora capital of the Arctic',
  intro:
    'Tromsø sits directly under the auroral oval, 350 km north of the Arctic Circle. Even on geomagnetically quiet nights the lights often appear overhead. The real question here is almost always the clouds.',
  viewspots: [
    {
      name: 'Telegrafbukta',
      coords: { lat: 69.6256, lon: 18.9147 },
      description: 'South-facing beach park on Tromsøya with low light pollution, 10 minutes from the centre.',
      travelTime: '10 min by bus or car from the centre',
    },
    {
      name: 'Fjellheisen (Cable Car) upper station',
      coords: { lat: 69.6323, lon: 18.9915 },
      description: 'A 421 m viewpoint above the city lights with a panorama over the fjords.',
      travelTime: '15 min: bus 26 + cable car',
    },
    {
      name: 'Kvaløya (Whale Island)',
      coords: { lat: 69.65, lon: 18.3 },
      description: 'Dark-sky fjord landscapes away from the city glow; favourite of local photographers.',
      travelTime: '30-45 min drive',
    },
    {
      name: 'Sommarøy',
      coords: { lat: 69.6333, lon: 18.0167 },
      description: 'White-sand beaches and open sea horizon, one of the darkest easy-to-reach spots.',
      travelTime: '1 h drive',
    },
  ],
  webcams: [
    {
      name: 'Lyngen North live aurora camera (Lyngen fjord, 1 h from Tromsø)',
      url: 'https://www.youtube.com/watch?v=yXJtBJDEzJo',
      youtubeId: 'yXJtBJDEzJo',
    },
    { name: 'Tromsø webcams and conditions (Yr)', url: 'https://www.yr.no/en/other-conditions/1-305409/Norway/Troms/Troms%C3%B8/Troms%C3%B8' },
    { name: 'Aurora sky camera — UiT', url: 'https://fox.phys.uit.no/ASC/ASC01.html' },
  ],
  tours: [],
  faq: [
    {
      q: 'Do I need a strong solar storm to see the aurora in Tromsø?',
      a: 'No. Tromsø lies under the auroral oval, so even Kp 1-2 nights regularly produce overhead displays. Clouds are the limiting factor far more often than solar activity.',
    },
    {
      q: 'When is the aurora season in Tromsø?',
      a: 'Roughly 10 September to 10 April. From mid-May to late July the midnight sun makes the sky too bright for any aurora at all.',
    },
    {
      q: 'Is it worth joining a chase tour instead of watching from the city?',
      a: 'On cloudy nights, yes: guides drive toward gaps in the cloud, often inland toward the Finnish border where skies are statistically clearer.',
    },
  ],
};
