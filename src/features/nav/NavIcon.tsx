import type { ReactNode } from 'react';

export type NavIconName = 'home' | 'destinations' | 'storm' | 'methodology' | 'faq' | 'about';

/** Thin line glyphs on a 24x24 grid, matching the guide's FactorIcon. */
const GLYPHS: Record<NavIconName, ReactNode> = {
  home: (
    <>
      <path d="M4 10.5 12 4l8 6.5" />
      <path d="M6 9v10.5h12V9" />
      <path d="M10 19.5V14h4v5.5" />
    </>
  ),
  // Map pin: where to go.
  destinations: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.25" />
    </>
  ),
  storm: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" />,
  // Dial with a needle: how the score is put together.
  methodology: (
    <>
      <path d="M4.5 17a8 8 0 1 1 15 0" />
      <path d="m12 14 3.5-4.5" />
      <circle cx="12" cy="14" r="1.25" />
    </>
  ),
  faq: (
    <>
      <path d="M20 11.5a7.5 7.5 0 0 1-11.2 6.5L4 19.5l1.5-4.3A7.5 7.5 0 1 1 20 11.5Z" />
      <path d="M10.2 9.6a1.9 1.9 0 1 1 2.6 1.75c-.5.2-.8.65-.8 1.15v.5" />
      <path d="M12 15.5h.01" />
    </>
  ),
  about: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5M12 7.75h.01" />
    </>
  ),
};

interface NavIconProps {
  name: NavIconName;
}

export function NavIcon({ name }: NavIconProps) {
  return (
    <svg
      className="nav-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {GLYPHS[name]}
    </svg>
  );
}
