import { describe, test, expect } from 'vitest';
import { DESTINATIONS } from '@/data/destinations';
import { REMOVED_DESTINATIONS, removedDestinationRedirects } from '@/data/destinations/removed';

const LIVE_SLUGS = DESTINATIONS.map((d) => d.slug);

describe('removed destinations', () => {
  test('covers the 7 dropped destinations', () => {
    expect(Object.keys(REMOVED_DESTINATIONS).sort()).toEqual(
      ['alta', 'churchill', 'iqaluit', 'kiruna', 'murmansk', 'scottish-highlands', 'senja'],
    );
  });

  test('every removed slug maps to a live destination or /destinations', () => {
    const allowed = [...LIVE_SLUGS.map((s) => `/${s}`), '/destinations'];
    for (const target of Object.values(REMOVED_DESTINATIONS)) {
      expect(allowed).toContain(target);
    }
  });

  test('no removed slug is still a live destination', () => {
    for (const slug of Object.keys(REMOVED_DESTINATIONS)) {
      expect(LIVE_SLUGS).not.toContain(slug);
    }
  });
});

describe('removed destination redirects', () => {
  const rules = removedDestinationRedirects();
  const find = (source: string) => rules.find((r) => r.source === source);

  test('are all permanent', () => {
    expect(rules.length).toBeGreaterThan(0);
    expect(rules.every((r) => r.permanent === true)).toBe(true);
  });

  test('send the bare slug to its target', () => {
    expect(find('/kiruna')?.destination).toBe('/abisko');
    expect(find('/churchill')?.destination).toBe('/yellowknife');
  });

  test('keep the best-time and month sub-paths, only for real month slugs', () => {
    expect(find('/senja/best-time')?.destination).toBe('/tromso/best-time');
    const month = rules.find((r) => r.source.startsWith('/kiruna/:month('));
    expect(month?.destination).toBe('/abisko/:month');
    expect(month?.source).toContain('march');
    expect(month?.source).not.toContain('best-time');
  });

  test('send scottish-highlands sub-paths to /destinations', () => {
    expect(find('/scottish-highlands/best-time')?.destination).toBe('/destinations');
    const month = rules.find((r) => r.source.startsWith('/scottish-highlands/:month('));
    expect(month?.destination).toBe('/destinations');
  });

  test('send compare pairs in either order to the surviving destination', () => {
    const otherParam = `:other(${LIVE_SLUGS.join('|')})`;
    expect(find(`/compare/kiruna-vs-${otherParam}`)?.destination).toBe('/:other');
    expect(find(`/compare/${otherParam}-vs-kiruna`)?.destination).toBe('/:other');
  });

  test('only treat live destinations as the surviving side of a pair', () => {
    const pairRules = rules.filter((r) => r.destination.endsWith('/:other'));
    expect(pairRules.length).toBeGreaterThan(0);
    for (const rule of pairRules) {
      expect(rule.source).toContain(':other(');
      expect(rule.source).not.toContain('privacy');
    }
  });

  test("send a pair of two removed destinations to the first slug's target in one hop", () => {
    expect(find('/compare/senja-vs-kiruna')?.destination).toBe('/tromso');
    expect(find('/compare/kiruna-vs-senja')?.destination).toBe('/abisko');
    expect(find('/compare/scottish-highlands-vs-senja')?.destination).toBe('/destinations');
    const prefixed = rules.find(
      (r) => r.source.startsWith('/:locale(') && r.source.endsWith('/compare/senja-vs-kiruna'),
    );
    expect(prefixed?.destination).toBe('/:locale/tromso');
  });

  test('cover every ordered pair of removed destinations', () => {
    const removed = Object.keys(REMOVED_DESTINATIONS);
    for (const a of removed) {
      for (const b of removed) {
        if (a === b) continue;
        expect(find(`/compare/${a}-vs-${b}`)?.destination).toBe(REMOVED_DESTINATIONS[a]);
      }
    }
  });

  test('prefix only non-default shipped locales', () => {
    const prefixed = rules.find((r) => r.source.startsWith('/:locale(') && r.source.endsWith('/kiruna'));
    expect(prefixed?.destination).toBe('/:locale/abisko');
    expect(prefixed?.source).toContain('ja');
    expect(prefixed?.source).toContain('zh-Hant');
    expect(prefixed?.source).not.toMatch(/[(|]en[|)]/);
  });
});
