import { WARM } from '../primitives';
import type { LandscapeProps } from './types';

const PLANET = { cx: 800, cy: 1500, r: 1262 };
const OVAL = { cx: 800, cy: 250, rx: 380, ry: 34 };
const SPOTS = [200, 232, 262, 290, 250, 280, 308, 330].map((deg) => {
  const a = (deg * Math.PI) / 180;
  return { x: Math.round(OVAL.cx + Math.cos(a) * OVAL.rx * 0.92), y: Math.round(OVAL.cy - Math.sin(a) * OVAL.ry * 0.9 + 6) };
});

/** The curve of the Earth with the auroral oval around the pole. */
export function Globe({ id }: LandscapeProps) {
  return (
    <>
      <defs>
        <filter id={`${id}-oval`} x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      <defs>
        <linearGradient id={`${id}-planet`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#222b4a" />
          <stop offset="0.12" stopColor="#0b1020" />
        </linearGradient>
      </defs>
      <circle {...PLANET} fill={`url(#${id}-planet)`} />
      <circle {...PLANET} fill="none" stroke="#8ab8ff" strokeWidth="2.5" opacity="0.6" />
      <g fill="none" stroke="#313c63" strokeWidth="1.5" opacity="0.9">
        {[40, 90, 150].map((d) => (
          <circle key={d} cx={PLANET.cx} cy={PLANET.cy} r={PLANET.r - d} />
        ))}
      </g>
      <ellipse {...OVAL} fill="none" stroke="#4ee6a5" strokeWidth="14" opacity="0.55" filter={`url(#${id}-oval)`} />
      <ellipse {...OVAL} fill="none" stroke="#5ef0a8" strokeWidth="2" opacity="0.8" />
      <g fill={WARM}>
        {SPOTS.map((s) => (
          <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y} r="3" />
        ))}
      </g>
    </>
  );
}
