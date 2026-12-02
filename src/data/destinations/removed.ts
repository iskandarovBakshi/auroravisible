// Imported by next.config.ts: keep imports relative (no `@/` alias) and
// free of anything heavier than plain constants.
import { DEFAULT_LOCALE, SHIPPED_LOCALES } from '../../i18n/locales';
import { MONTH_SLUGS } from '../../lib/months';
import { DESTINATIONS } from './index';

const DESTINATIONS_HUB_PATH = '/destinations';

/** Destinations dropped from the site, mapped to where their traffic goes. */
export const REMOVED_DESTINATIONS: Readonly<Record<string, string>> = {
  kiruna: '/abisko',
  senja: '/tromso',
  alta: '/tromso',
  murmansk: '/tromso',
  churchill: '/yellowknife',
  iqaluit: '/yellowknife',
  'scottish-highlands': DESTINATIONS_HUB_PATH,
};

export interface PermanentRedirect {
  source: string;
  destination: string;
  permanent: true;
}

const MONTH_PARAM = `:month(${MONTH_SLUGS.join('|')})`;
const LOCALE_PARAM = `:locale(${SHIPPED_LOCALES.filter((l) => l !== DEFAULT_LOCALE).join('|')})`;
/** The surviving side of a compare pair: only a live destination slug. */
const LIVE_DESTINATION_PARAM = `:other(${DESTINATIONS.map((d) => d.slug).join('|')})`;

function redirect(source: string, destination: string): PermanentRedirect {
  return { source, destination, permanent: true };
}

/** Unprefixed rules for one removed slug: the page, its sub-pages, compare pairs with live slugs. */
function rulesFor(slug: string, target: string): PermanentRedirect[] {
  const isHub = target === DESTINATIONS_HUB_PATH;
  // The hub has no sub-pages, so sub-paths of a hub-bound slug land on the hub itself
  const targetSubPath = (path: string) => (isHub ? DESTINATIONS_HUB_PATH : `${target}${path}`);
  return [
    redirect(`/${slug}`, target),
    redirect(`/${slug}/best-time`, targetSubPath('/best-time')),
    redirect(`/${slug}/${MONTH_PARAM}`, targetSubPath('/:month')),
    // A pair with a removed slug goes to the other (surviving) destination
    redirect(`/compare/${slug}-vs-${LIVE_DESTINATION_PARAM}`, '/:other'),
    redirect(`/compare/${LIVE_DESTINATION_PARAM}-vs-${slug}`, '/:other'),
  ];
}

/** Pairs where both slugs are removed go straight to the first slug's target (one hop). */
function removedPairRules(): PermanentRedirect[] {
  const removed = Object.entries(REMOVED_DESTINATIONS);
  return removed.flatMap(([first, target]) =>
    removed
      .filter(([second]) => second !== first)
      .map(([second]) => redirect(`/compare/${first}-vs-${second}`, target)),
  );
}

function withLocalePrefix(rule: PermanentRedirect): PermanentRedirect {
  return {
    ...rule,
    source: `/${LOCALE_PARAM}${rule.source}`,
    destination: `/:locale${rule.destination}`,
  };
}

/** Permanent redirects for every removed destination, with and without a locale prefix. */
export function removedDestinationRedirects(): PermanentRedirect[] {
  const unprefixed = [
    ...Object.entries(REMOVED_DESTINATIONS).flatMap(([slug, target]) => rulesFor(slug, target)),
    ...removedPairRules(),
  ];
  return [...unprefixed, ...unprefixed.map(withLocalePrefix)];
}
