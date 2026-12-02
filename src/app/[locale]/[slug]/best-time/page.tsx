import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DESTINATIONS, getDestination } from '@/data/destinations';
import { monthlyOddsFor, ODDS_META } from '@/lib/odds/monthlyOdds';
import { MonthlyOddsChart } from '@/features/best-time/MonthlyOddsChart';
import { MonthNarrative } from '@/features/best-time/MonthNarrative';
import { CompareLinks } from '@/features/compare/CompareLinks';
import {
  breadcrumbJsonLd,
  faqItemsJsonLd,
  jsonLdString,
  languageAlternates,
} from '@/features/seo/jsonLd';
import { bestTimeFaq } from '@/lib/seo/pageFaq';
import { LOCALE_META, getMessages, isLocale, localeHref, type Locale } from '@/i18n';
import { PageIllustration } from '@/features/illustration/PageIllustration';
import { isSceneId } from '@/features/illustration/scenes';

export const dynamic = 'force-static';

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
  const year = new Date().getFullYear();
  return {
    title: m.meta.bestTimeTitle(destination.name, year),
    description: m.meta.bestTimeDescription(destination.name, ODDS_META.kpYears[0], ODDS_META.kpYears[1]),
    alternates: {
      canonical: localeHref(locale, `/${destination.slug}/best-time`),
      languages: languageAlternates(`/${destination.slug}/best-time`),
    },
    openGraph: {
      title: m.meta.bestTimeTitle(destination.name, year),
      description: m.meta.bestTimeDescription(destination.name, ODDS_META.kpYears[0], ODDS_META.kpYears[1]),
      images: [{ url: `/og/${destination.slug}.png`, width: 1200, height: 630 }],
    },
  };
}

export default async function BestTimePage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const destination = getDestination(slug);
  const odds = destination ? monthlyOddsFor(destination.slug) : null;
  if (!destination || !odds) notFound();
  const m = getMessages(locale);
  const href = (path: string) => localeHref(locale, path);
  const faq = bestTimeFaq(destination.name, odds, m.pageFaq, LOCALE_META[locale].intl);

  return (
    <>
      {isSceneId(destination.slug) && <PageIllustration scene={destination.slug} />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: 'Home', path: href('/') },
              { name: destination.name, path: href(`/${destination.slug}`) },
              { name: m.bestTime.title(destination.name), path: href(`/${destination.slug}/best-time`) },
            ]),
            ...(faq.length > 0 ? [faqItemsJsonLd(faq)] : []),
          ),
        }}
      />
      <section aria-labelledby="best-time-heading">
        <h1 id="best-time-heading">{m.bestTime.title(destination.name)}</h1>
        <p>
          {m.bestTime.intro(
            destination.name,
            ODDS_META.kpYears[0],
            ODDS_META.kpYears[1],
            ODDS_META.cloudYears[0],
            ODDS_META.cloudYears[1],
          )}
        </p>
        <MonthlyOddsChart odds={odds} locale={locale} linkBase={`/${destination.slug}`} />
      </section>
      <section aria-labelledby="narrative-heading">
        <h2 id="narrative-heading">{m.bestTime.howToRead}</h2>
        <MonthNarrative odds={odds} locale={locale} />
        <p>{m.bestTime.equinoxPara}</p>
        <p>
          {m.bestTime.backLine.pre}
          <Link href={href(`/${destination.slug}`)}>
            {m.bestTime.backLine.link(destination.name)}
          </Link>
          {m.bestTime.backLine.post}
        </p>
      </section>
      <section aria-labelledby="compare-heading">
        <h2 id="compare-heading">{m.dest.compareHeading(destination.name)}</h2>
        <CompareLinks destination={destination} locale={locale} />
      </section>
    </>
  );
}
