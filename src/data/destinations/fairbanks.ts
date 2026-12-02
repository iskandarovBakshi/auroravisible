import type { Destination } from '@/lib/types';

export const fairbanks: Destination = {
  slug: 'fairbanks',
  name: 'Fairbanks',
  country: 'United States (Alaska)',
  flag: '🇺🇸',
  coords: { lat: 64.8378, lon: -147.7164 },
  timezone: 'America/Anchorage',
  magLat: 65.1,
  kpThreshold: 2,
  tagline: 'North America’s aurora basecamp',
  intro:
    'Fairbanks sits under the auroral oval in Alaska’s dry interior: far from coastal cloud, with long, cold, clear winter nights. The University of Alaska has studied the aurora here for over a century.',
  viewspots: [
    {
      name: 'Cleary Summit',
      coords: { lat: 65.0833, lon: -147.4333 },
      description: 'Ridge-top pullouts on the Steese Highway above the ice fog, the classic viewing spot.',
      travelTime: '30 min drive',
    },
    {
      name: 'Murphy Dome',
      coords: { lat: 64.9542, lon: -148.3558 },
      description: '880 m dome with 360° horizons west of town.',
      travelTime: '40 min drive',
    },
    {
      name: 'Chena Lakes Recreation Area',
      coords: { lat: 64.7806, lon: -147.2306 },
      description: 'Dark lakeside views 25 km southeast, good when hills are hazy.',
      travelTime: '25 min drive',
    },
  ],
  webcams: [
    {
      name: 'Aurora live camera, Fairbanks (Weathernews)',
      url: 'https://www.youtube.com/watch?v=aXXUZjN6ED4',
      youtubeId: 'aXXUZjN6ED4',
    },
    { name: 'UAF Geophysical Institute all-sky camera', url: 'https://allsky.gi.alaska.edu/' },
  ],
  tours: [],
  faq: [
    {
      q: 'Why Fairbanks over Anchorage?',
      a: 'Fairbanks is 6° of latitude closer to the oval and sits in the dry interior, so you get more aurora and far less cloud than in coastal southern Alaska.',
    },
    {
      q: 'How cold does aurora season get?',
      a: 'January nights average around -25 °C and can hit -40. Tours with heated cabins exist for a reason; dress accordingly.',
    },
    {
      q: 'When is the best time?',
      a: 'Late August through mid-April. March is the local favourite: longer, milder nights, statistically clearer skies and the equinox activity bump.',
    },
  ],
};
