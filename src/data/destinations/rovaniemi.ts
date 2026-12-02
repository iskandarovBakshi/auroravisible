import type { Destination } from '@/lib/types';

export const rovaniemi: Destination = {
  slug: 'rovaniemi',
  name: 'Rovaniemi',
  country: 'Finland',
  flag: '🇫🇮',
  coords: { lat: 66.5039, lon: 25.7294 },
  timezone: 'Europe/Helsinki',
  magLat: 63.3,
  kpThreshold: 2.5,
  tagline: 'Santa’s hometown under the lights',
  intro:
    'Rovaniemi sits right on the Arctic Circle, a little south of the auroral oval’s usual band, so displays need moderate activity (Kp 2-3). In return, Lapland’s continental climate brings clearer, calmer winter nights than the Norwegian coast.',
  viewspots: [
    {
      name: 'Arktikum beach',
      coords: { lat: 66.5085, lon: 25.7233 },
      description: 'Riverside spot behind the Arktikum museum, looking north over the Ounasjoki.',
      travelTime: '10 min walk from the centre',
    },
    {
      name: 'Ounasvaara hill',
      coords: { lat: 66.4987, lon: 25.7739 },
      description: 'Forested hill above the city with open northern views from the ski slopes.',
      travelTime: '10 min drive',
    },
    {
      name: 'Vikaköngäs rapids',
      coords: { lat: 66.6167, lon: 26.1833 },
      description: 'Dark riverside wilderness area along the E75, a guide favourite.',
      travelTime: '25 min drive',
    },
  ],
  webcams: [
    {
      name: 'Apukka Resort live aurora cam (15 min from Rovaniemi)',
      url: 'https://www.youtube.com/watch?v=wT8Zhh9MBEE',
      youtubeId: 'wT8Zhh9MBEE',
    },
    { name: 'Santa Claus Village live webcam (Santatelevision)', url: 'https://santatelevision.com/webcam/santa-claus-village-webcam-rovaniemi-lapland-finland/' },
  ],
  tours: [],
  faq: [
    {
      q: 'Is Rovaniemi too far south for the aurora?',
      a: 'No. It averages visible aurora roughly every other clear night in season, though you need somewhat higher activity (Kp 2-3) than in Tromsø or Abisko.',
    },
    {
      q: 'When should I visit?',
      a: 'September to March. Deep winter offers long nights and snowy foregrounds; September offers aurora reflected in unfrozen lakes.',
    },
    {
      q: 'Can I combine it with Santa Claus Village?',
      a: 'Yes. The village is 8 km north of town and its surroundings get dark enough for aurora on active nights.',
    },
  ],
};
