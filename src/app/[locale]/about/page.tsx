import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { languageAlternates } from '@/features/seo/jsonLd';
import { isLocale, localeHref, type Locale } from '@/i18n';
import { AboutEn, META_EN } from '@/content/about/en';
import { AboutDe, META_DE } from '@/content/about/de';
import { AboutFr, META_FR } from '@/content/about/fr';
import { AboutEs, META_ES } from '@/content/about/es';
import { AboutRu, META_RU } from '@/content/about/ru';
import { AboutTr, META_TR } from '@/content/about/tr';
import { AboutAz, META_AZ } from '@/content/about/az';
import { AboutJa, META_JA } from '@/content/about/ja';
import { AboutZh, META_ZH } from '@/content/about/zh';
import { AboutAr, META_AR } from '@/content/about/ar';
import { AboutZhHant, META_ZH_HANT } from '@/content/about/zh-hant';
import { AboutKo, META_KO } from '@/content/about/ko';
import { AboutTh, META_TH } from '@/content/about/th';
import { AboutId, META_ID } from '@/content/about/id';
import { AboutHi, META_HI } from '@/content/about/hi';
import { AboutPt, META_PT } from '@/content/about/pt';
import { AboutIt, META_IT } from '@/content/about/it';
import { PageIllustration } from '@/features/illustration/PageIllustration';

export const dynamic = 'force-static';

interface PageProps {
  params: Promise<{ locale: string }>;
}

const CONTENT: Record<Locale, { meta: { title: string; description: string }; Body: () => React.ReactNode }> = {
  en: { meta: META_EN, Body: AboutEn },
  de: { meta: META_DE, Body: AboutDe },
  fr: { meta: META_FR, Body: AboutFr },
  es: { meta: META_ES, Body: AboutEs },
  ru: { meta: META_RU, Body: AboutRu },
  tr: { meta: META_TR, Body: AboutTr },
  az: { meta: META_AZ, Body: AboutAz },
  ja: { meta: META_JA, Body: AboutJa },
  zh: { meta: META_ZH, Body: AboutZh },
  ar: { meta: META_AR, Body: AboutAr },
  'zh-Hant': { meta: META_ZH_HANT, Body: AboutZhHant },
  ko: { meta: META_KO, Body: AboutKo },
  th: { meta: META_TH, Body: AboutTh },
  id: { meta: META_ID, Body: AboutId },
  hi: { meta: META_HI, Body: AboutHi },
  pt: { meta: META_PT, Body: AboutPt },
  it: { meta: META_IT, Body: AboutIt },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = CONTENT[locale];
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: localeHref(locale, '/about'),
      languages: languageAlternates('/about'),
    },
  };
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { Body } = CONTENT[locale];
  return (
    <>
      <PageIllustration scene="about" />
      <Body />
    </>
  );
}
