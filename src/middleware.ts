import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_LOCALE, SHIPPED_LOCALES } from '@/i18n/locales';

const NON_DEFAULT = SHIPPED_LOCALES.filter((l) => l !== DEFAULT_LOCALE);
const WWW_PREFIX = 'www.';

/**
 * Locale routing: non-default locales live under /de/..., the default
 * locale keeps its historical unprefixed URLs and is internally
 * rewritten to /en/... so one [locale] tree serves everything.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // www serves the same pages; send it to the apex so Google sees one copy
  const host = request.headers.get('host') ?? request.nextUrl.host;
  if (host.startsWith(WWW_PREFIX)) {
    const url = request.nextUrl.clone();
    url.host = host.slice(WWW_PREFIX.length);
    url.port = '';
    return NextResponse.redirect(url, 308);
  }
  const first = pathname.split('/')[1];
  if ((NON_DEFAULT as string[]).includes(first)) {
    return NextResponse.next();
  }
  // /en/... must not be reachable directly (duplicate content)
  if (first === DEFAULT_LOCALE) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || '/';
    return NextResponse.redirect(url, 308);
  }
  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip static files, Next internals, and metadata routes
  matcher: ['/((?!_next|og/|icons/|.*\\..*).*)'],
};
