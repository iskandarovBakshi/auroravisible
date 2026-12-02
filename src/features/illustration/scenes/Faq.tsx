import { NEAR, Scaled, WARM } from '../primitives';
import { Horizon } from './Horizon';
import type { LandscapeProps } from './types';

/** Someone with a headlamp, head tipped back, working out what they are looking at. */
export function Faq({ id }: LandscapeProps) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-beam`} x1="1" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={WARM} stopOpacity="0.4" />
          <stop offset="1" stopColor={WARM} stopOpacity="0" />
        </linearGradient>
      </defs>
      <Horizon />
      <Scaled x={818} y={292} s={1.8}>
        <path d="M814 244 L690 104 L748 92 Z" fill={`url(#${id}-beam)`} />
        <g fill={NEAR}>
          <circle cx="818" cy="250" r="7" />
          <path d="M811 258 L827 258 L830 279 L826 292 L822 292 L820 281 L818 292 L814 292 L808 279 Z" />
          <path d="M809 262 L800 276 L804 278 L813 266 Z" />
        </g>
        <circle cx="813" cy="245" r="2.2" fill={WARM} />
      </Scaled>
    </>
  );
}
