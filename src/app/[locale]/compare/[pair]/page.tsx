import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import {
  canonicalPairs,
  compareVerdict,
  isCanonicalOrder,
  pairSlug,
  parsePairSlug,
  seasonStats,
} from '@/lib/compare';
import { monthlyOddsFor } from '@/lib/odds/monthlyOdds';
import { CompareChart } from '@/features/compare/CompareChart';
import { CompareTable } from '@/features/compare/CompareTable';
import { CompareLinks } from '@/features/compare/CompareLinks';
import {
  breadcrumbJsonLd,
  faqItemsJsonLd,
  jsonLdString,
  languageAlternates,
} from '@/features/seo/jsonLd';
import { compareFaq } from '@/lib/seo/pageFaq';
import { LOCALE_META, getMessages, isLocale, localeHref, type Locale } from '@/i18n';
import { localizeDestination } from '@/data/destinations/i18n';
import styles from './compare.module.css';
import { PageIllustration } from '@/features/illustration/PageIllustration';

export const dynamic = 'force-static';

interface PageProps {
  params: Promise<{ locale: string; pair: string }>;
}

export function generateStaticParams() {
  return canonicalPairs().map(([a, b]) => ({ pair: pairSlug(a, b) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, pair } = await params;
  if (!isLocale(locale)) return {};
  const resolved = parsePairSlug(pair);
  if (!resolved || !isCanonicalOrder(resolved)) return {};
  const [a, b] = resolved;
  const m = getMessages(locale);
  const title = m.compare.title(a.name, b.name);
  return {
    title,
    description: m.meta.bestTimeDescription(a.name, 1996, 2025),
    alternates: {
      canonical: localeHref(locale, `/compare/${pair}`),
      languages: languageAlternates(`/compare/${pair}`),
    },
    openGraph: { title, images: [{ url: '/og/home.png', width: 1200, height: 630 }] },
  };
}

export default async function ComparePage({ params }: PageProps) {
  const { locale: rawLocale, pair } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const resolved = parsePairSlug(pair);
  if (!resolved) notFound();
  if (!isCanonicalOrder(resolved))
    permanentRedirect(localeHref(locale, `/compare/${pairSlug(resolved[1], resolved[0])}`));

  const m = getMessages(locale);
  const tag = LOCALE_META[locale].intl;
  const href = (path: string) => localeHref(locale, path);

  const sides = resolved.map((destination) => {
    const odds = monthlyOddsFor(destination.slug);
    if (!odds) notFound();
    return { destination: localizeDestination(destination, locale), odds, stats: seasonStats(odds) };
  });
  const [a, b] = sides;
  const verdict = compareVerdict(
    { name: a.destination.name, stats: a.stats },
    { name: b.destination.name, stats: b.stats },
    m.compare,
    tag,
  );

  return (
    <>
      <PageIllustration scene="compare" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: 'Home', path: href('/') },
              {
                name: `${a.destination.name} vs ${b.destination.name}`,
                path: href(`/compare/${pair}`),
              },
            ]),
            faqItemsJsonLd(
              compareFaq(a.destination.name, b.destination.name, verdict.summary, m.pageFaq),
            ),
          ),
        }}
      />
      <section aria-labelledby="compare-heading">
        <h1 id="compare-heading">{m.compare.h1(a.destination.name, b.destination.name)}</h1>
        <p className={styles.verdict}>{verdict.summary}</p>
        <CompareTable sides={sides} locale={locale} />
      </section>

      <section aria-labelledby="months-heading">
        <h2 id="months-heading">{m.compare.monthByMonth}</h2>
        <CompareChart sides={sides} locale={locale} />
      </section>

      <section aria-labelledby="character-heading">
        <h2 id="character-heading">{m.compare.twoTrips}</h2>
        <div className={styles.prose}>
          {sides.map(({ destination }) => (
            <div key={destination.slug}>
              <h3>
                <Link href={href(`/${destination.slug}`)}>{destination.name}</Link> —{' '}
                {destination.tagline}
              </h3>
              <p>{destination.intro}</p>
              <p className={styles.links}>
                <Link href={href(`/${destination.slug}`)}>{m.compare.tonightLink}</Link>
                {' · '}
                <Link href={href(`/${destination.slug}/best-time`)}>{m.compare.bestTimeLink}</Link>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="more-compare-heading">
        <h2 id="more-compare-heading">{m.compare.moreHeading}</h2>
        {sides.map(({ destination }, i) => (
          <div key={destination.slug}>
            <h3>{m.dest.compareHeading(destination.name)}</h3>
            <CompareLinks
              destination={destination}
              locale={locale}
              exclude={sides[1 - i].destination.slug}
            />
          </div>
        ))}
      </section>
    </>
  );
}
