import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DESTINATIONS } from '@/data/destinations';
import { currentTime } from '@/lib/clock';
import { gScaleFor } from '@/lib/storm';
import { STORM_KP, dayTense, parseStormDate, visibilityAt } from '@/lib/stormNights';
import { loadStormNight, recentStormDays } from '@/features/storm/stormNightData';
import { StormNightList } from '@/features/storm/StormNightList';
import { dateLabel, formatKp } from '@/features/storm/format';
import { breadcrumbJsonLd, jsonLdString, languageAlternates } from '@/features/seo/jsonLd';
import { localeRobots } from '@/features/seo/robots';
import { LOCALE_META, getMessages, isLocale, localeHref, type Locale } from '@/i18n';
import { PageIllustration } from '@/features/illustration/PageIllustration';
import styles from './stormNight.module.css';

export const revalidate = 1800;

/** Dates render on first request, then live in the ISR cache. */
export function generateStaticParams() {
  return [];
}

interface PageProps {
  params: Promise<{ locale: string; date: string }>;
}

const OTHER_NIGHTS = 6;
const KP_SCALE_MAX = 9;

function blockLabel(timeUtc: string, tag: string): string {
  return new Date(timeUtc).toLocaleTimeString(tag, {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, date: rawDate } = await params;
  if (!isLocale(locale)) return {};
  const now = currentTime();
  const date = parseStormDate(rawDate, now);
  if (!date) return {};
  const night = await loadStormNight(date, now);
  if (!night) return {};
  const m = getMessages(locale);
  const label = dateLabel(date, LOCALE_META[locale].intl);
  const kp = formatKp(night.maxKp);
  const title = m.stormNight.title(kp, label);
  const description = m.stormNight.description(kp, gScaleFor(night.maxKp).level, label);
  const path = `/storm/${date}`;
  return {
    title,
    description,
    // Quiet days stay reachable from links but out of the index
    robots: localeRobots(locale, night.maxKp >= STORM_KP),
    alternates: {
      canonical: localeHref(locale, path),
      languages: languageAlternates(path),
    },
    openGraph: {
      title,
      description,
      images: [{ url: `/og/storm/${date}`, width: 1200, height: 630, alt: title }],
    },
  };
}

export default async function StormNightPage({ params }: PageProps) {
  const { locale: rawLocale, date: rawDate } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const now = currentTime();
  const date = parseStormDate(rawDate, now);
  if (!date) notFound();
  const [night, archive] = await Promise.all([loadStormNight(date, now), recentStormDays(now)]);
  if (!night) notFound();

  const m = getMessages(locale);
  const t = m.stormNight;
  const tag = LOCALE_META[locale].intl;
  const href = (path: string) => localeHref(locale, path);
  const label = dateLabel(date, tag);
  const kp = formatKp(night.maxKp);
  const g = gScaleFor(night.maxKp);
  const tense = dayTense(date, now);
  const h1 =
    tense === 'past' ? t.h1Past(kp, label) : tense === 'today' ? t.h1Today(kp) : t.h1Upcoming(kp, label);
  const reach = visibilityAt(night.maxKp, DESTINATIONS);
  const others = archive.filter((d) => d.dateUtc !== date).slice(0, OTHER_NIGHTS);

  return (
    <>
      <PageIllustration scene="storm" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: 'Home', path: href('/') },
              { name: m.storm.navLabel, path: href('/storm') },
              { name: label, path: href(`/storm/${date}`) },
            ]),
          ),
        }}
      />
      <section aria-labelledby="night-heading" className={styles.hero} data-level={g.level}>
        <p className={styles.kpBig}>
          Kp {kp}
          <span className={styles.level}>
            {g.level !== 'G0' ? `${g.level} · ${m.storm.gNames[g.level]}` : m.storm.gNames.G0}
          </span>
        </p>
        <h1 id="night-heading">{h1}</h1>
        <p>
          {night.maxKp < STORM_KP ? `${t.quietLead} ` : ''}
          {night.hasForecast ? t.leadForecast : t.leadMeasured}
        </p>
      </section>

      <section aria-labelledby="timeline-heading">
        <h2 id="timeline-heading">{t.timelineHeading}</h2>
        <ol className={styles.timeline}>
          {night.entries.map((e) => (
            <li
              key={e.timeUtc}
              className={styles.block}
              data-storm={e.kp >= STORM_KP || undefined}
              data-forecast={e.kind !== 'observed' || undefined}
            >
              <span
                className={styles.bar}
                style={{ '--fill': e.kp / KP_SCALE_MAX } as React.CSSProperties}
                aria-hidden="true"
              />
              <span className={styles.blockKp}>{formatKp(e.kp)}</span>
              <span className={styles.blockTime}>
                {blockLabel(e.timeUtc, tag)}
                {e.kind !== 'observed' && <span className={styles.forecastTag}> · {t.forecastTag}</span>}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="reach-heading">
        <h2 id="reach-heading">{t.reachHeading}</h2>
        <ul className={styles.reachList}>
          {reach.map(({ place, reach: r }) => (
            <li key={place.slug} className={styles.reachItem} data-reach={r}>
              <Link href={href(`/${place.slug}`)}>
                {place.flag} {place.name}
              </Link>
              <span className={styles.reachBadge}>{t.reach[r]}</span>
              <span className={styles.needs}>{t.needsKp(place.kpThreshold)}</span>
            </li>
          ))}
        </ul>
        <p className={styles.note}>{t.reachNote}</p>
        <p>
          <Link href={href('/storm')}>{t.liveLink}</Link>
        </p>
      </section>

      {others.length > 0 && (
        <section aria-labelledby="others-heading">
          <h2 id="others-heading">{t.archiveHeading}</h2>
          <StormNightList days={others} locale={locale} />
        </section>
      )}
    </>
  );
}
