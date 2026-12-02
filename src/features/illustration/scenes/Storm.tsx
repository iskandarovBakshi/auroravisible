import { Horizon } from './Horizon';
import type { LandscapeProps } from './types';

const SUN = { cx: 1180, cy: -40, r: 118 };

/** The sun throws a coronal mass ejection; the sky answers in magenta. */
export function Storm({ id }: LandscapeProps) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-sun`}>
          <stop offset="0.6" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#ff8a3d" />
        </radialGradient>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
      </defs>
      <circle {...SUN} r={SUN.r + 30} fill="#ff8a3d" opacity="0.35" filter={`url(#${id}-glow)`} />
      <circle {...SUN} fill={`url(#${id}-sun)`} />
      <g fill="none" stroke="#e87bb8" strokeLinecap="round">
        <path d="M1040 40 C 900 60, 760 30, 620 70" strokeWidth="3" opacity="0.7" />
        <path d="M1060 70 C 920 110, 760 80, 560 130" strokeWidth="2" opacity="0.35" strokeDasharray="10 12" />
        <path d="M1090 92 C 980 150, 820 140, 680 170" strokeWidth="2" opacity="0.25" />
      </g>
      <Horizon />
    </>
  );
}
