/**
 * Render PWA/app icons from the brand mark via Playwright.
 * Outputs: public/icons/icon-{192,512}.png (rounded tile),
 * public/icons/maskable-{192,512}.png (full-bleed, safe-zone centered),
 * src/app/apple-icon.png (180, full-bleed — iOS rounds it itself).
 * Run manually: pnpm exec tsx scripts/build-app-icons.ts
 */
import { chromium } from '@playwright/test';

const MARK = `
  <g transform="translate(SIZE_HALF SIZE_MARKY) scale(SCALE) translate(-150 -110)">
    <path d="M30 150 C 70 120, 110 165, 150 135 S 230 90, 270 120 C 250 150, 210 150, 170 170 S 80 175, 30 150 Z" fill="#6B4FE0" opacity="0.75"/>
    <path d="M150 70 C 180 50, 220 60, 260 95 C 240 125, 200 125, 165 110 C 150 100, 140 85, 150 70 Z" fill="#FF4FB0" opacity="0.9"/>
    <path d="M35 140 C 75 115, 105 150, 145 125 S 215 100, 265 120 C 240 140, 200 138, 160 150 S 80 160, 35 140 Z" fill="#4EE6A5" opacity="0.95"/>
    <path d="M150 40 C 154 68, 160 74, 188 78 C 160 82, 154 88, 150 116 C 146 88, 140 82, 112 78 C 140 74, 146 68, 150 40 Z" fill="#FFFFFF"/>
  </g>`;

function iconHtml(size: number, rounded: boolean, markScale: number): string {
  const radius = rounded ? Math.round(size * 0.22) : 0;
  const scale = (size / 300) * markScale;
  const mark = MARK.replace('SIZE_HALF', String(size / 2))
    .replace('SIZE_MARKY', String(size * 0.56))
    .replace('SCALE', String(scale));
  return `<!doctype html><meta charset="utf-8"><style>body{margin:0}</style>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
  <rect width="${size}" height="${size}" rx="${radius}" fill="#10112A"/>${mark}
</svg>`;
}

async function main() {
  const browser = await chromium.launch();
  const jobs: { path: string; size: number; rounded: boolean; markScale: number }[] = [
    { path: 'public/icons/icon-192.png', size: 192, rounded: true, markScale: 1.5 },
    { path: 'public/icons/icon-512.png', size: 512, rounded: true, markScale: 1.5 },
    // maskable: full-bleed, mark within the ~80% safe zone
    { path: 'public/icons/maskable-192.png', size: 192, rounded: false, markScale: 1.15 },
    { path: 'public/icons/maskable-512.png', size: 512, rounded: false, markScale: 1.15 },
    { path: 'src/app/apple-icon.png', size: 180, rounded: false, markScale: 1.4 },
  ];
  for (const job of jobs) {
    const page = await browser.newPage({ viewport: { width: job.size, height: job.size } });
    await page.setContent(iconHtml(job.size, job.rounded, job.markScale));
    await page.screenshot({ path: job.path, omitBackground: true });
    await page.close();
    console.log(job.path);
  }
  await browser.close();
}

main();
