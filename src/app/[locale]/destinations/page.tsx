import type { Metadata } from 'next';
import { LiveRefresh } from '@/features/live/LiveRefresh';
import { notFound } from 'next/navigation';
import { DESTINATIONS } from '@/data/destinations';
import { getDestinationForecast } from '@/lib/forecast';
import { DestinationBoard } from '@/features/home/DestinationBoard';
import { MonthMatrix } from '@/features/destinations/MonthMatrix';
import { SourceBanner } from '@/features/forecast/SourceBanner';
import { TourCards } from '@/features/tours/TourCards';
import { breadcrumbJsonLd, jsonLdString, languageAlternates } from '@/features/seo/jsonLd';
import { getMessages, isLocale, localeHref, type Locale } from '@/i18n';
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
    title: m.meta.destinationsTitle,
    description: m.meta.destinationsDescription,
    alternates: {
      canonical: localeHref(locale, '/destinations'),
      languages: languageAlternates('/destinations'),
    },
  };
}

export default async function DestinationsPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const m = getMessages(locale);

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

  return (
    <>
      <LiveRefresh />
      <PageIllustration scene="destinations" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: 'Home', path: localeHref(locale, '/') },
              { name: m.meta.destinationsTitle, path: localeHref(locale, '/destinations') },
            ]),
          ),
        }}
      />
      <section aria-labelledby="destinations-heading">
        <h1 id="destinations-heading">{m.destinations.title}</h1>
        <p>{m.destinations.intro(entries.length)}</p>
        <SourceBanner sources={forecasts[0].forecast.sources} locale={locale} />
        <DestinationBoard entries={entries} locale={locale} />
        <TourCards compact />
      </section>
      <MonthMatrix locale={locale} />
    </>
  );
}
