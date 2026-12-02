import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  breadcrumbJsonLd,
  faqItemsJsonLd,
  jsonLdString,
  languageAlternates,
} from '@/features/seo/jsonLd';
import { getMessages, isLocale, localeHref, type Locale } from '@/i18n';
import { PageIllustration } from '@/features/illustration/PageIllustration';

export const dynamic = 'force-static';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = getMessages(locale);
  return {
    title: m.faqPage.title,
    description: m.faqPage.description,
    alternates: {
      canonical: localeHref(locale, '/faq'),
      languages: languageAlternates('/faq'),
    },
  };
}

export default async function FaqPage({ params }: PageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const m = getMessages(locale);

  return (
    <>
      <PageIllustration scene="faq" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: 'Home', path: localeHref(locale, '/') },
              { name: 'FAQ', path: localeHref(locale, '/faq') },
            ]),
            faqItemsJsonLd(m.faqPage.items),
          ),
        }}
      />
      <section aria-labelledby="faq-heading">
        <h1 id="faq-heading">{m.faqPage.h1}</h1>
        <p>
          {m.faqPage.intro.pre}
          <Link href={localeHref(locale, '/destinations')}>{m.faqPage.intro.link}</Link>
          {m.faqPage.intro.post}
        </p>
        {m.faqPage.items.map((item) => (
          <div key={item.q}>
            <h2>{item.q}</h2>
            <p>{item.a}</p>
          </div>
        ))}
      </section>
    </>
  );
}
