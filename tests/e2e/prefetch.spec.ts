import { test, expect, type Page } from '@playwright/test';

const CHROME_PATHS = ['/storm', '/methodology', '/faq', '/about', '/privacy', '/terms'];

function rscPaths(page: Page): string[] {
  const seen: string[] = [];
  page.on('request', (req) => {
    const url = new URL(req.url());
    if (url.searchParams.has('_rsc')) seen.push(url.pathname);
  });
  return seen;
}

test('header and footer links wait for intent before prefetching', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  const seen = rscPaths(page);
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(seen.filter((p) => CHROME_PATHS.includes(p))).toEqual([]);

  await page.locator('nav.site-nav a[href="/storm"]').hover();
  await expect.poll(() => seen.includes('/storm')).toBe(true);
});
