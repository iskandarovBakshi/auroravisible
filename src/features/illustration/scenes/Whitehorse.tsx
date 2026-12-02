import { FAR, MID, NEAR, Ridge, Scaled, Spruce, Water, Window } from '../primitives';
import { treeRow } from './forest';

const RANGE = [
  [0, 210], [160, 150], [300, 190], [460, 128], [620, 182], [800, 140], [980, 196], [1140, 132],
  [1320, 186], [1460, 150], [1600, 200],
] as const;
const SHORE = treeRow(61, 0, 1600, 18, 16, 34);
const NEAR_TREES = [...treeRow(62, 0, 300, 28, 70, 120), ...treeRow(63, 1300, 1600, 28, 70, 120)];

/** A log cabin on frozen Fish Lake under the Yukon mountains. */
export function Whitehorse() {
  return (
    <>
      <Ridge points={RANGE} fill={FAR} />
      {SHORE.map((t) => (
        <Spruce key={t.x} x={t.x} y={268} h={t.h} fill={MID} tiers={1} />
      ))}
      <Water y={266} frozen />
      <Scaled x={1000} y={316} s={1.5}>
        <rect x="960" y="290" width="80" height="26" fill={NEAR} />
        <path d="M950 292 L1000 266 L1050 292 Z" fill={NEAR} />
        <rect x="1026" y="270" width="8" height="14" fill={NEAR} />
        <Window x={976} y={298} />
        <Window x={1016} y={298} />
      </Scaled>
      {NEAR_TREES.map((t) => (
        <Spruce key={t.x} x={t.x} y={352} h={t.h} />
      ))}
    </>
  );
}
