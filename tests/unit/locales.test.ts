import { describe, test, expect } from 'vitest';
import {
  INDEXED_LOCALES,
  LOCALE_META,
  SHIPPED_LOCALES,
  SWITCHER_LOCALES,
  isIndexedLocale,
} from '@/i18n/locales';
import { languageAlternates } from '@/features/seo/jsonLd';
import { localeRobots } from '@/features/seo/robots';

const NOINDEXED = SHIPPED_LOCALES.filter((l) => !isIndexedLocale(l));

describe('INDEXED_LOCALES', () => {
  test('keeps the 12 indexed locales and drops hi, az, ar, ko, tr', () => {
    expect([...INDEXED_LOCALES].sort()).toEqual(
      ['de', 'en', 'es', 'fr', 'id', 'it', 'ja', 'pt', 'ru', 'th', 'zh', 'zh-Hant'].sort(),
    );
    expect([...NOINDEXED].sort()).toEqual(['ar', 'az', 'hi', 'ko', 'tr']);
  });

  test('isIndexedLocale is false only for the noindexed locales', () => {
    for (const l of INDEXED_LOCALES) expect(isIndexedLocale(l)).toBe(true);
    expect(NOINDEXED).toHaveLength(SHIPPED_LOCALES.length - INDEXED_LOCALES.length);
    expect(isIndexedLocale('xx')).toBe(false);
  });
});

describe('languageAlternates', () => {
  test('lists only indexed locales plus x-default', () => {
    const languages = languageAlternates('/tromso');
    for (const l of NOINDEXED) expect(languages).not.toHaveProperty(l);
    expect(Object.keys(languages)).toHaveLength(INDEXED_LOCALES.length + 1);
    expect(languages.de).toBe('https://auroravisible.com/de/tromso');
    expect(languages['x-default']).toBe('https://auroravisible.com/tromso');
  });
});

describe('localeRobots', () => {
  const noindex = { index: false, follow: true };

  test('noindexes non-indexed locales even when the page itself is indexable', () => {
    expect(localeRobots('hi')).toEqual(noindex);
    expect(localeRobots('tr', true)).toEqual(noindex);
  });

  test('leaves indexed locales to the page', () => {
    expect(localeRobots('de')).toBeUndefined();
    expect(localeRobots('de', false)).toEqual(noindex);
  });
});

describe('SWITCHER_LOCALES', () => {
  test('contains every shipped locale exactly once', () => {
    expect([...SWITCHER_LOCALES].sort()).toEqual([...SHIPPED_LOCALES].sort());
  });

  test('puts English first, then alphabetical by native name', () => {
    expect(SWITCHER_LOCALES[0]).toBe('en');
    const names = SWITCHER_LOCALES.slice(1).map((l) => LOCALE_META[l].name);
    const sorted = [...names].sort((a, b) => a.localeCompare(b, 'en'));
    expect(names).toEqual(sorted);
  });

  test('lists Latin-script names before other scripts', () => {
    const names = SWITCHER_LOCALES.map((l) => LOCALE_META[l].name);
    const lastLatin = names.findLastIndex((n) => /^[A-Za-zÀ-ž]/.test(n));
    const firstOther = names.findIndex((n) => !/^[A-Za-zÀ-ž]/.test(n));
    expect(lastLatin).toBeLessThan(firstOther);
  });
});
