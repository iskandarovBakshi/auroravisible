'use client';

import { usePathname } from 'next/navigation';
import { localeHref, unprefixedPath, type Locale } from '@/i18n/locales';
import { NavIcon, type NavIconName } from './NavIcon';
import { HoverPrefetchLink } from './HoverPrefetchLink';
import { isCurrent } from './isCurrent';

export type SiteNavLabels = Record<NavIconName, string>;
/** Short words under the mobile tab icons; About lives in the footer there. */
export type SiteNavTabs = Record<Exclude<NavIconName, 'about'>, string>;

const ITEMS: readonly { path: string; icon: NavIconName }[] = [
  { path: '/', icon: 'home' },
  { path: '/destinations', icon: 'destinations' },
  { path: '/storm', icon: 'storm' },
  { path: '/methodology', icon: 'methodology' },
  { path: '/faq', icon: 'faq' },
  { path: '/about', icon: 'about' },
];

interface SiteNavProps {
  locale: Locale;
  labels: SiteNavLabels;
  tabs: SiteNavTabs;
  /** Destination slugs, so their pages light up the Destinations tab. */
  destinationSlugs: readonly string[];
}

/** Main navigation: header links on desktop, bottom tab bar on mobile. */
export function SiteNav({ locale, labels, tabs, destinationSlugs }: SiteNavProps) {
  const path = unprefixedPath(usePathname() ?? '/');

  return (
    <nav className="site-nav" aria-label="Main navigation">
      {ITEMS.map(({ path: itemPath, icon }) => (
        <HoverPrefetchLink
          key={itemPath}
          href={localeHref(locale, itemPath)}
          aria-current={isCurrent(path, itemPath, destinationSlugs) ? 'page' : undefined}
          className={icon === 'about' ? 'nav-desktop-only' : undefined}
        >
          <NavIcon name={icon} />
          <span className="nav-label">{labels[icon]}</span>
          {icon !== 'about' && <span className="nav-tab-label">{tabs[icon]}</span>}
        </HoverPrefetchLink>
      ))}
    </nav>
  );
}
