import { test, expect } from '@playwright/test';

const ROUTES = ['/', '/tromso', '/tromso/best-time', '/methodology', '/storm'];

for (const route of ROUTES) {
  test(`no horizontal overflow at 320px: ${route}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(route);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('verdict panel visual', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/tromso');
  await expect(page.locator('article').first()).toHaveScreenshot('verdict-panel.png', {
    maxDiffPixelRatio: 0.02,
  });
});

test('monthly odds chart visual', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/tromso/best-time');
  await expect(page.locator('main ol').first()).toHaveScreenshot('odds-chart.png', {
    maxDiffPixelRatio: 0.02,
  });
});

for (const width of [320, 768, 1024, 1440]) {
  test(`sky map visual at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/tromso');
    await expect(page.locator('section[aria-labelledby="sky-map-heading"] figure')).toHaveScreenshot(
      `sky-map-${width}.png`,
      { maxDiffPixelRatio: 0.02 },
    );
  });

  test(`aurora oval visual at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/storm');
    await expect(page.locator('section[aria-labelledby="oval-heading"] figure')).toHaveScreenshot(
      `aurora-oval-${width}.png`,
      { maxDiffPixelRatio: 0.02 },
    );
  });
}

for (const width of [1024, 1440]) {
  test(`home oval + outlook row visual at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.locator('div:has(> section[aria-labelledby="oval-heading"])')).toHaveScreenshot(
      `home-oval-outlook-row-${width}.png`,
      { maxDiffPixelRatio: 0.02 },
    );
  });
}
