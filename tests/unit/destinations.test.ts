import { describe, test, expect } from 'vitest';
import { DESTINATIONS, getDestination } from '@/data/destinations';

describe('destination registry', () => {
  test('has 10 destinations with unique slugs', () => {
    expect(DESTINATIONS).toHaveLength(10);
    expect(new Set(DESTINATIONS.map((d) => d.slug)).size).toBe(10);
  });

  test('is ordered by tourist popularity', () => {
    expect(DESTINATIONS.slice(0, 3).map((d) => d.slug)).toEqual(['tromso', 'rovaniemi', 'reykjavik']);
  });

  test('every destination is complete enough to render', () => {
    for (const d of DESTINATIONS) {
      // Whitehorse is the southernmost, at 60.7°N
      expect(d.coords.lat).toBeGreaterThan(60);
      expect(d.flag).toMatch(/^[\u{1F1E6}-\u{1F1FF}]{2}$/u);
      expect(d.kpThreshold).toBeGreaterThanOrEqual(0.5);
      expect(d.kpThreshold).toBeLessThanOrEqual(5);
      expect(Intl.supportedValuesOf('timeZone')).toContain(d.timezone);
      expect(d.viewspots.length).toBeGreaterThanOrEqual(3);
      // tours are curated by hand and may be temporarily empty
      expect(d.faq.length).toBeGreaterThanOrEqual(2);
      expect(d.intro.length).toBeGreaterThan(100);
      for (const cam of d.webcams) {
        if (cam.youtubeId) expect(cam.youtubeId).toMatch(/^[\w-]{11}$/);
      }
    }
  });

  test('getDestination resolves slugs', () => {
    expect(getDestination('tromso')?.name).toBe('Tromsø');
    expect(getDestination('nope')).toBeUndefined();
  });
});
