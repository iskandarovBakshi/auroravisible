/**
 * Render static OpenGraph card images (1200x630 PNG) with Playwright:
 * public/og/home.png plus one per destination. Run manually:
 *   pnpm exec tsx scripts/build-og-images.ts
 * Commit the output. Static files avoid runtime next/og (satori) on
 * Cloudflare Workers, where it is not reliably supported.
 */
import { chromium } from '@playwright/test';
import { DESTINATIONS } from '../src/data/destinations';

const WIDTH = 1200;
const HEIGHT = 630;

function cardHtml(title: string, subtitle: string): string {
  return `<!doctype html>
<html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,650&family=Figtree:wght@500&display=swap" rel="stylesheet">
<style>
  * { margin: 0; box-sizing: border-box; }
  body {
    width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden;
    background: #0f1426;
    background-image:
      radial-gradient(55% 60% at 20% 8%, rgba(94, 240, 168, 0.28), transparent 70%),
      radial-gradient(45% 55% at 62% 0%, rgba(71, 194, 140, 0.20), transparent 70%),
      radial-gradient(35% 50% at 88% 18%, rgba(132, 94, 240, 0.16), transparent 72%),
      radial-gradient(ellipse 120% 60% at 50% -10%, #16203e 0%, transparent 60%);
    color: #e9eef8;
    font-family: 'Figtree', sans-serif;
    display: flex; flex-direction: column; justify-content: flex-end;
    padding: 72px 80px;
  }
  .wordmark { font-family: 'Bricolage Grotesque', sans-serif; font-size: 34px; font-weight: 650; margin-bottom: 28px; }
  .wordmark em { font-style: normal; color: #5ef0a8; }
  h1 { font-family: 'Bricolage Grotesque', sans-serif; font-size: 88px; font-weight: 650; letter-spacing: -0.015em; line-height: 1.04; max-width: 20ch; }
  .sub { margin-top: 26px; font-size: 32px; color: #a6b2cd; }
  .mark { position: absolute; top: 56px; right: 72px; }
</style></head>
<body>
  <svg class="mark" width="180" height="120" viewBox="0 0 300 200" fill="none">
    <defs>
      <filter id="bl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>
      <filter id="bm" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
    </defs>
    <path d="M30 150 C 70 120, 110 165, 150 135 S 230 90, 270 120 C 250 150, 210 150, 170 170 S 80 175, 30 150 Z" fill="#6B4FE0" opacity="0.7" filter="url(#bl)"/>
    <path d="M150 70 C 180 50, 220 60, 260 95 C 240 125, 200 125, 165 110 C 150 100, 140 85, 150 70 Z" fill="#FF4FB0" opacity="0.9" filter="url(#bl)"/>
    <path d="M35 140 C 75 115, 105 150, 145 125 S 215 100, 265 120 C 240 140, 200 138, 160 150 S 80 160, 35 140 Z" fill="#4EE6A5" opacity="0.95" filter="url(#bm)"/>
    <path d="M150 50 C 153 72, 158 77, 180 80 C 158 83, 153 88, 150 110 C 147 88, 142 83, 120 80 C 142 77, 147 72, 150 50 Z" fill="#FFFFFF"/>
  </svg>
  <div class="wordmark">aurora <em>visible</em></div>
  <h1>${title}</h1>
  <div class="sub">${subtitle}</div>
</body></html>`;
}

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT } });

  const cards: { file: string; title: string; subtitle: string }[] = [
    {
      file: 'home',
      title: 'Will you see the northern lights tonight?',
      subtitle: 'One honest score per destination — darkness, solar activity, clouds and moon.',
    },
    ...DESTINATIONS.map((d) => ({
      file: d.slug,
      title: `Northern lights in ${d.name}`,
      subtitle: 'Live visibility score tonight, and the best months from 30 years of records.',
    })),
  ];

  for (const card of cards) {
    await page.setContent(cardHtml(card.title, card.subtitle), { waitUntil: 'networkidle' });
    await page.screenshot({ path: `public/og/${card.file}.png` });
    console.log(`public/og/${card.file}.png`);
  }
  await browser.close();
}

main();
