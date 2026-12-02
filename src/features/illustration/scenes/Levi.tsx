import { FAR, MID, NEAR, Ridge, Spruce, WARM } from '../primitives';
import { treeRow } from './forest';

const LEVI_FELL = [[0, 260], [360, 220], [640, 168], [820, 156], [1040, 184], [1300, 230], [1600, 256]] as const;
const FOREST = treeRow(51, 0, 1600, 22, 30, 60);
const FRONT = [...treeRow(52, 120, 380, 30, 70, 120), ...treeRow(53, 1200, 1480, 30, 70, 120)];
/** Lamp posts down the floodlit piste, top to bottom. */
const PISTE_LIGHTS = [
  [800, 166], [790, 186], [776, 206], [760, 226], [742, 246], [724, 266],
] as const;

/** Levi fell with a lit ski slope above snowy spruce forest. */
export function Levi() {
  return (
    <>
      <Ridge points={LEVI_FELL} fill={FAR} smooth />
      <path d="M806 160 Q 770 220 700 290 L760 290 Q 800 220 820 166 Z" fill={MID} />
      {PISTE_LIGHTS.map(([x, y]) => (
        <circle key={y} cx={x} cy={y} r="2.5" fill={WARM} opacity="0.85" />
      ))}
      {FOREST.map((t) => (
        <Spruce key={t.x} x={t.x} y={300} h={t.h} fill={MID} tiers={1} />
      ))}
      <rect x="0" y="298" width="1600" height="62" fill="#1a2240" />
      {FRONT.map((t) => (
        <Spruce key={t.x} x={t.x} y={350} h={t.h} />
      ))}
    </>
  );
}
