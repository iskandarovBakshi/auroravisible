import { test, expect } from '@playwright/test';

test('home board shows the first 7, the lead labelled most visited, with a link to all', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Will you see the northern lights tonight?');
  await expect(page.locator('#destinations ol > li:visible')).toHaveCount(7);
  await expect(page.locator('#destinations ol > li').first()).toContainText('Most visited');
  await expect(page.locator('a[href="/destinations"]').first()).toBeVisible();
});

test('home board is a swipe carousel of every destination on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto('/');
  const slides = page.locator('#destinations ol > li');
  const counter = page.getByTestId('board-counter');
  await expect(slides).toHaveCount(10);
  await expect(slides.first()).toBeInViewport({ ratio: 0.9 });
  await expect(counter).toHaveText('1/10');
  await expect(slides.first().getByTestId('board-verdict')).toHaveText(/\S/);
  await slides.nth(2).scrollIntoViewIfNeeded();
  await expect(counter).toHaveText('3/10');
});

test('destinations page ranks every destination', async ({ page }) => {
  await page.goto('/destinations');
  await expect(page.locator('h1')).toContainText('Every destination');
  await expect(page.locator('main ol > li')).toHaveCount(10);
  // popularity order, not tonight's score
  await expect(page.locator('main ol > li').nth(0).locator('a')).toHaveAttribute('href', '/tromso');
  await expect(page.locator('main ol > li').nth(1).locator('a')).toHaveAttribute('href', '/rovaniemi');
});

test('home shows the best-month booking grid', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'When should you book?' })).toBeVisible();
  const monthLinks = page.locator(
    'ul a[href$="january"], ul a[href$="february"], ul a[href$="march"], ul a[href$="april"], ul a[href$="august"], ul a[href$="september"], ul a[href$="october"], ul a[href$="november"], ul a[href$="december"]',
  );
  expect(await monthLinks.count()).toBeGreaterThanOrEqual(8);
});

test('destination page shows verdict, timeline, tours and FAQ', async ({ page }) => {
  await page.goto('/tromso');
  await expect(page.locator('h1')).toContainText('Tromsø tonight');
  await expect(page.getByRole('heading', { name: 'The next seven nights' })).toBeVisible();
  // tours hidden while the curated link set is picked (empty tours arrays)
  await expect(page.getByText('Guided chases')).toHaveCount(0);
  await expect(page.getByText('Common questions')).toBeVisible();
});

test('destination page links every month and the full-year page', async ({ page }) => {
  await page.goto('/tromso');
  const section = page.locator('section[aria-labelledby="best-time-heading"]');
  await expect(section.getByRole('heading')).toContainText('best time to see the northern lights');
  await expect(section.locator('ol > li')).toHaveCount(12);
  await expect(section.getByRole('link', { name: 'Oct' })).toHaveAttribute('href', '/tromso/october');
  await expect(section.getByRole('link', { name: 'full year overview' })).toHaveAttribute(
    'href',
    '/tromso/best-time',
  );

  await page.goto('/de/tromso');
  const de = page.locator('section[aria-labelledby="best-time-heading"]');
  await expect(de.locator('ol a').first()).toHaveAttribute('href', '/de/tromso/january');
  await expect(de.locator('a[href="/de/tromso/best-time"]')).toHaveCount(1);
});

test('fairbanks embeds a live youtube webcam', async ({ page }) => {
  await page.goto('/fairbanks');
  await expect(page.locator('iframe[src*="youtube-nocookie.com/embed/"]')).toBeVisible();
});

test('factor meters explain themselves on hover', async ({ page }) => {
  await page.goto('/tromso');
  const tip = page.locator('#factor-tip-sky');
  await expect(tip).toBeHidden();
  await tip.locator('..').hover();
  await expect(tip).toBeVisible();
  await expect(tip).toContainText('clouds');
});

test('best-time page lists 12 months', async ({ page }) => {
  await page.goto('/tromso/best-time');
  await expect(page.locator('h1')).toContainText('best time to see the northern lights');
  await expect(page.locator('main ol').first().locator('> li')).toHaveCount(12);
  await expect(page.getByText('midnight sun').first()).toBeVisible();
});

