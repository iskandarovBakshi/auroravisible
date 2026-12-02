import { FAR, MID, NEAR, Ridge, Scaled, Spruce, Window } from '../primitives';
import { treeRow } from './forest';

const HILLS = [[0, 240], [300, 214], [600, 230], [900, 204], [1200, 224], [1600, 210]] as const;
const RIDGE = [[0, 278], [400, 260], [800, 272], [1200, 256], [1600, 274]] as const;
const SNOW = '#1a2240';

const BACK = treeRow(21, 0, 1600, 30, 30, 62);
const FRONT = [...treeRow(22, 420, 640, 30, 80, 130), ...treeRow(23, 980, 1220, 30, 80, 130)];

/** Black spruce hills around a log cabin with its stove going. */
export function Fairbanks() {
  return (
    <>
      <Ridge points={HILLS} fill={FAR} smooth />
      <Ridge points={RIDGE} fill={MID} smooth />
      {BACK.map((t) => (
        <Spruce key={t.x} x={t.x} y={298} h={t.h} fill={MID} tiers={1} />
      ))}
      <rect x="0" y="300" width="1600" height="60" fill={SNOW} />
      <Scaled x={800} y={318} s={1.5}>
        <path
          d="M841 250 C 836 230, 852 222, 846 204 C 842 190, 856 182, 852 168"
          fill="none"
          stroke="#a6b2cd"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.18"
        />
        <g fill={NEAR}>
          <rect x="740" y="280" width="120" height="38" />
          <path d="M726 283 L800 246 L874 283 Z" />
          <rect x="836" y="250" width="10" height="22" />
        </g>
        <g stroke="#1e2747" strokeWidth="1.5">
          {[288, 296, 304, 312].map((y) => (
            <line key={y} x1="742" y1={y} x2="858" y2={y} />
          ))}
        </g>
        <Window x={762} y={290} w={12} h={11} />
        <Window x={822} y={290} w={12} h={11} />
      </Scaled>
      {FRONT.map((t) => (
        <Spruce key={t.x} x={t.x} y={344} h={t.h} />
      ))}
    </>
  );
}
