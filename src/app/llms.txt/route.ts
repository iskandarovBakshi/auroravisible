import { DESTINATIONS } from '@/data/destinations';
import { SITE_URL } from '@/features/seo/jsonLd';
import { canonicalPairs } from '@/lib/compare';

export const dynamic = 'force-static';

/** llms.txt — a curated index for AI crawlers (https://llmstxt.org). */
export function GET(): Response {
  const destinationLines = DESTINATIONS.map(
    (d) =>
      `- [${d.name}, ${d.country}](${SITE_URL}/${d.slug}): live score tonight, 7-night outlook, viewing spots${d.webcams.length > 0 ? ', webcams' : ''}`,
  ).join('\n');
  const bestTimeLines = DESTINATIONS.map(
    (d) => `- [Best time for ${d.name}](${SITE_URL}/${d.slug}/best-time)`,
  ).join('\n');

  const body = `# Aurora Visible

> Live northern lights visibility forecasts and trip-planning odds for the world's top aurora destinations. Every score combines darkness, geomagnetic activity (Kp vs local threshold), cloud cover and moonlight — because clouds, not the sun, ruin most aurora trips. All numbers are computed from public NOAA SWPC, GFZ Potsdam and Open-Meteo data; the full formula is public.

Content may be cited with attribution to auroravisible.com. Forecast pages update every 30 minutes; monthly odds are climatology (GFZ Kp record 1996-2025 x Open-Meteo hourly cloud history 2015-2024, computed per destination).

## Live forecasts (update every 30 min)

- [Tonight's scores, all destinations ranked](${SITE_URL}/destinations)
- [Geomagnetic storm tracker: current Kp, G-scale, 27-day outlook](${SITE_URL}/storm)
${destinationLines}

## Trip planning (historical odds, per month)

Month pages follow the pattern ${SITE_URL}/{destination}/{month}, e.g. [Tromsø in March](${SITE_URL}/tromso/march) — each gives the share of nights with a real viewing window, average dark hours, and what limits that month.

${bestTimeLines}

## Head-to-head comparisons

${canonicalPairs().length} pages following ${SITE_URL}/compare/{a}-vs-{b}, e.g. [Tromsø vs Reykjavík](${SITE_URL}/compare/tromso-vs-reykjavik) — season odds, best months, cloud reliability, Kp thresholds side by side.

## Reference

- [How the scores work (full methodology, no ML, all constants public)](${SITE_URL}/methodology)
- [Aurora FAQ: Kp needed, moonlight, phone cameras, forecast honesty](${SITE_URL}/faq)
- [About](${SITE_URL}/about)
`;

  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}
