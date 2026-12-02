import { describe, test, expect } from 'vitest';
import { countryLabel, regionFromFlag } from '@/features/home/countryLabel';
import { getDestination } from '@/data/destinations';
import type { Destination } from '@/lib/types';

const fairbanks = getDestination('fairbanks') as Destination;
const tromso = getDestination('tromso') as Destination;

describe('countryLabel', () => {
  test('reads the ISO region code from a flag emoji', () => {
    expect(regionFromFlag('🇳🇴')).toBe('NO');
    expect(regionFromFlag('🇺🇸')).toBe('US');
  });

  test('keeps the curated English label, including the Alaska note', () => {
    expect(countryLabel(fairbanks, 'en')).toBe('United States (Alaska)');
  });

  test('localizes the country name for other locales', () => {
    expect(countryLabel(tromso, 'de')).toBe('Norwegen');
    expect(countryLabel(tromso, 'fr')).toBe('Norvège');
  });
});
