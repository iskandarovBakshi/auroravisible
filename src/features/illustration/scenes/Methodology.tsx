import { Horizon } from './Horizon';
import type { LandscapeProps } from './types';

const GRID_Y = [70, 130, 190];

/** The four factors laid over one horizon: the moon, clouds, sun and darkness. */
export function Methodology({ id }: LandscapeProps) {
  return (
    <>
      <defs>
        <mask id={`${id}-moon`}>
          <circle cx="1060" cy="78" r="24" fill="#fff" />
          <circle cx="1072" cy="70" r="21" fill="#000" />
        </mask>
        <radialGradient id={`${id}-dusk`}>
          <stop offset="0" stopColor="#ffb36b" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffcf7a" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-cloud`} x="-30%" y="-100%" width="160%" height="300%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <g stroke="#a6b2cd" strokeDasharray="2 9" opacity="0.18">
        {GRID_Y.map((y) => (
          <line key={y} x1="0" x2="1600" y1={y} y2={y} />
        ))}
      </g>
      <rect x="0" y="0" width="1600" height="360" fill="#e9eef8" mask={`url(#${id}-moon)`} />
      <ellipse cx="520" cy="250" rx="360" ry="110" fill={`url(#${id}-dusk)`} />
      <g fill="#4a5680" opacity="0.7" filter={`url(#${id}-cloud)`}>
        <ellipse cx="560" cy="120" rx="120" ry="18" />
        <ellipse cx="620" cy="108" rx="70" ry="16" />
        <ellipse cx="1000" cy="150" rx="150" ry="16" />
        <ellipse cx="1050" cy="140" rx="80" ry="14" />
      </g>
      <Horizon />
    </>
  );
}
