import { describe, test, expect } from 'vitest';
import { DESTINATIONS } from '@/data/destinations';
import { OVERRIDES } from '@/data/destinations/i18n';

describe('destination prose overrides', () => {
  const locales = Object.keys(OVERRIDES) as (keyof typeof OVERRIDES)[];

  test.each(locales)('%s covers every destination completely', (locale) => {
    const l10n = OVERRIDES[locale]!;
    const slugs = DESTINATIONS.map((d) => d.slug);

    // Arrange: every destination must have an override, and no stray slugs.
    expect(Object.keys(l10n).sort()).toEqual([...slugs].sort());

    for (const destination of DESTINATIONS) {
      const entry = l10n[destination.slug];
      expect(entry.tagline).toBeTruthy();
      expect(entry.intro).toBeTruthy();
      expect(entry.faq.length).toBeGreaterThan(0);

      // Every viewspot description key must match a real (untranslated) viewspot name,
      // otherwise localizeDestination silently falls back to English prose.
      const names = destination.viewspots.map((spot) => spot.name);
      for (const key of Object.keys(entry.viewspotDescriptions)) {
        expect(names).toContain(key);
      }
      // And every viewspot must be covered.
      for (const name of names) {
        expect(entry.viewspotDescriptions[name]).toBeTruthy();
      }
    }
  });
});
