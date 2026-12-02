import type { Metadata } from 'next';
import { LiveRefresh } from '@/features/live/LiveRefresh';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getKpForecast, getOutlook, getOvation } from '@/lib/sources/fetchers';
import { AuroraOvalMap } from '@/features/maps/AuroraOvalMap';
import { SplitRow, SplitSubtitle } from '@/features/layout/SplitRow';
import { tonightCloudPct } from '@/lib/maps/skyFrames';
import { getDestinationForecast } from '@/lib/forecast';
import { DESTINATIONS } from '@/data/destinations';
import { upcomingOutlook } from '@/lib/sources/outlook27';
import { currentTime } from '@/lib/clock';
import { currentKp, dailyMaxKp, gScaleFor, type GLevel } from '@/lib/storm';
import { OutlookChart } from '@/features/storm/OutlookChart';
import { StormNightList } from '@/features/storm/StormNightList';
import { recentStormDays } from '@/features/storm/stormNightData';
import { STORM_KP } from '@/lib/stormNights';
import {
  breadcrumbJsonLd,
  faqItemsJsonLd,
  jsonLdString,
  languageAlternates,
} from '@/features/seo/jsonLd';
import { LOCALE_META, getMessages, isLocale, localeHref, type Locale } from '@/i18n';
import styles from './storm.module.css';
import { PageIllustration } from '@/features/illustration/PageIllustration';

export const revalidate = 1800;

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = getMessages(locale);
  return {
    title: m.storm.title,
    description: m.storm.description,
    alternates: {
      canonical: localeHref(locale, '/storm'),
      languages: languageAlternates('/storm'),
    },

    openGraph: {
      title: m.storm.title,
      description: m.storm.description,
      images: [{ url: `/og/storm/${currentTime().toISOString().slice(0, 10)}`, width: 1200, height: 630 }],
    },
  };
}

const KP_TONES: [number, string][] = [
  [7, 'var(--storm)'],
  [5, 'var(--aurora)'],
  [0, 'var(--ice-dim)'],
];

const toneForKp = (kp: number) => KP_TONES.find(([min]) => kp >= min)![1];

/** Storm nights listed in the /storm archive section. */
const ARCHIVE_LIST_COUNT = 12;

const SCALE_LEVELS: GLevel[] = ['G1', 'G2', 'G3', 'G4', 'G5'];
const KP_MIN: Record<GLevel, number> = { G0: 0, G1: 5, G2: 6, G3: 7, G4: 8, G5: 9 };

