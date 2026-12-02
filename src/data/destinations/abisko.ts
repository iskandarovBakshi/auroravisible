import type { Destination } from '@/lib/types';

export const abisko: Destination = {
  slug: 'abisko',
  name: 'Abisko',
  country: 'Sweden',
  flag: '🇸🇪',
  coords: { lat: 68.3495, lon: 18.8312 },
  timezone: 'Europe/Stockholm',
  magLat: 65.2,
  kpThreshold: 1.5,
  tagline: 'Statistically the clearest sky in the auroral zone',
  intro:
    'Abisko lies in the rain shadow of the Scandinavian mountains, in a microclimate famous for its "blue hole" of clear sky. Combined with a position under the auroral oval, it has one of the highest aurora success rates anywhere on Earth.',
  viewspots: [
    {
      name: 'Aurora Sky Station, Mount Nuolja',
      coords: { lat: 68.3417, lon: 18.7917 },
      description: 'Chairlift-served viewpoint at 900 m, above most remaining cloud and light.',
      travelTime: 'Chairlift from Abisko Turiststation',
    },
    {
      name: 'Torneträsk lakeshore',
      coords: { lat: 68.3584, lon: 18.8299 },
      description: 'Huge open horizon over Sweden’s sixth-largest lake, right by the village.',
      travelTime: '10 min walk',
    },
    {
      name: 'Abisko canyon',
      coords: { lat: 68.3561, lon: 18.7805 },
      description: 'Dramatic river canyon foregrounds two minutes from the national park entrance.',
      travelTime: '5 min walk from the Turiststation',
    },
  ],
  webcams: [
    { name: 'Abisko all-sky camera (Lights over Lapland)', url: 'https://lightsoverlapland.com/aurora-webcam/' },
  ],
  tours: [],
  faq: [
    {
      q: 'Why is Abisko considered the best place in Europe for aurora?',
      a: 'Its mountain rain shadow keeps skies clear when the whole Norwegian coast is overcast, and it sits under the auroral oval, so even quiet nights (Kp 1-2) deliver.',
    },
    {
      q: 'How do I get there?',
      a: 'Train or drive 1.5 h west from Kiruna; the night train from Stockholm also stops at Abisko Turiststation.',
    },
    {
      q: 'Do I need the Sky Station ticket to see anything?',
      a: 'No. The lakeshore and canyon are excellent and free. The Sky Station buys altitude above low cloud and a heated café.',
    },
  ],
};
