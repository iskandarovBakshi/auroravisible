import type { Destination } from '@/lib/types';

export const lofoten: Destination = {
  slug: 'lofoten',
  name: 'Lofoten Islands',
  country: 'Norway',
  flag: '🇳🇴',
  coords: { lat: 68.234, lon: 14.568 },
  timezone: 'Europe/Oslo',
  magLat: 65.1,
  kpThreshold: 2,
  tagline: 'Aurora over fishing villages and granite peaks',
  intro:
    'The Lofoten archipelago (centered on Svolvær) offers the most photogenic aurora foregrounds in Europe: red rorbu cabins, fjords and jagged peaks. The Gulf Stream keeps winters mild but also brings Atlantic cloud, so timing matters.',
  viewspots: [
    {
      name: 'Hauklandstranda beach',
      coords: { lat: 68.1961, lon: 13.5344 },
      description: 'White-sand Arctic beach with zero light pollution, a photographer pilgrimage site.',
      travelTime: '50 min drive from Svolvær',
    },
    {
      name: 'Henningsvær',
      coords: { lat: 68.1561, lon: 14.2042 },
      description: 'Iconic fishing village on its own islets; walk past the stadium for dark sky.',
      travelTime: '25 min drive from Svolvær',
    },
    {
      name: 'Gimsøya',
      coords: { lat: 68.3167, lon: 14.1333 },
      description: 'Flat open island with 360° horizons, favoured for aurora panoramas.',
      travelTime: '30 min drive from Svolvær',
    },
  ],
  webcams: [
    { name: 'Svolvær harbour webcam', url: 'https://www.yr.no/en/other-conditions/1-2375326/Norway/Nordland/V%C3%A5gan/Svolv%C3%A6r' },
  ],
  tours: [],
  faq: [
    {
      q: 'Is Lofoten cloudier than Tromsø?',
      a: 'Both are coastal and cloud-prone, but Lofoten’s geography lets you drive between microclimates quickly; a 30-minute reposition often finds a gap.',
    },
    {
      q: 'Why visit Lofoten for aurora specifically?',
      a: 'Foregrounds. Nowhere else combines beaches, alpine peaks and fishing villages under the oval. If photography is the goal, Lofoten is the pick.',
    },
  ],
};