export default async function StormPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const m = getMessages(locale);
  const tag = LOCALE_META[locale].intl;
  const href = (path: string) => localeHref(locale, path);

  const dayLabel = (dateUtc: string): string =>
    new Date(`${dateUtc}T12:00:00Z`).toLocaleDateString(tag, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    });

  const now = new Date();
  const [kpEntries, fullOutlook, stormNights, ovation, forecasts] = await Promise.all([
    getKpForecast(),
    getOutlook(),
    recentStormDays(currentTime()),
    getOvation(),
    Promise.all(DESTINATIONS.map((d) => getDestinationForecast(d))),
  ]);
  const ovalMarkers = DESTINATIONS.map((destination, i) => ({
    ...destination,
    cloudPct: tonightCloudPct(forecasts[i].cloudHours, forecasts[i].tonight),
  }));
  const outlook = fullOutlook ? upcomingOutlook(fullOutlook, currentTime()) : null;
  const nowKp = kpEntries ? currentKp(kpEntries, now) : null;
  const level = nowKp ? gScaleFor(nowKp.kp) : null;
  const next3 = kpEntries ? dailyMaxKp(kpEntries, now, 3) : [];
  const stormToday = next3[0] && next3[0].maxKp >= STORM_KP ? next3[0] : null;
  const yes = level && level.level !== 'G0' ? m.storm.yesHeadline(level.level, m.storm.gNames[level.level]) : null;

  return (
    <>
      <LiveRefresh />
      <PageIllustration scene="storm" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: 'Home', path: href('/') },
              { name: m.storm.navLabel, path: href('/storm') },
            ]),
            faqItemsJsonLd(m.storm.faq),
          ),
        }}
      />
      <section aria-labelledby="storm-heading">
        <div
          className={styles.hero}
          style={{ '--tone': toneForKp(nowKp?.kp ?? 0) } as React.CSSProperties}
        >
          <div className={styles.kpNow}>
            <span className={styles.kpValue}>
              {nowKp ? `Kp ${nowKp.kp.toFixed(1)}` : 'Kp —'}
            </span>
            <span className={styles.kpLabel}>
              {nowKp ? m.storm.kpNow(nowKp.kind) : m.storm.feedDown}
            </span>
          </div>
          <div className={styles.verdict}>
            <h1 id="storm-heading">
              {yes ? (
                <>
                  {yes.pre}
                  <span className={styles.levelName}>{yes.levelText}</span>
                  {yes.post}
                </>
              ) : nowKp ? (
                m.storm.noHeadline
              ) : (
                m.storm.unknownHeadline
              )}
            </h1>
            <p>{yes ? m.storm.yesPara : nowKp ? m.storm.noPara : m.banner.kpDown}</p>
            {stormToday && (
              <p>
                <Link href={href(`/storm/${stormToday.dateUtc}`)} className={styles.tonightLink}>
                  {m.stormNight.tonightLink(stormToday.maxKp.toFixed(1))}
                </Link>
              </p>
            )}
            <p>
              <Link href={href('/destinations')}>{m.storm.allScoresLink(DESTINATIONS.length)}</Link>
            </p>
          </div>
        </div>
      </section>

      {next3.length > 0 && (
        <section aria-labelledby="days-heading">
          <h2 id="days-heading">{m.storm.next3Heading}</h2>
          <ol className={styles.days}>
            {next3.map((day) => {
              const g = gScaleFor(day.maxKp);
              const explain = m.storm.dayExplain(
                g.level,
                m.storm.gNames[g.level],
                m.storm.gMeanings[g.level],
              );
              return (
                <li
                  key={day.dateUtc}
                  className={styles.day}
                  style={{ '--tone': toneForKp(day.maxKp) } as React.CSSProperties}
                  tabIndex={0}
                  aria-label={m.storm.dayAria(dayLabel(day.dateUtc), day.maxKp.toFixed(1), explain)}
                >
                  <span className={styles.tip} aria-hidden="true">
                    {explain}
                  </span>
                  <span className={styles.dayDate}>{dayLabel(day.dateUtc)}</span>
                  <span className={styles.dayKp}>
                    Kp {day.maxKp.toFixed(1)} · {g.level}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <SplitRow>
        {ovation && (
          <section aria-labelledby="oval-heading">
            <h2 id="oval-heading">{m.maps.ovalHeading}</h2>
            <SplitSubtitle>{m.maps.ovalSubtitle}</SplitSubtitle>
            <AuroraOvalMap ovation={ovation} markers={ovalMarkers} locale={locale} />
          </section>
        )}
        {outlook && outlook.length > 0 && (
          <section aria-labelledby="outlook-heading">
            <h2 id="outlook-heading">{m.storm.outlookHeading}</h2>
            <OutlookChart outlook={outlook} locale={locale} stacked />
          </section>
        )}
      </SplitRow>

      {stormNights.length > 0 && (
        <section aria-labelledby="archive-heading">
          <h2 id="archive-heading">{m.stormNight.archiveHeading}</h2>
          <p>{m.stormNight.archiveNote}</p>
          <StormNightList days={stormNights.slice(0, ARCHIVE_LIST_COUNT)} locale={locale} />
        </section>
      )}

      <section aria-labelledby="scale-heading">
        <h2 id="scale-heading">{m.storm.scaleHeading}</h2>
        <div className={styles.scaleScroll}>
          <table className={styles.scaleTable}>
            <thead>
              <tr>
                <th scope="col">{m.storm.scaleCols.level}</th>
                <th scope="col">{m.storm.scaleCols.kp}</th>
                <th scope="col">{m.storm.scaleCols.meaning}</th>
              </tr>
            </thead>
            <tbody>
              {SCALE_LEVELS.map((g) => (
                <tr key={g} className={level?.level === g ? styles.active : undefined}>
                  <td>
                    {g} — {m.storm.gNames[g]}
                  </td>
                  <td>{KP_MIN[g]}+</td>
                  <td>{m.storm.gMeanings[g]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="storm-faq-heading">
        <h2 id="storm-faq-heading">{m.storm.faqHeading}</h2>
        {m.storm.faq.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
        <p>
          {m.storm.methodologyLine.pre}
          <Link href={href('/methodology')}>{m.storm.methodologyLine.link}</Link>
          {m.storm.methodologyLine.post}
        </p>
      </section>
    </>
  );
}
