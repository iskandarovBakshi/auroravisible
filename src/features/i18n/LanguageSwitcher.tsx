'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import {
  LOCALE_META,
  SWITCHER_LOCALES,
  localeHref,
  unprefixedPath,
  type Locale,
} from '@/i18n/locales';
import styles from './LanguageSwitcher.module.css';

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
}

/** Header dropdown linking to the same page in every shipped locale. */
/** Compact header label; "ZH-HANT" is too long for a 320px header. */
function shortName(locale: Locale): string {
  return locale === 'zh-Hant' ? '繁體' : LOCALE_META[locale].tag.toUpperCase();
}

export function LanguageSwitcher({ locale, label }: LanguageSwitcherProps) {
  const path = unprefixedPath(usePathname() ?? '/');
  const detailsRef = useRef<HTMLDetailsElement>(null);

  // <details> has no light-dismiss: close on outside pointerdown and Escape.
  useEffect(() => {
    const closeOnOutsidePress = (event: PointerEvent) => {
      const details = detailsRef.current;
      if (details?.open && event.target instanceof Node && !details.contains(event.target)) {
        details.removeAttribute('open');
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') detailsRef.current?.removeAttribute('open');
    };
    document.addEventListener('pointerdown', closeOnOutsidePress);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePress);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  return (
    <details ref={detailsRef} className={styles.switcher}>
      <summary aria-label={`${label}: ${LOCALE_META[locale].name}`}>
        {/* A globe reads as "language" in every script; the native name says which. */}
        <svg
          aria-hidden="true"
          className={styles.globe}
          viewBox="0 0 24 24"
          width="1em"
          height="1em"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="8.5" />
          <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.1 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.1-3.6-8.5S9.6 5.8 12 3.5Z" />
        </svg>
        <span className={styles.nameFull}>{LOCALE_META[locale].name}</span>
        <span className={styles.nameShort}>{shortName(locale)}</span>
        <span aria-hidden="true" className={styles.caret}>
          ▾
        </span>
      </summary>
      <nav
        aria-label={label}
        className={styles.menu}
        onClick={() => detailsRef.current?.removeAttribute('open')}
      >
        {SWITCHER_LOCALES.map((l) => (
          <Link
            key={l}
            href={localeHref(l, path)}
            hrefLang={LOCALE_META[l].tag}
            className={l === locale ? styles.current : undefined}
            aria-current={l === locale ? 'true' : undefined}
          >
            {LOCALE_META[l].name}
          </Link>
        ))}
      </nav>
    </details>
  );
}
