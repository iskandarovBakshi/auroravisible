import type { Metadata } from 'next';
import { LiveRefresh } from '@/features/live/LiveRefresh';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DESTINATIONS, getDestination } from '@/data/destinations';
import { getDestinationForecast } from '@/lib/forecast';
import { nightSpan } from '@/lib/score/window';
import { VerdictPanel } from '@/features/verdict/VerdictPanel';
import { ScoreGuide } from '@/features/guide/ScoreGuide';
import { MultiDayStrip } from '@/features/forecast/MultiDayStrip';
import { WeatherCard } from '@/features/forecast/WeatherCard';
import { SourceBanner } from '@/features/forecast/SourceBanner';
import {
  Faq,
  TourLinks,
  ViewspotList,
  WebcamLinks,
} from '@/features/destination/DestinationSections';
import sectionStyles from '@/features/destination/DestinationSections.module.css';
import { CompareLinks } from '@/features/compare/CompareLinks';
import { MonthlyOddsChart } from '@/features/best-time/MonthlyOddsChart';
import { monthlyOddsFor } from '@/lib/odds/monthlyOdds';
import { TourCards } from '@/features/tours/TourCards';
import {
  breadcrumbJsonLd,
  faqJsonLd,
  jsonLdString,
  languageAlternates,
  placeJsonLd,
} from '@/features/seo/jsonLd';
import { SHOW_TOURS } from '@/lib/config';
import { getMessages, isLocale, localeHref, type Locale } from '@/i18n';
import { localizeDestination } from '@/data/destinations/i18n';
import { PageIllustration } from '@/features/illustration/PageIllustration';
import { isSceneId } from '@/features/illustration/scenes';
import { tonightIntensity } from '@/features/illustration/sky';
import { SkyMap } from '@/features/maps/SkyMap';
import { buildSkyMap, loadSkyMapSource } from '@/features/maps/skyMapData';

export const revalidate = 1800;

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const destination = getDestination(slug);
  if (!destination) return {};
  const m = getMessages(locale);
  return {
    title: m.meta.destTitle(destination.name),
    description: m.meta.destDescription(destination.name, destination.country),
    alternates: {
      canonical: localeHref(locale, `/${destination.slug}`),
      languages: languageAlternates(`/${destination.slug}`),
    },
    openGraph: {
      title: m.meta.destTitle(destination.name),
      description: m.meta.destDescription(destination.name, destination.country),
      images: [{ url: `/og/${destination.slug}.png`, width: 1200, height: 630 }],
    },
  };
}

export default async function DestinationPage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const base = getDestination(slug);
  if (!base) notFound();
  const destination = localizeDestination(base, locale);
  const m = getMessages(locale);
  const href = (path: string) => localeHref(locale, path);

  const [forecast, skySource] = await Promise.all([
    getDestinationForecast(destination),
    loadSkyMapSource(destination),
  ]);
  const { tonight } = forecast;
  const skyMap = buildSkyMap(destination, skySource, tonight);
  const weekNote = m.dest.weekNote(destination.name);
  const odds = monthlyOddsFor(destination.slug);

  return (
    <>
      <LiveRefresh />
      {isSceneId(destination.slug) && (
        <PageIllustration scene={destination.slug} intensity={tonightIntensity(tonight?.score)} />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: 'Home', path: href('/') },
              { name: destination.name, path: href(`/${destination.slug}`) },
            ]),
            placeJsonLd(destination),
            faqJsonLd(destination),
          ),
        }}
      />
      <SourceBanner sources={forecast.sources} locale={locale} />
      {tonight ? (
        <>
          <VerdictPanel
            destinationName={destination.name}
            flag={destination.flag}
            night={tonight}
            timezone={destination.timezone}
            updatedUtc={forecast.updatedUtc}
            locale={locale}
          />
          <ScoreGuide locale={locale} night={tonight} />
        </>
      ) : (
        <section>
          <h1>{m.dest.noForecastTitle(destination.name)}</h1>
          <p>{m.dest.noForecastBody}</p>
        </section>
      )}

      <TourCards />

      <section aria-labelledby="week-heading">
        <h2 id="week-heading">{m.dest.weekHeading}</h2>
        <MultiDayStrip nights={forecast.nights} timezone={destination.timezone} locale={locale} />
        <p style={{ marginTop: 'var(--space-4)' }}>
          {weekNote.pre}
          <Link href={href(`/${destination.slug}/best-time`)}>{weekNote.link}</Link>
          {weekNote.post}
        </p>
      </section>

      {odds && (
        <section aria-labelledby="best-time-heading">
          <h2 id="best-time-heading">{m.bestTime.title(destination.name)}</h2>
          <MonthlyOddsChart odds={odds} locale={locale} linkBase={`/${destination.slug}`} />
          <p className={sectionStyles.fullYear}>
            <Link href={href(`/${destination.slug}/best-time`)}>{m.monthPage.fullYearOverview}</Link>{' '}
            →
          </p>
        </section>
      )}

      <section aria-labelledby="compare-heading">
        <h2 id="compare-heading">{m.dest.compareHeading(destination.name)}</h2>
        <CompareLinks destination={destination} locale={locale} />
      </section>

      {forecast.weatherHours.length > 0 && (
        <section aria-labelledby="conditions-heading">
          <h2 id="conditions-heading">{m.dest.conditionsHeading}</h2>
          <WeatherCard
            weatherHours={forecast.weatherHours}
            nowUtc={forecast.updatedUtc}
            locale={locale}
            cloudHours={forecast.cloudHours}
            timezone={destination.timezone}
            night={tonight ? nightSpan(tonight) : null}
            imperial={destination.flag === '🇺🇸'}
          />
        </section>
      )}

      {skyMap && (
        <section aria-labelledby="sky-map-heading">
          <h2 id="sky-map-heading">{m.maps.skyHeading(destination.name)}</h2>
          <p>{m.maps.skyIntro}</p>
          <SkyMap
            data={skyMap}
            strings={{
              aria: m.maps.skyAria(destination.name),
              slider: m.maps.sliderLabel,
              clear: m.maps.legendClear,
              overcast: m.maps.legendOvercast,
              credit: m.maps.skyCredit,
            }}
          />
        </section>
      )}

      <section aria-labelledby="spots-heading">
        <h2 id="spots-heading">{m.dest.spotsHeading}</h2>
        <ViewspotList
          destination={destination}
          tonightLines={skyMap?.spots.map((s) =>
            s.meanPct !== null && s.clearestLocal ? m.maps.spotTonight(s.meanPct, s.clearestLocal) : null,
          )}
        />
      </section>

      {destination.webcams.length > 0 && (
        <section aria-labelledby="webcams-heading">
          <h2 id="webcams-heading">{m.dest.webcamsHeading}</h2>
          <p>{m.dest.webcamsIntro(destination.name)}</p>
          <WebcamLinks destination={destination} />
        </section>
      )}

      {SHOW_TOURS && destination.tours.length > 0 && (
        <section aria-labelledby="tours-heading">
          <h2 id="tours-heading">{m.dest.toursHeading}</h2>
          <p>{m.dest.toursIntro}</p>
          <TourLinks destination={destination} />
        </section>
      )}

      <section aria-labelledby="faq-heading">
        <h2 id="faq-heading">{m.dest.faqHeading}</h2>
        <Faq destination={destination} />
      </section>
    </>
  );
}
