import type { ReactNode } from 'react';
import type { FactorName } from '@/lib/types';

/** Thin line glyphs (SF Symbols-like) drawn on a 24x24 grid. */
const GLYPHS: Record<FactorName, ReactNode> = {
  sky: <path d="M7 18h10.5a3.75 3.75 0 0 0 .6-7.45A6 6 0 0 0 6.4 10.6 3.75 3.75 0 0 0 7 18Z" />,
  // Sun sitting on the horizon: twilight that never turns to night.
  darkness: (
    <>
      <path d="M3 17h18" />
      <path d="M7 17a5 5 0 0 1 10 0" />
      <path d="M12 6.5v2M5.8 9.8l1.4 1.4M18.2 9.8l-1.4 1.4M8 21h8" />
    </>
  ),
  // Quiet sun: solid disc, rays faded.
  geomagnetic: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path
        d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"
        opacity="0.4"
      />
    </>
  ),
  moon: <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />,
};

interface FactorIconProps {
  factor: FactorName;
}

export function FactorIcon({ factor }: FactorIconProps) {
  return (
    <svg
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
      {GLYPHS[factor]}
    </svg>
  );
}
