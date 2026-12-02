import { describe, test, expect } from 'vitest';
import { isCurrent } from '@/features/nav/isCurrent';

const SLUGS = ['tromso', 'abisko'];

describe('isCurrent', () => {
  test('home is current only on the home page', () => {
    expect(isCurrent('/', '/', SLUGS)).toBe(true);
    expect(isCurrent('/tromso', '/', SLUGS)).toBe(false);
  });

  test('destinations is current on the list, every destination page and compare pages', () => {
    for (const path of [
      '/destinations',
      '/tromso',
      '/tromso/best-time',
      '/abisko/march',
      '/compare/tromso-vs-abisko',
    ]) {
      expect(isCurrent(path, '/destinations', SLUGS)).toBe(true);
    }
  });

  test('destinations is not current on other sections', () => {
    for (const path of ['/', '/storm', '/storm/2026-10-10', '/faq', '/tromsoish']) {
      expect(isCurrent(path, '/destinations', SLUGS)).toBe(false);
    }
  });

  test('other items match their own path and sub-paths', () => {
    expect(isCurrent('/storm/2026-10-10', '/storm', SLUGS)).toBe(true);
    expect(isCurrent('/tromso', '/storm', SLUGS)).toBe(false);
  });
});