test('opengraph tags are present with images', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content', /\/og\/home\.png$/,
  );
  await page.goto('/tromso/march');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content', /\/og\/tromso\.png$/,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content', /Tromsø in March/,
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    'content', 'summary_large_image',
  );
});

test('methodology and about render', async ({ page }) => {
  await page.goto('/methodology');
  await expect(page.locator('h1')).toContainText('How the scores work');
  await page.goto('/about');
  await expect(page.locator('h1')).toContainText('About');
});

test('privacy and terms render, localized, linked from the footer', async ({ page }) => {
  await page.goto('/privacy');
  await expect(page.locator('h1')).toContainText('Privacy policy');
  await page.goto('/terms');
  await expect(page.locator('h1')).toContainText('Terms of use');
  // Localized content, not the English fallback.
  await page.goto('/de/privacy');
  await expect(page.locator('h1')).not.toContainText('Privacy policy');
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  // Footer links stay on the current locale.
  await page.goto('/');
  await page.locator('footer a[href="/terms"]').click();
  await expect(page).toHaveURL(/\/terms$/);
});

test('month page renders stats, narrative and cross-links', async ({ page }) => {
  await page.goto('/tromso/march');
  await expect(page.locator('h1')).toContainText('Northern lights in Tromsø in March');
  await expect(page.getByText('of nights offer a window')).toBeVisible();
  await expect(page.locator('a[href="/abisko/march"]')).toBeVisible();
  await expect(page.locator('a[href="/tromso/february"]').first()).toBeVisible();
});

test('midnight-sun month page states impossibility', async ({ page }) => {
  await page.goto('/tromso/june');
  await expect(page.getByText('midnight sun', { exact: false }).first()).toBeVisible();
});

test('unknown month 404s', async ({ page }) => {
  const response = await page.goto('/tromso/notamonth');
  expect(response?.status()).toBe(404);
});

test('compare page renders verdict, table and dual chart', async ({ page }) => {
  await page.goto('/compare/tromso-vs-reykjavik');
  await expect(page.locator('h1')).toContainText('Tromsø vs Reykjavík');
  await expect(page.locator('table')).toBeVisible();
  await expect(page.getByText('Month by month')).toBeVisible();
  await expect(page.getByText('Season-average viewing nights')).toBeVisible();
});

test('reversed compare slug redirects to canonical order', async ({ page }) => {
  await page.goto('/compare/reykjavik-vs-tromso');
  await expect(page).toHaveURL(/\/compare\/tromso-vs-reykjavik$/);
});

test('unknown compare pair 404s', async ({ page }) => {
  const response = await page.goto('/compare/tromso-vs-narnia');
  expect(response?.status()).toBe(404);
});

test('tour card row hidden while SHOW_TOURS is off', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Ready to Chase the Northern Lights?')).toHaveCount(0);
});

// Fixture outlook runs Oct 5-31; past days before FIXED_NOW (Oct 11) are dropped.
const UPCOMING_OUTLOOK_DAYS = 21;

test('home shows the 27-day outlook chart', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Solar activity: the next 4 weeks' }),
  ).toBeVisible();
  await expect(page.getByText('Kp 5+ High chance').first()).toBeVisible();
  await expect(
    page.locator('section[aria-labelledby="space-weather-heading"]').getByText(/^Kp measures how stirred-up/),
  ).toBeVisible();
  await expect(
    page.locator('section[aria-labelledby="space-weather-heading"] ol > li'),
  ).toHaveCount(UPCOMING_OUTLOOK_DAYS);
});

test('outlook key shows band labels only, no meanings', async ({ page }) => {
  await page.goto('/');
  const key = page.locator('section[aria-labelledby="space-weather-heading"] dl');
  await expect(key.locator('dt')).toHaveText(['Kp 5+ High chance', 'Kp 3-4 Good chance', 'Kp 1-2 Low chance']);
  await expect(key.locator('dd')).toHaveCount(0);
});

test('home teases the FAQ', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Before you plan' })).toBeVisible();
  await expect(page.locator('a[href="/faq"]').last()).toBeVisible();
});

test('sitewide FAQ renders ten questions with schema', async ({ page }) => {
  await page.goto('/faq');
  await expect(page.locator('h1')).toContainText('straight answers');
  expect(await page.locator('main h2').count()).toBeGreaterThanOrEqual(10);
  const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(ld).toContain('FAQPage');
});

