import { NEAR, Scaled, Spruce, Window } from '../primitives';
import { Horizon } from './Horizon';

/** One small A-frame cabin, one lit window: the whole operation. */
export function About() {
  return (
    <>
      <path
        d="M836 240 C 832 222, 846 214, 840 196 C 836 182, 850 174, 846 160"
        fill="none"
        stroke="#a6b2cd"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.16"
      />
      <Horizon />
      <Scaled x={820} y={296} s={1.5}>
        <g fill={NEAR}>
          <rect x="832" y="242" width="8" height="20" />
          <path d="M764 296 L820 226 L876 296 Z" />
        </g>
        <Window x={811} y={268} w={18} h={18} />
        <Spruce x={910} y={300} h={72} />
        <Spruce x={936} y={306} h={52} />
      </Scaled>
    </>
  );
}
