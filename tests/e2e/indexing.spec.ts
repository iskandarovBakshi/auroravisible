import { test, expect } from '@playwright/test';

const robotsMeta = 'meta[name="robots"]';

test('non-indexed locale pages render noindex, follow', async ({ page }) => {
  await page.goto('/hi/tromso');
  await expect(page.locator(robotsMeta)).toHaveAttribute('content', 'noindex, follow');
});

test('indexed locale pages render no robots meta', async ({ page }) => {
  await page.goto('/de/tromso');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator(robotsMeta)).toHaveCount(0);
});

test('storm-night pages in a non-indexed locale stay noindex', async ({ page }) => {
  // 2026-10-10 is a storm night in the fixture, so it is indexable in kept locales
  await page.goto('/ko/storm/2026-10-10');
  await expect(page.locator(robotsMeta)).toHaveAttribute('content', 'noindex, follow');
  await page.goto('/storm/2026-10-10');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator(robotsMeta)).toHaveCount(0);
});

test('month pages with no darkness are noindex; in-season months stay indexable', async ({
  page,
}) => {
  // Tromsø in June is midnight sun (0 dark hours) in the odds data
  await page.goto('/tromso/june');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator(robotsMeta)).toHaveAttribute('content', 'noindex, follow');
  await page.goto('/tromso/march');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator(robotsMeta)).toHaveCount(0);
  // a viewable month in a non-indexed locale is still noindex
  await page.goto('/az/tromso/march');
  await expect(page.locator(robotsMeta)).toHaveAttribute('content', 'noindex, follow');
});