test('web manifest is served with icons', async ({ page }) => {
  const res = await page.request.get('/manifest.webmanifest');
  expect(res.status()).toBe(200);
  const manifest = await res.json();
  expect(manifest.name).toBe('Aurora Visible');
  expect(manifest.icons.length).toBeGreaterThanOrEqual(4);
});

test('storm tracker shows live Kp, scale table and outlook', async ({ page }) => {
  await page.goto('/storm');
  await expect(page.locator('h1')).toContainText(/storm/i);
  await expect(page.getByText(/^Kp /).first()).toBeVisible();
  await expect(page.getByText('G5 — Extreme storm')).toBeVisible();
  // The fixture has no upcoming 3-day rows at FIXED_NOW: an empty list hides its heading too.
  await expect(page.getByRole('heading', { name: 'The next three days' })).toHaveCount(0);
  await expect(page.getByText('Kp 5+ High chance')).toBeVisible();
  await expect(
    page.locator('section[aria-labelledby="outlook-heading"] ol > li'),
  ).toHaveCount(UPCOMING_OUTLOOK_DAYS);
});

test('llms.txt is served for AI crawlers', async ({ page }) => {
  const res = await page.request.get('/llms.txt');
  expect(res.status()).toBe(200);
  const text = await res.text();
  expect(text).toContain('# Aurora Visible');
  expect(text).toContain('/tromso/march');
  expect(text).toContain('methodology');
});

test('German locale serves translated pages with correct lang', async ({ page }) => {
  await page.goto('/de');
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.locator('h1')).toContainText('Wo der Himmel heute Nacht mitspielt');
  await page.goto('/de/tromso/march');
  await expect(page.locator('h1')).toContainText('Polarlichter in Tromsø im März');
  await page.goto('/de/storm');
  await expect(page.getByText('Kp 5+ Hohe Chance').first()).toBeVisible();
});

for (const locale of ['fr', 'es', 'ru', 'tr', 'az', 'ja', 'zh', 'ar', 'zh-Hant', 'ko', 'th', 'id', 'hi', 'pt', 'it']) {
  test(`${locale} locale serves a translated home page`, async ({ page }) => {
    await page.goto(`/${locale}`);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('h1')).not.toContainText('tonight');
  });
}

test('nav marks the current section with aria-current', async ({ page }) => {
  const current = page.locator('.site-nav a[aria-current="page"]');
  await page.goto('/faq');
  await expect(current).toHaveCount(1);
  await expect(current).toHaveAttribute('href', '/faq');
  await page.goto('/de/storm');
  await expect(current).toHaveAttribute('href', '/de/storm');
  await page.goto('/');
  await expect(current).toHaveAttribute('href', '/');
  await page.goto('/de');
  await expect(current).toHaveAttribute('href', '/de');
});

test('header language switcher keeps you on the current page', async ({ page }) => {
  await page.goto('/tromso/march');
  await page.locator('header details summary').click();
  await page.locator('header details a[hreflang="de"]').click();
  await expect(page).toHaveURL(/\/de\/tromso\/march$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  // And back to the unprefixed default locale.
  await page.locator('header details summary').click();
  await page.locator('header details a[hreflang="en"]').click();
  await expect(page).toHaveURL(/\/tromso\/march$/);
});

test('language switcher closes when clicking outside', async ({ page }) => {
  await page.goto('/');
  const details = page.locator('header details');
  await details.locator('summary').click();
  await expect(details).toHaveAttribute('open', '');
  await page.locator('h1').click();
  await expect(details).not.toHaveAttribute('open', '');
});

test('language switcher menu stays on-screen at mobile width', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await page.goto('/');
  await page.locator('header details summary').click();
  const menu = page.locator('header details nav');
  await expect(menu).toBeVisible();
  const box = await menu.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(375);
});

