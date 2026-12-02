import { describe, test, expect, beforeAll, afterAll } from 'vitest';
import type { Destination } from '@/lib/types';

const TROMSO: Destination = {
  slug: 'tromso', name: 'Tromsø', country: 'Norway', flag: '🇳🇴',
  coords: { lat: 69.6492, lon: 18.9553 },
  timezone: 'Europe/Oslo', magLat: 66.7, kpThreshold: 1,
  tagline: '', intro: '', viewspots: [], webcams: [], tours: [], faq: [],
};

// Fixture Kp covers Oct 3-13 2026; pin "now" so days 4-7 need the outlook.
const NOW = new Date('2026-10-11T12:00:00Z');

beforeAll(() => { process.env.SOURCE_FIXTURES = '1'; });
afterAll(() => { delete process.env.SOURCE_FIXTURES; });

describe('getDestinationForecast (fixture mode)', () => {
  test('assembles nights from today onward with healthy sources', async () => {
    const { getDestinationForecast } = await import('@/lib/forecast');
    const fc = await getDestinationForecast(TROMSO, NOW);

    expect(fc.sources).toEqual({ kp: true, cloud: true, outlook: true });
    expect(fc.nights.length).toBeGreaterThanOrEqual(5);
    expect(fc.nights.length).toBeLessThanOrEqual(7);
    expect(fc.nights[0].dateLocal >= '2026-10-11').toBe(true);
    expect(fc.tonight?.dateLocal).toBe('2026-10-11');
    // later nights come from the 27-day outlook and must be flagged
    expect(fc.nights[fc.nights.length - 1].highConfidence).toBe(false);
  });

  test('passes hourly cloud through for the clearing hint', async () => {
    const { getDestinationForecast } = await import('@/lib/forecast');
    const fc = await getDestinationForecast(TROMSO, NOW);

    expect(fc.cloudHours.length).toBeGreaterThan(0);
    expect(fc.cloudHours[0]).toHaveProperty('low');
  });
});
