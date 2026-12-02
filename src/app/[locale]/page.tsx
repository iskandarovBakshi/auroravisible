import type { Metadata } from 'next';
import { LiveRefresh } from '@/features/live/LiveRefresh';
import { DESTINATIONS } from '@/data/destinations';
import { getDestinationForecast } from '@/lib/forecast';
import { getOutlook, getOvation } from '@/lib/sources/fetchers';
import { AuroraOvalMap } from '@/features/maps/AuroraOvalMap';
import { SplitRow, SplitSubtitle } from '@/features/layout/SplitRow';
import { tonightCloudPct } from '@/lib/maps/skyFrames';
import { upcomingOutlook } from '@/lib/sources/outlook27';
import { currentTime } from '@/lib/clock';
import { DestinationBoard } from '@/features/home/DestinationBoard';
import { BestMonthGrid } from '@/features/home/BestMonthGrid';
import { TourCards } from '@/features/tours/TourCards';
import { OutlookChart } from '@/features/storm/OutlookChart';
import { SourceBanner } from '@/features/forecast/SourceBanner';
import { jsonLdString, websiteJsonLd, languageAlternates } from '@/features/seo/jsonLd';
import { getMessages, isLocale, localeHref, type Locale } from '@/i18n';
import { notFound } from 'next/navigation';
import { PageIllustration } from '@/features/illustration/PageIllustration';
import { ScoreGuide } from '@/features/guide/ScoreGuide';

export const revalidate = 1800;

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    alternates: {
      canonical: localeHref(locale, '/'),
      languages: languageAlternates('/'),
    },
  };
}

export default async function HomePage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const m = getMessages(locale);
  const href = (path: string) => localeHref(locale, path);

  const [fullOutlook, ovation] = await Promise.all([getOutlook(), getOvation()]);
  const outlook = fullOutlook ? upcomingOutlook(fullOutlook, currentTime()) : null;
  const forecasts = await Promise.all(
    DESTINATIONS.map(async (destination) => ({
      destination,
      forecast: await getDestinationForecast(destination),
    })),
  );
  const entries = forecasts.map(({ destination, forecast }) => ({
    destination,
    tonight: forecast.tonight,
  }));
  const health = forecasts[0].forecast.sources;
  const ovalMarkers = forecasts.map(({ destination, forecast }) => ({
    ...destination,
    cloudPct: tonightCloudPct(forecast.cloudHours, forecast.tonight),
  }));

  return (
    <>
      <LiveRefresh />
      <PageIllustration scene="home" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(websiteJsonLd()) }}
      />
      <section aria-labelledby="tonight-heading">
        <h1 id="tonight-heading">{m.home.title}</h1>
        <p>{m.home.intro}</p>
        <SourceBanner sources={health} locale={locale} />
        <div id="destinations">
          <DestinationBoard entries={entries} locale={locale} limit={7} mobileCarousel />
        </div>
        <p style={{ marginTop: 'var(--space-4)' }}>
          <a href={href('/destinations')}>{m.home.allDestinations(entries.length)}</a>
        </p>
        <ScoreGuide locale={locale} />
        <TourCards compact />
      </section>
      <section aria-labelledby="planning-heading">
        <h2 id="planning-heading">{m.home.bookHeading}</h2>
        <p>{m.home.bookIntro}</p>
        <BestMonthGrid locale={locale} />
        <p style={{ marginTop: 'var(--space-6)' }}>
          {m.home.compareLine.pre}
          <a href={href('/compare/tromso-vs-reykjavik')}>Tromsø vs Reykjavík</a>
          {m.home.compareLine.mid}
          <a href={href('/compare/yellowknife-vs-fairbanks')}>Yellowknife vs Fairbanks</a>
          {m.home.compareLine.post}
        </p>
      </section>
      <SplitRow>
        {ovation && (
          <section aria-labelledby="oval-heading">
            <h2 id="oval-heading">{m.maps.ovalHeading}</h2>
            <SplitSubtitle>{m.maps.ovalSubtitle}</SplitSubtitle>
            <AuroraOvalMap ovation={ovation} markers={ovalMarkers} locale={locale} />
          </section>
        )}
        {outlook && outlook.length > 0 && (
          <section aria-labelledby="space-weather-heading">
            <h2 id="space-weather-heading">{m.home.outlookHeading}</h2>
            <OutlookChart outlook={outlook} locale={locale} stacked />
          </section>
        )}
      </SplitRow>
      <section aria-labelledby="faq-teaser-heading">
        <h2 id="faq-teaser-heading">{m.home.faqHeading}</h2>
        {[m.faqPage.items[1], m.faqPage.items[0], m.faqPage.items[6]].map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
        <p>
          {m.home.faqMore.pre}
          <a href={href('/faq')}>{m.home.faqMore.link}</a>.
        </p>
      </section>
    </>
  );
}
