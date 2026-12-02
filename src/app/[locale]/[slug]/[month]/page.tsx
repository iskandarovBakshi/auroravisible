import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DESTINATIONS, getDestination } from '@/data/destinations';
import { monthlyOddsFor, ODDS_META } from '@/lib/odds/monthlyOdds';
import { describeMonth } from '@/lib/odds/monthCopy';
import {
  MONTH_SLUGS,
  monthFromSlug,
  monthName,
  monthSlug,
  nextMonth,
  prevMonth,
} from '@/lib/months';
import { MonthlyOddsChart } from '@/features/best-time/MonthlyOddsChart';
import {
  breadcrumbJsonLd,
  faqItemsJsonLd,
  jsonLdString,
  languageAlternates,
} from '@/features/seo/jsonLd';
import { monthPageFaq } from '@/lib/seo/pageFaq';
import { isIndexableMonth, isViewableMonth } from '@/lib/compare';
import { localeRobots } from '@/features/seo/robots';
import { LOCALE_META, getMessages, isLocale, localeHref, type Locale } from '@/i18n';
import styles from './month.module.css';
import { PageIllustration } from '@/features/illustration/PageIllustration';
import { isSceneId } from '@/features/illustration/scenes';
import { monthTint } from '@/features/illustration/sky';

export const dynamic = 'force-static';

interface PageProps {
  params: Promise<{ locale: string; slug: string; month: string }>;
}

export function generateStaticParams() {
  return DESTINATIONS.flatMap((d) => MONTH_SLUGS.map((month) => ({ slug: d.slug, month })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug, month: monthParam } = await params;
  if (!isLocale(locale)) return {};
  const destination = getDestination(slug);
  const month = monthFromSlug(monthParam);
  if (!destination || !month) return {};
  const m = getMessages(locale);
  const tag = LOCALE_META[locale].intl;
  const odds = monthlyOddsFor(destination.slug)?.[month - 1];
  const oddsPart =
    odds && odds.odds > 0 ? m.meta.monthOddsPart(odds.odds) : m.meta.monthOddsFallback;
  const title = m.meta.monthTitle(destination.name, monthName(month, tag), oddsPart);
  const description = m.meta.monthDescription(
    destination.name,
    monthName(month, tag),
    ODDS_META.kpYears[0],
    ODDS_META.kpYears[1],
  );
  return {
    title,
    description,
    robots: localeRobots(locale, isIndexableMonth(destination.slug, month - 1)),
    alternates: {
      canonical: localeHref(locale, `/${destination.slug}/${monthParam}`),
      languages: languageAlternates(`/${destination.slug}/${monthParam}`),
    },
    openGraph: {
      title,
      description,
      images: [{ url: `/og/${destination.slug}.png`, width: 1200, height: 630 }],
    },
  };
}

export default async function MonthPage({ params }: PageProps) {
  const { locale: rawLocale, slug, month: monthParam } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const destination = getDestination(slug);
  const month = monthFromSlug(monthParam);
  const allOdds = destination ? monthlyOddsFor(destination.slug) : null;
  if (!destination || !month || !allOdds) notFound();

  const m = getMessages(locale);
  const tag = LOCALE_META[locale].intl;
  const href = (path: string) => localeHref(locale, path);
  const monthOdds = allOdds[month - 1];
  const name = monthName(month, tag);
  const description = describeMonth(monthOdds, destination.name, name, m.monthCopy);

  const elsewhere = DESTINATIONS.filter((d) => d.slug !== destination.slug)
    .map((d) => ({ destination: d, odds: monthlyOddsFor(d.slug)?.[month - 1] }))
    .filter((e) => e.odds !== undefined)
    .sort((a, b) => (b.odds?.odds ?? 0) - (a.odds?.odds ?? 0));

  const faq = monthPageFaq(
    {
      destinationName: destination.name,
      monthLabel: name,
      answerParts: [description.headline, ...description.paragraphs.slice(0, 1)],
      elsewhere: elsewhere
        .filter((e) => isViewableMonth(e.odds!))
        .map((e) => ({ name: e.destination.name, odds: e.odds!.odds })),
    },
    m.pageFaq,
    tag,
  );

  const stats = [
    { value: `${monthOdds.odds}%`, label: m.monthPage.statWindow },
    { value: `${Math.round(monthOdds.avgDarkHours)} h`, label: m.monthPage.statDark },
    { value: `${Math.round(monthOdds.pKp * 100)}%`, label: m.monthPage.statKp },
    { value: `${Math.round(monthOdds.pClear * 100)}%`, label: m.monthPage.statClear },
  ];
  const sources = m.monthPage.sourcesLine(
    ODDS_META.kpYears[0],
    ODDS_META.kpYears[1],
    ODDS_META.cloudYears[0],
    ODDS_META.cloudYears[1],
    destination.name,
  );

  return (
    <>
      {isSceneId(destination.slug) && (
        <PageIllustration scene={destination.slug} {...monthTint(monthOdds)} />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: 'Home', path: href('/') },
              { name: destination.name, path: href(`/${destination.slug}`) },
              { name, path: href(`/${destination.slug}/${monthParam}`) },
            ]),
            faqItemsJsonLd(faq),
          ),
        }}
      />
      <section aria-labelledby="month-heading">
        <h1 id="month-heading">{m.monthPage.h1(destination.name, name)}</h1>
        <p className={styles.verdict}>{description.headline}</p>
        <div className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
        {description.paragraphs.map((text) => (
          <p key={text.slice(0, 32)}>{text}</p>
        ))}
        <p>
          {sources.pre}
          <Link href={href('/methodology')}>{sources.methodologyLink}</Link>
          {sources.mid}
          <Link href={href(`/${destination.slug}`)}>
            {sources.forecastLink(destination.name)}
          </Link>
          {sources.post}
        </p>
      </section>

      <section aria-labelledby="year-heading">
        <h2 id="year-heading">{m.monthPage.yearHeading(name)}</h2>
        <MonthlyOddsChart
          odds={allOdds}
          locale={locale}
          linkBase={`/${destination.slug}`}
          highlightMonth={month}
        />
        <p className={styles.monthNav}>
          <Link href={href(`/${destination.slug}/${monthSlug(prevMonth(month))}`)}>
            {m.monthPage.prevNext(monthName(prevMonth(month), tag), destination.name)}
          </Link>
          {' · '}
          <Link href={href(`/${destination.slug}/${monthSlug(nextMonth(month))}`)}>
            {m.monthPage.prevNext(monthName(nextMonth(month), tag), destination.name)}
          </Link>
          {' · '}
          <Link href={href(`/${destination.slug}/best-time`)}>{m.monthPage.fullYearOverview}</Link>
        </p>
      </section>

      <section aria-labelledby="elsewhere-heading">
        <h2 id="elsewhere-heading">{m.monthPage.elsewhereHeading(name)}</h2>
        <ul className={styles.elsewhere}>
          {elsewhere.map(({ destination: d, odds: o }) => (
            <li key={d.slug}>
              <Link href={href(`/${d.slug}/${monthParam}`)}>{d.name}</Link>{' '}
              <span className={styles.elsewhereOdds}>
                {o!.avgDarkHours < 0.25 ? m.monthPage.midnightSun : m.monthPage.pctOfNights(o!.odds)}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
