import { AuroraRibbons, FAR, MID, NEAR, Ridge } from '../primitives';
import type { LandscapeProps } from './types';

const SPLIT = 800;
const BLEND = 90;
const RANGE = [
  [0, 190], [90, 140], [180, 175], [270, 110], [360, 165], [450, 120], [540, 180], [640, 130],
  [740, 190], [800, 236], [1000, 230], [1200, 238], [1400, 228], [1600, 234],
] as const;
const LOWLAND = [[0, 290], [400, 270], [800, 280], [1200, 268], [1600, 286]] as const;

/** One horizon, two skies: Nordic peaks against the flat Canadian north. */
export function Compare({ id }: LandscapeProps) {
  return (
    <>
      <defs>
        {(['left', 'right'] as const).map((side) => (
          <linearGradient key={side} id={`${id}-fade-${side}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset={(SPLIT - BLEND) / 1600} stopColor={side === 'left' ? '#fff' : '#000'} />
            <stop offset={(SPLIT + BLEND) / 1600} stopColor={side === 'left' ? '#000' : '#fff'} />
          </linearGradient>
        ))}
        {(['left', 'right'] as const).map((side) => (
          <mask key={side} id={`${id}-${side}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="360">
            <rect width="1600" height="360" fill={`url(#${id}-fade-${side})`} />
          </mask>
        ))}
      </defs>
      <g mask={`url(#${id}-left)`}>
        <AuroraRibbons id={`${id}-a`} intensity={1} palette="classic" />
      </g>
      <g mask={`url(#${id}-right)`}>
        <AuroraRibbons id={`${id}-b`} intensity={1} palette="compare" />
      </g>
      <line x1={SPLIT} y1="24" x2={SPLIT} y2="300" stroke="#a6b2cd" strokeDasharray="3 7" opacity="0.45" />
      <Ridge points={RANGE} fill={FAR} />
      <Ridge points={LOWLAND} fill={MID} smooth />
      <Ridge points={[[0, 338], [800, 326], [1600, 338]]} fill={NEAR} smooth />
    </>
  );
}