test('Arabic renders right-to-left with LTR time axes', async ({ page }) => {
  await page.goto('/ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await page.goto('/ar/storm');
  await expect(
    page.locator('section[aria-labelledby="outlook-heading"] div[dir="ltr"] ol'),
  ).toHaveCount(1);
});

test('direct /en/ URLs redirect to unprefixed canonical', async ({ page }) => {
  await page.goto('/en/tromso');
  await expect(page).toHaveURL(/\/tromso$/);
});

test('hreflang alternates are present', async ({ page }) => {
  await page.goto('/tromso');
  await expect(page.locator('link[hreflang="de"]')).toHaveAttribute(
    'href', /\/de\/tromso$/,
  );
});

test('unknown destination 404s', async ({ page }) => {
  const response = await page.goto('/narnia');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toContainText('That page is dark');
});

test('404 page is localized', async ({ page }) => {
  const response = await page.goto('/tr/asdasdasd');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).not.toContainText('That page is dark');
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
});

const ILLUSTRATED: [string, string][] = [
  ['/', 'home'],
  ['/destinations', 'destinations'],
  ['/tromso', 'tromso'],
  ['/yellowknife/best-time', 'yellowknife'],
  ['/lofoten/january', 'lofoten'],
  ['/compare/tromso-vs-yellowknife', 'compare'],
  ['/storm', 'storm'],
  ['/methodology', 'methodology'],
  ['/faq', 'faq'],
  ['/about', 'about'],
  ['/privacy', 'legal'],
  ['/de/terms', 'legal'],
];

for (const [route, scene] of ILLUSTRATED) {
  test(`page-top illustration on ${route}`, async ({ page }) => {
    await page.goto(route);
    const band = page.locator('[data-illustration]');
    await expect(band).toHaveCount(1);
    await expect(band).toHaveAttribute('data-illustration', scene);
    await expect(band).toHaveAttribute('aria-hidden', 'true');
    const box = await band.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThan(100);
    expect(await band.evaluate((el) => getComputedStyle(el).position)).toBe('absolute');
    const h1 = await page.locator('h1').first().boundingBox();
    expect(h1?.y ?? Infinity).toBeLessThan((box?.y ?? 0) + (box?.height ?? 0));
  });
}

test('score guide explains what to do on home and destination pages', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'What to do with the score' })).toBeVisible();

  await page.goto('/tromso');
  const guide = page.locator('section[aria-labelledby="score-guide-heading"]');
  await expect(guide).toBeVisible();
  await expect(guide.locator('ol > li[aria-current="true"]')).toHaveCount(1);
});

test('score guide is translated on localized pages', async ({ page }) => {
  for (const path of ['/de', '/de/tromso', '/ar/tromso']) {
    await page.goto(path);
    await expect(page.locator('#score-guide-heading')).toBeVisible();
    await expect(page.locator('#score-guide-heading')).not.toHaveText('What to do with the score');
  }
});

test('footer links every best-time page, localized', async ({ page }) => {
  await page.goto('/');
  const footer = page.getByRole('navigation', { name: 'Best time to visit' });
  await expect(footer.locator('a[href$="/best-time"]')).toHaveCount(10);
  await expect(footer.locator('a[href="/yellowknife/best-time"]')).toHaveCount(1);
  await expect(footer.locator('a[href="/destinations"]')).toHaveCount(1);

  await page.goto('/de');
  const de = page.locator('footer nav');
  await expect(de.locator('a[href^="/de/"][href$="/best-time"]')).toHaveCount(10);
});

test('destinations page links each viewable month', async ({ page }) => {
  await page.goto('/destinations');
  const matrix = page.locator('section[aria-labelledby="month-matrix-heading"]');
  await expect(matrix.locator('a[href="/tromso/december"]')).toHaveCount(1);
  await expect(matrix.locator('a[href="/tromso/june"]')).toHaveCount(0);
  await expect(matrix.locator('a[href="/yellowknife/best-time"]')).toHaveCount(1);
});

test('best-time page links comparisons', async ({ page }) => {
  await page.goto('/tromso/best-time');
  const section = page.locator('section[aria-labelledby="compare-heading"]');
  // the 7 other core destinations plus Levi
  await expect(section.locator('a[href^="/compare/"]')).toHaveCount(8);
});

test('compare page links other pairs but not itself', async ({ page }) => {
  await page.goto('/compare/tromso-vs-saariselka');
  const more = page.locator('section[aria-labelledby="more-compare-heading"]');
  // Tromsø's 7 other partners plus Saariselkä's 7
  await expect(more.locator('a[href^="/compare/"]')).toHaveCount(14);
  await expect(more.locator('a[href="/compare/tromso-vs-saariselka"]')).toHaveCount(0);
  await expect(more.locator('a[href="/compare/tromso-vs-abisko"]')).toHaveCount(1);
});

