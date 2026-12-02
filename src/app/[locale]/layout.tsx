import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import './globals.css';
import { TOURS_VISIBLE } from '@/lib/config';
import { AuroraMark } from '@/features/brand/AuroraMark';
import { SiteNav } from '@/features/nav/SiteNav';
import { DESTINATIONS } from '@/data/destinations';
import { HoverPrefetchLink } from '@/features/nav/HoverPrefetchLink';
import { FooterDestinations } from '@/features/nav/FooterDestinations';
import { LanguageSwitcher } from '@/features/i18n/LanguageSwitcher';
import { SITE_NAME, SITE_URL } from '@/features/seo/jsonLd';
import { localeRobots } from '@/features/seo/robots';
import {
  LOCALE_META,
  SHIPPED_LOCALES,
  getMessages,
  isLocale,
  localeHref,
} from '@/i18n';

export const viewport = {
  themeColor: '#0f1426',
  viewportFit: 'cover',
};

interface LayoutParams {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return SHIPPED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = getMessages(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${m.meta.siteTitle} — ${SITE_NAME}`,
      template: `%s — ${SITE_NAME}`,
    },
    description: m.meta.siteDescription,
    robots: localeRobots(locale),
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: LOCALE_META[locale].tag,
      title: m.meta.siteTitle,
      description: m.meta.siteDescription,
      images: [{ url: '/og/home.png', width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: {
      card: 'summary_large_image',
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);
  const meta = LOCALE_META[locale];
  const href = (path: string) => localeHref(locale, path);

  return (
    <html lang={meta.tag} dir={meta.dir}>
      <body>
        <header className="page site-header">
          <HoverPrefetchLink href={href('/')} className="wordmark">
            <AuroraMark />
            <span>
              Aurora <em>Visible</em>
            </span>
          </HoverPrefetchLink>
          <SiteNav
            locale={locale}
            labels={{
              home: m.ui.navHome,
              destinations: m.ui.navDestinations,
              storm: m.ui.navStorm,
              methodology: m.ui.navMethodology,
              faq: m.ui.navFaq,
              about: m.ui.navAbout,
            }}
            tabs={m.ui.tabs}
            destinationSlugs={DESTINATIONS.map((d) => d.slug)}
          />
          <div className="site-tools">
            <LanguageSwitcher locale={locale} label={m.ui.languageSwitcher} />
          </div>
        </header>
        <main className="page">{children}</main>
        <footer className="page site-footer">
          <FooterDestinations locale={locale} />
          <p>
            {m.ui.footerCredits.spaceWeatherFrom}{' '}
            <a href="https://www.swpc.noaa.gov/" target="_blank" rel="noopener">
              NOAA SWPC
            </a>{' '}
            {m.ui.footerCredits.and}{' '}
            <a href="https://kp.gfz.de/" target="_blank" rel="noopener">
              GFZ Potsdam
            </a>
            . {m.ui.footerCredits.weatherBy}{' '}
            <a href="https://open-meteo.com/" target="_blank" rel="noopener">
              Open-Meteo
            </a>
            . {m.ui.footerCredits.tail}
          </p>
          {TOURS_VISIBLE && <p>{m.ui.footerCommission}</p>}
          <p className="footer-legal">
            <HoverPrefetchLink href={href('/about')}>{m.ui.navAbout}</HoverPrefetchLink>
            {' · '}
            <HoverPrefetchLink href={href('/privacy')}>{m.ui.navPrivacy}</HoverPrefetchLink>
            {' · '}
            <HoverPrefetchLink href={href('/terms')}>{m.ui.navTerms}</HoverPrefetchLink>
          </p>
          <p>
            <a
              className="trustpilot-btn"
              href="https://www.trustpilot.com/review/auroravisible.com"
              target="_blank"
              rel="noopener"
            >
              <span className="trustpilot-star" aria-hidden="true">
                ★
              </span>
              {m.ui.trustpilot}
            </a>
          </p>
        </footer>
        {/* Self-hosted Plausible CE (aurora-plausable repo). */}
        <Script
          async
          src="https://stats.auroravisible.com/js/pa-UhsGyQyUlsV4xfyqDClsW.js"
          strategy="afterInteractive"
        />
        <Script id="plausible-init" strategy="afterInteractive">
          {`window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};plausible.init()`}
        </Script>
      </body>
    </html>
  );
}

