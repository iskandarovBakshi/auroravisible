import Link from 'next/link';
import type { Destination, NightScore } from '@/lib/types';
import { limitingCopy, scoreColor } from '@/features/verdict/tone';
import { localHour } from '@/lib/time';
import { BoardCarousel } from './BoardCarousel';
import { bestWindowCopy } from './bestWindow';
import { countryLabel } from './countryLabel';
import { ScoreBadge } from '@/features/verdict/ScoreBadge';
import { bandColor, getScoreGuideCopy, guideBandFor } from '@/features/guide/guideBands';
import { LOCALE_META, getMessages, localeHref, type Locale } from '@/i18n';
import styles from './DestinationBoard.module.css';

export interface BoardEntry {
  destination: Destination;
  tonight: NightScore | null;
}

function rowCopy(
  tonight: NightScore | null,
  timezone: string,
  locale: Locale,
): string {
  const m = getMessages(locale);
  if (!tonight) return m.board.unavailable;
  return (
    bestWindowCopy(tonight, timezone, m, LOCALE_META[locale].intl) ??
    limitingCopy(tonight.limitingFactor, tonight.score, m)
  );
}

interface DestinationBoardProps {
  entries: BoardEntry[];
  locale: Locale;
  /** Show only the first N rows. */
  limit?: number;
  /** Below 640px, show every row in a swipe carousel; `limit` then applies to wider screens only. */
  mobileCarousel?: boolean;
}

/** The action word for a score ("Head out", "Stay ready"), tinted by band. */
function Verdict({ score, locale }: { score: number; locale: Locale }) {
  const band = guideBandFor(score);
  return (
    <span
      className={styles.verdict}
      style={{ '--tone': bandColor(band) } as React.CSSProperties}
      data-testid="board-verdict"
    >
      {getScoreGuideCopy(locale).bands[band].title}
    </span>
  );
}

function rowClass(index: number, limit: number): string {
  const classes = [styles.row];
  if (index === 0) classes.push(styles.lead);
  if (index >= limit) classes.push(styles.beyondLimit);
  return classes.join(' ');
}

/** The departures board: destinations in popularity order, each with tonight's score. */
export function DestinationBoard({
  entries,
  locale,
  limit = entries.length,
  mobileCarousel = false,
}: DestinationBoardProps) {
  const m = getMessages(locale);
  const shown = entries.slice(0, mobileCarousel ? entries.length : limit);
  const board = (
    <ol className={styles.board}>
      {shown.map(({ destination, tonight }, index) => (
        <li key={destination.slug} className={rowClass(index, limit)}>
          <Link href={localeHref(locale, `/${destination.slug}`)} className={styles.link}>
            <span className={styles.eyebrow}>
              <span>
                {destination.flag} {countryLabel(destination, locale)}
              </span>
              {index === 0 && <span className={styles.tag}>{m.board.mostVisited}</span>}
            </span>
            <span className={styles.name}>{destination.name}</span>
            <span className={styles.score}>
              <ScoreBadge score={tonight?.score ?? null} compact={index !== 0} />
              {tonight && <Verdict score={tonight.score} locale={locale} />}
            </span>
            <span className={styles.reason}>
              {rowCopy(tonight, destination.timezone, locale)}
            </span>
            <span className={styles.blocks} aria-hidden="true" dir="ltr">
              {(tonight?.blocks ?? []).map((block) => (
                <span key={block.startUtc} className={styles.blockCol}>
                  <span
                    className={styles.blockTile}
                    style={
                      {
                        '--tone': scoreColor(block.score),
                        '--h': String(block.score / 10),
                      } as React.CSSProperties
                    }
                  />
                  <span className={styles.blockHour}>
                    {String(localHour(block.startUtc, destination.timezone)).padStart(2, '0')}:00
                  </span>
                </span>
              ))}
            </span>
            <span className={styles.chevron} aria-hidden="true">
              ›
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
  if (!mobileCarousel) return board;
  return (
    <BoardCarousel count={shown.length} labels={{ prev: m.board.prev, next: m.board.next }}>
      {board}
    </BoardCarousel>
  );
}