test('storm night page shows the peak, timeline and who could see it', async ({ page }) => {
  await page.goto('/storm/2026-10-10');
  await expect(page.locator('h1')).toContainText('Kp 7.3');
  await expect(page.locator('section[aria-labelledby="timeline-heading"] li')).toHaveCount(8);
  const reach = page.locator('section[aria-labelledby="reach-heading"]');
  await expect(reach.locator('a[href="/tromso"]')).toBeVisible();
  await expect(reach.getByText('Visible').first()).toBeVisible();
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    /\/og\/storm\/2026-10-10$/,
  );
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
});

test('quiet days are noindexed and bad dates 404', async ({ page }) => {
  await page.goto('/storm/2026-10-09');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  const bad = await page.goto('/storm/2026-02-30');
  expect(bad?.status()).toBe(404);
});

test('storm night share image renders as a PNG', async ({ request }) => {
  const res = await request.get('/og/storm/2026-10-10');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toBe('image/png');
});

test('storm tracker lists recent storm nights', async ({ page }) => {
  await page.goto('/storm');
  const archive = page.locator('section[aria-labelledby="archive-heading"]');
  await expect(archive.locator('a[href="/storm/2026-10-10"]')).toBeVisible();
});

test('removed destinations land on their replacement', async ({ page }) => {
  await page.goto('/senja');
  expect(new URL(page.url()).pathname).toBe('/tromso');
});

test('unknown destinations are 404', async ({ page }) => {
  const res = await page.goto('/narnia');
  expect(res?.status()).toBe(404);
});

test('only curated compare pairs exist', async ({ page }) => {
  const ok = await page.goto('/compare/tromso-vs-levi');
  expect(ok?.status()).toBe(200);
  const missing = await page.goto('/compare/levi-vs-whitehorse');
  expect(missing?.status()).toBe(404);
});

test('month pages carry FAQPage structured data', async ({ page }) => {
  await page.goto('/tromso/december');
  const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(ld).toContain('"FAQPage"');
  expect(ld).toContain('Tromsø in December');
});

test('Tromsø sky map marks the four viewing spots and steps through the night', async ({ page }) => {
  await page.goto('/tromso');
  const section = page.locator('section[aria-labelledby="sky-map-heading"]');
  await expect(section.getByRole('heading')).toHaveText('Tonight’s cloud map around Tromsø');
  const pills = section.locator('svg text').filter({ hasText: /^\d · \d+%$/ });
  await expect(pills).toHaveCount(4);

  const slider = section.getByRole('slider');
  const hour = section.locator('output');
  const before = await hour.textContent();
  const pillsBefore = await pills.allTextContents();
  await slider.focus();
  await page.keyboard.press('End');
  await expect(hour).not.toHaveText(before!);
  expect(await pills.allTextContents()).not.toEqual(pillsBefore);

  const spots = page.locator('section[aria-labelledby="spots-heading"] li');
  await expect(spots).toHaveCount(4);
  await expect(spots.first()).toContainText(/Tonight: \d+% cloud on average, clearest around \d\d:00/);
});

test('destination without a cloud grid hides the sky map but keeps the spots', async ({ page }) => {
  await page.goto('/abisko');
  await expect(page.locator('section[aria-labelledby="sky-map-heading"]')).toHaveCount(0);
  await expect(page.locator('section[aria-labelledby="spots-heading"] li').first()).toBeVisible();
  await expect(page.getByText(/^Tonight: /)).toHaveCount(0);
});

for (const route of ['/', '/storm']) {
  test(`aurora oval map renders: ${route}`, async ({ page }) => {
    await page.goto(route);
    const section = page.locator('section[aria-labelledby="oval-heading"]');
    await expect(section.getByRole('heading')).toHaveText('Where the aurora is right now');
    await expect(section.getByRole('group', { name: /Map of the Arctic/ })).toBeVisible();
    await expect(section.getByText('Aurora now (brighter = stronger)')).toBeVisible();
    await expect(section).toContainText('Live aurora forecast from NOAA, valid for 18:29 UTC.');
  });
}

