import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { languageAlternates } from '@/features/seo/jsonLd';
import { isLocale, localeHref, type Locale } from '@/i18n';
import { PrivacyEn, META_EN } from '@/content/privacy/en';
import { PrivacyDe, META_DE } from '@/content/privacy/de';
import { PrivacyFr, META_FR } from '@/content/privacy/fr';
import { PrivacyEs, META_ES } from '@/content/privacy/es';
import { PrivacyRu, META_RU } from '@/content/privacy/ru';
import { PrivacyTr, META_TR } from '@/content/privacy/tr';
import { PrivacyAz, META_AZ } from '@/content/privacy/az';
import { PrivacyJa, META_JA } from '@/content/privacy/ja';
import { PrivacyZh, META_ZH } from '@/content/privacy/zh';
import { PrivacyAr, META_AR } from '@/content/privacy/ar';
import { PrivacyZhHant, META_ZH_HANT } from '@/content/privacy/zh-hant';
import { PrivacyKo, META_KO } from '@/content/privacy/ko';
import { PrivacyTh, META_TH } from '@/content/privacy/th';
import { PrivacyId, META_ID } from '@/content/privacy/id';
import { PrivacyHi, META_HI } from '@/content/privacy/hi';
import { PrivacyPt, META_PT } from '@/content/privacy/pt';
import { PrivacyIt, META_IT } from '@/content/privacy/it';
import { PageIllustration } from '@/features/illustration/PageIllustration';

export const dynamic = 'force-static';

interface PageProps {
  params: Promise<{ locale: string }>;
}

const CONTENT: Record<Locale, { meta: { title: string; description: string }; Body: () => React.ReactNode }> = {
  en: { meta: META_EN, Body: PrivacyEn },
  de: { meta: META_DE, Body: PrivacyDe },
  fr: { meta: META_FR, Body: PrivacyFr },
  es: { meta: META_ES, Body: PrivacyEs },
  ru: { meta: META_RU, Body: PrivacyRu },
  tr: { meta: META_TR, Body: PrivacyTr },
  az: { meta: META_AZ, Body: PrivacyAz },
  ja: { meta: META_JA, Body: PrivacyJa },
  zh: { meta: META_ZH, Body: PrivacyZh },
  ar: { meta: META_AR, Body: PrivacyAr },
  'zh-Hant': { meta: META_ZH_HANT, Body: PrivacyZhHant },
  ko: { meta: META_KO, Body: PrivacyKo },
  th: { meta: META_TH, Body: PrivacyTh },
  id: { meta: META_ID, Body: PrivacyId },
  hi: { meta: META_HI, Body: PrivacyHi },
  pt: { meta: META_PT, Body: PrivacyPt },
  it: { meta: META_IT, Body: PrivacyIt },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = CONTENT[locale];
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: localeHref(locale, '/privacy'),
      languages: languageAlternates('/privacy'),
    },
  };
}

export default async function PrivacyPage({ params }: PageProps) {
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
