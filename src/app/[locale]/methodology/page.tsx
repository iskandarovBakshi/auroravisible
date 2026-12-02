import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { languageAlternates } from '@/features/seo/jsonLd';
import { isLocale, localeHref, type Locale } from '@/i18n';
import { MethodologyEn, META_EN } from '@/content/methodology/en';
import { MethodologyDe, META_DE } from '@/content/methodology/de';
import { MethodologyFr, META_FR } from '@/content/methodology/fr';
import { MethodologyEs, META_ES } from '@/content/methodology/es';
import { MethodologyRu, META_RU } from '@/content/methodology/ru';
import { MethodologyTr, META_TR } from '@/content/methodology/tr';
import { MethodologyAz, META_AZ } from '@/content/methodology/az';
import { MethodologyJa, META_JA } from '@/content/methodology/ja';
import { MethodologyZh, META_ZH } from '@/content/methodology/zh';
import { MethodologyAr, META_AR } from '@/content/methodology/ar';
import { MethodologyZhHant, META_ZH_HANT } from '@/content/methodology/zh-hant';
import { MethodologyKo, META_KO } from '@/content/methodology/ko';
import { MethodologyTh, META_TH } from '@/content/methodology/th';
import { MethodologyId, META_ID } from '@/content/methodology/id';
import { MethodologyHi, META_HI } from '@/content/methodology/hi';
import { MethodologyPt, META_PT } from '@/content/methodology/pt';
import { MethodologyIt, META_IT } from '@/content/methodology/it';
import { PageIllustration } from '@/features/illustration/PageIllustration';

export const dynamic = 'force-static';

interface PageProps {
  params: Promise<{ locale: string }>;
}

const CONTENT: Record<Locale, { meta: { title: string; description: string }; Body: () => React.ReactNode }> = {
  en: { meta: META_EN, Body: MethodologyEn },
  de: { meta: META_DE, Body: MethodologyDe },
  fr: { meta: META_FR, Body: MethodologyFr },
  es: { meta: META_ES, Body: MethodologyEs },
  ru: { meta: META_RU, Body: MethodologyRu },
  tr: { meta: META_TR, Body: MethodologyTr },
  az: { meta: META_AZ, Body: MethodologyAz },
  ja: { meta: META_JA, Body: MethodologyJa },
  zh: { meta: META_ZH, Body: MethodologyZh },
  ar: { meta: META_AR, Body: MethodologyAr },
  'zh-Hant': { meta: META_ZH_HANT, Body: MethodologyZhHant },
  ko: { meta: META_KO, Body: MethodologyKo },
  th: { meta: META_TH, Body: MethodologyTh },
  id: { meta: META_ID, Body: MethodologyId },
  hi: { meta: META_HI, Body: MethodologyHi },
  pt: { meta: META_PT, Body: MethodologyPt },
  it: { meta: META_IT, Body: MethodologyIt },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = CONTENT[locale];
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: localeHref(locale, '/methodology'),
      languages: languageAlternates('/methodology'),
    },
  };
}

export default async function MethodologyPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { Body } = CONTENT[locale];
  return (
    <>
      <PageIllustration scene="methodology" />
      <Body />
    </>
  );
}
