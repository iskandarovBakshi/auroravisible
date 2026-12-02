import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { languageAlternates } from '@/features/seo/jsonLd';
import { isLocale, localeHref, type Locale } from '@/i18n';
import { TermsEn, META_EN } from '@/content/terms/en';
import { TermsDe, META_DE } from '@/content/terms/de';
import { TermsFr, META_FR } from '@/content/terms/fr';
import { TermsEs, META_ES } from '@/content/terms/es';
import { TermsRu, META_RU } from '@/content/terms/ru';
import { TermsTr, META_TR } from '@/content/terms/tr';
import { TermsAz, META_AZ } from '@/content/terms/az';
import { TermsJa, META_JA } from '@/content/terms/ja';
import { TermsZh, META_ZH } from '@/content/terms/zh';
import { TermsAr, META_AR } from '@/content/terms/ar';
import { TermsZhHant, META_ZH_HANT } from '@/content/terms/zh-hant';
import { TermsKo, META_KO } from '@/content/terms/ko';
import { TermsTh, META_TH } from '@/content/terms/th';
import { TermsId, META_ID } from '@/content/terms/id';
import { TermsHi, META_HI } from '@/content/terms/hi';
import { TermsPt, META_PT } from '@/content/terms/pt';
import { TermsIt, META_IT } from '@/content/terms/it';
import { PageIllustration } from '@/features/illustration/PageIllustration';

export const dynamic = 'force-static';

interface PageProps {
  params: Promise<{ locale: string }>;
}

const CONTENT: Record<Locale, { meta: { title: string; description: string }; Body: () => React.ReactNode }> = {
  en: { meta: META_EN, Body: TermsEn },
  de: { meta: META_DE, Body: TermsDe },
  fr: { meta: META_FR, Body: TermsFr },
  es: { meta: META_ES, Body: TermsEs },
  ru: { meta: META_RU, Body: TermsRu },
  tr: { meta: META_TR, Body: TermsTr },
  az: { meta: META_AZ, Body: TermsAz },
  ja: { meta: META_JA, Body: TermsJa },
  zh: { meta: META_ZH, Body: TermsZh },
  ar: { meta: META_AR, Body: TermsAr },
  'zh-Hant': { meta: META_ZH_HANT, Body: TermsZhHant },
  ko: { meta: META_KO, Body: TermsKo },
  th: { meta: META_TH, Body: TermsTh },
  id: { meta: META_ID, Body: TermsId },
  hi: { meta: META_HI, Body: TermsHi },
  pt: { meta: META_PT, Body: TermsPt },
  it: { meta: META_IT, Body: TermsIt },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = CONTENT[locale];
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: localeHref(locale, '/terms'),
      languages: languageAlternates('/terms'),
    },
  };
}

export default async function TermsPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { Body } = CONTENT[locale];
  return (
    <>
      <PageIllustration scene="legal" />
      <Body />
    </>
  );
}
