import { FAR, MID, NEAR, Ridge, Spruce, WARM } from '../primitives';
import { treeRow } from './forest';

const FELLS = [[0, 236], [300, 204], [520, 186], [760, 208], [1000, 176], [1260, 200], [1600, 228]] as const;
const SLOPE = [[0, 300], [500, 286], [1100, 292], [1600, 284]] as const;
const TREES = [...treeRow(41, 0, 420, 30, 40, 80), ...treeRow(42, 1200, 1600, 30, 40, 80)];
const IGLOOS = [600, 760, 920];

/** Glass igloos glowing at the foot of the rounded Kaunispää fells. */
export function Saariselka() {
  return (
    <>
      <Ridge points={FELLS} fill={FAR} smooth />
      <Ridge points={SLOPE} fill={MID} smooth />
      {IGLOOS.map((x) => (
        <g key={x}>
          <path d={`M${x - 50} 330 A 50 44 0 0 1 ${x + 50} 330 Z`} fill={NEAR} />
          <path d={`M${x - 40} 330 A 40 34 0 0 1 ${x + 40} 330`} fill="none" stroke={WARM} strokeOpacity="0.55" strokeWidth="2" />
          <rect x={x - 8} y={316} width="16" height="14" fill={WARM} opacity="0.7" rx="2" />
        </g>
      ))}
      {TREES.map((t) => (
        <Spruce key={t.x} x={t.x} y={336} h={t.h} />
      ))}
      <rect x="0" y="330" width="1600" height="30" fill={NEAR} />
    </>
  );
}
