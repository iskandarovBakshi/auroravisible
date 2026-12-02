import { DESTINATIONS } from '@/data/destinations';
import { getMessages, localeHref, type Locale } from '@/i18n';
import { HoverPrefetchLink } from './HoverPrefetchLink';
import styles from './FooterDestinations.module.css';

interface FooterDestinationsProps {
  locale: Locale;
}

/** Site-wide links to every destination's best-time page. */
export function FooterDestinations({ locale }: FooterDestinationsProps) {
  const m = getMessages(locale);
  const href = (path: string) => localeHref(locale, path);

  return (
    <nav aria-labelledby="footer-best-time-heading" className={styles.nav}>
      <h2 id="footer-best-time-heading" className={styles.heading}>
        {m.ui.footerBestTimeHeading}
      </h2>
      <ul className={styles.list}>
        {DESTINATIONS.map((destination) => (
          <li key={destination.slug}>
            <HoverPrefetchLink href={href(`/${destination.slug}/best-time`)}>
              {destination.name}
            </HoverPrefetchLink>
          </li>
        ))}
        <li>
          <HoverPrefetchLink href={href('/destinations')}>
            {m.ui.footerAllDestinations}
          </HoverPrefetchLink>
        </li>
      </ul>
    </nav>
  );
}
