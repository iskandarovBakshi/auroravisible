import type { Destination, Tour } from '@/lib/types';
import { withAffiliate } from '@/lib/affiliates';
import styles from './DestinationSections.module.css';

const PROVIDER_LABELS: Record<Tour['provider'], string> = {
  getyourguide: 'GetYourGuide',
  viator: 'Viator',
  klook: 'Klook',
};

interface ViewspotListProps {
  destination: Destination;
  /** Per spot, in order: tonight's cloud summary. Present = numbered to match the sky map. */
  tonightLines?: (string | null)[];
}

export function ViewspotList({ destination, tonightLines }: ViewspotListProps) {
  const numbered = tonightLines !== undefined;
  return (
    <ul className={styles.spots}>
      {destination.viewspots.map((spot, i) => (
        <li key={spot.name} className={styles.spot}>
          <h3>
            {numbered && <span className={styles.spotNum}>{i + 1}</span>}
            {spot.name}
          </h3>
          {tonightLines?.[i] && <p className={styles.tonight}>{tonightLines[i]}</p>}
          <p>{spot.description}</p>
          {spot.travelTime && <p className={styles.travel}>{spot.travelTime}</p>}
        </li>
      ))}
    </ul>
  );
}

export function WebcamLinks({ destination }: { destination: Destination }) {
  const embeds = destination.webcams.filter((cam) => cam.youtubeId);
  const links = destination.webcams.filter((cam) => !cam.youtubeId);
  return (
    <div className={styles.webcams}>
      {embeds.length > 0 && (
        <ul className={styles.embedGrid}>
          {embeds.map((cam) => (
            <li key={cam.url} className={styles.embed}>
              <iframe
                className={styles.player}
                src={`https://www.youtube-nocookie.com/embed/${cam.youtubeId}`}
                title={cam.name}
                loading="lazy"
                allow="encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
              <a href={cam.url} target="_blank" rel="noopener" className={styles.embedCaption}>
                {cam.name}
              </a>
            </li>
          ))}
        </ul>
      )}
      {links.length > 0 && (
        <ul className={styles.linkList}>
          {links.map((cam) => (
            <li key={cam.url}>
              <a href={cam.url} target="_blank" rel="noopener">
                {cam.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function TourLinks({ destination }: { destination: Destination }) {
  return (
    <ul className={styles.tourList}>
      {destination.tours.map((tour) => (
        <li key={tour.url} className={styles.tour}>
          <a href={withAffiliate(tour.url, tour.provider)} target="_blank" rel="noopener sponsored">
            <span>{tour.title}</span>
            <span className={styles.provider}>{PROVIDER_LABELS[tour.provider]}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Faq({ destination }: { destination: Destination }) {
  return (
    <div className={styles.faq}>
      {destination.faq.map((item) => (
        <div key={item.q}>
          <h3>{item.q}</h3>
          <p>{item.a}</p>
        </div>
      ))}
    </div>
  );
}
