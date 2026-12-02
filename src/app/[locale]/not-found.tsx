'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DEFAULT_LOCALE, isLocale, localeHref, type Locale } from '@/i18n/locales';
import { NOT_FOUND_COPY } from '@/i18n/notFoundCopy';

/**
 * not-found boundaries get no params, and request APIs like headers()
 * would opt every page in the [locale] tree out of static rendering
 * (each request then re-renders on the Worker and blows Cloudflare's
 * subrequest cap). A client component reads the locale from the
 * browser pathname instead, keeping the whole tree static.
 */
export default function NotFound() {
  const first = (usePathname() ?? '/').split('/')[1];
  const locale: Locale = isLocale(first) ? first : DEFAULT_LOCALE;
  const m = NOT_FOUND_COPY[locale];
  return (
    <section>
      <h1>{m.title}</h1>
      <p>
        {m.body.pre}
        <Link href={localeHref(locale, '/')}>{m.body.link}</Link>
        {m.body.post}
      </p>
    </section>
  );
}
