import type { Destination } from '@/lib/types';

export const yellowknife: Destination = {
  slug: 'yellowknife',
  name: 'Yellowknife',
  country: 'Canada',
  flag: '🇨🇦',
  coords: { lat: 62.454, lon: -114.3718 },
  timezone: 'America/Edmonton',
  magLat: 68.9,
  kpThreshold: 0.5,
  tagline: 'The highest aurora odds in North America',
  intro:
    'Yellowknife’s geomagnetic latitude is the highest of any easily reached aurora city, with the oval overhead almost every night. Add the flat, dry subarctic interior of Canada’s Northwest Territories and you get legendary sighting rates.',
  viewspots: [
    {
      name: 'Aurora Village',
      coords: { lat: 62.5389, lon: -114.1861 },
      description: 'Purpose-built teepee camp northeast of town with heated viewing.',
      travelTime: '25 min drive',
    },
    {
      name: 'Prelude Lake Territorial Park',
      coords: { lat: 62.5578, lon: -113.9067 },
      description: 'Dark lakeside park on the Ingraham Trail, a self-drive favourite.',
      travelTime: '30 min drive',
    },
    {
      name: 'Pilots Monument',
      coords: { lat: 62.4622, lon: -114.3519 },
      description: 'Rock outcrop above Old Town for in-city viewing on strong nights.',
      travelTime: '5 min from downtown',
    },
  ],
  webcams: [
    { name: 'AuroraMAX all-sky camera (Canadian Space Agency)', url: 'https://www.asc-csa.gc.ca/eng/astronomy/auroramax/' },
  ],
  tours: [],
  faq: [
    {
      q: 'How often is the aurora visible in Yellowknife?',
      a: 'Local operators cite sightings on 90%+ of clear winter nights across a 3-night stay. The oval is essentially overhead, so even Kp 0-1 produces displays.',
    },
    {
      q: 'Why does Yellowknife beat places further north?',
      a: 'The auroral oval is a ring around the geomagnetic pole rather than the geographic one. Yellowknife sits almost directly beneath it, while much of the high Arctic is actually too far north.',
    },
    {
      q: 'Autumn or winter?',
      a: 'Two seasons: late August-September (milder, lakes unfrozen) and mid-November-early April (cold, driest skies). October is cloudier during freeze-up.',
    },
  ],
};
