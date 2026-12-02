import { TOUR_CARDS } from '@/data/tourCards';
import { withAffiliate } from '@/lib/affiliates';
import { SHOW_TOURS } from '@/lib/config';
import styles from './TourCards.module.css';

interface TourCardsProps {
  /** Tightens outer spacing when the row lives inside another section. */
  compact?: boolean;
}

/** Sitewide curated tour-card row; renders nothing while unconfigured. */
// NOTE: card copy is English-only until tours relaunch (SHOW_TOURS off).
export function TourCards({ compact = false }: TourCardsProps) {
  if (!SHOW_TOURS || TOUR_CARDS.length === 0) return null;
  return (
    <section
      aria-labelledby="tour-cards-heading"
      style={compact ? { marginBlock: 'var(--space-8) 0' } : undefined}
    >
      <h2 id="tour-cards-heading" className={styles.heading}>
        Ready to Chase the Northern Lights?
      </h2>
      <ul className={styles.row}>
        {TOUR_CARDS.map((card) => (
          <li key={card.url} className={styles.item}>
            <a
              href={withAffiliate(card.url, card.provider)}
              target="_blank"
              rel="noopener sponsored"
              className={`${styles.card} ${styles[card.accent]}`}
            >
              <span className={styles.iconTile} aria-hidden="true">
                {card.icon}
              </span>
              <span className={styles.text}>
                <span className={styles.title}>{card.title}</span>
                <span className={styles.subtitle}>{card.subtitle}</span>
              </span>
              <span className={styles.chevron} aria-hidden="true">
                ›
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