test('destination page has no oval map or about section', async ({ page }) => {
  await page.goto('/tromso');
  await expect(page.locator('#oval-heading')).toHaveCount(0);
  await expect(page.locator('#about-heading')).toHaveCount(0);
});

for (const [route, outlookId] of [
  ['/', 'space-weather-heading'],
  ['/storm', 'outlook-heading'],
] as const) {
  test(`oval map sits beside the 27-day calendar on desktop: ${route}`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(route);
    const oval = (await page.locator('#oval-heading').boundingBox())!;
    const outlook = (await page.locator(`#${outlookId}`).boundingBox())!;
    expect(Math.abs(oval.y - outlook.y)).toBeLessThan(4);
    expect(oval.x).toBeLessThan(outlook.x);
  });

  test(`oval map and calendar stack on phones: ${route}`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(route);
    const oval = (await page.locator('#oval-heading').boundingBox())!;
    const outlook = (await page.locator(`#${outlookId}`).boundingBox())!;
    expect(outlook.y).toBeGreaterThan(oval.y + 200);
  });
}

test('home oval markers carry tonight’s cloud', async ({ page }) => {
  await page.goto('/');
  const titles = await page.locator('section[aria-labelledby="oval-heading"] svg a > title').allTextContents();
  expect(titles.length).toBe(10);
  expect(titles.filter((t) => /: \d+% cloud tonight$/.test(t)).length).toBeGreaterThan(5);
});

/** A router.refresh() request for `path` (not a link prefetch). */
const isRefreshOf = (path: string) => (req: import('@playwright/test').Request) =>
  req.headers()['rsc'] === '1' &&
  !req.headers()['next-router-prefetch'] &&
  new URL(req.url()).pathname === path;

/**
 * Advance the fake clock a minute at a time until `path` refreshes. Stepping
 * (rather than one big jump) tolerates the refresh timer starting only once
 * React has hydrated, which can land after `goto` resolves.
 */
async function minutesUntilRefresh(page: import('@playwright/test').Page, path: string, max = 12) {
  let refreshed = false;
  const onRequest = (req: import('@playwright/test').Request) => {
    if (isRefreshOf(path)(req)) refreshed = true;
  };
  page.on('request', onRequest);
  let minutes = 0;
  while (!refreshed && minutes < max) {
    await page.clock.runFor(60_000);
    minutes += 1;
  }
  page.off('request', onRequest);
  return refreshed ? minutes : null;
}

test('data pages refresh in place every 5 minutes', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  const minutes = await minutesUntilRefresh(page, '/');
  expect(minutes).not.toBeNull();
  expect(minutes!).toBeGreaterThanOrEqual(5);
  await expect(page.locator('h1')).toContainText('Will you see the northern lights tonight?');
});

test('live refresh keeps the sky map slider where the reader left it', async ({ page }) => {
  await page.clock.install();
  await page.goto('/tromso');
  const slider = page.locator('section[aria-labelledby="sky-map-heading"]').getByRole('slider');
  await slider.focus();
  await page.keyboard.press('End');
  const chosen = await slider.inputValue();
  const refresh = page.waitForResponse((res) => isRefreshOf('/tromso')(res.request()));
  await page.clock.fastForward('05:30');
  await refresh;
  await expect(slider).toHaveValue(chosen);
});

test('static pages do not poll', async ({ page }) => {
  await page.clock.install();
  await page.goto('/about');
  let refreshes = 0;
  page.on('request', (req) => {
    if (isRefreshOf('/about')(req)) refreshes += 1;
  });
  await page.clock.fastForward('11:00');
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => r(null))));
  expect(refreshes).toBe(0);
});

for (const route of ['/destinations', '/tromso', '/tromso/march', '/compare/tromso-vs-abisko']) {
  test(`Destinations tab is current on ${route}`, async ({ page }) => {
    await page.goto(route);
    const nav = page.getByRole('navigation', { name: 'Main navigation' });
    await expect(nav.locator('a[href="/destinations"]')).toHaveAttribute('aria-current', 'page');
    await expect(nav.locator('a[aria-current="page"]')).toHaveCount(1);
  });
}
