import { FAR, NEAR, Ridge, Water, Window } from '../primitives';
import { createRng } from '../sky';

const ESJA = [
  [0, 232], [150, 216], [300, 192], [420, 184], [700, 180], [900, 186], [1050, 202], [1200, 222],
  [1600, 236],
] as const;

const STEPS = Array.from({ length: 6 }, (_, i) => ({ dx: 12 + i * 14, top: 182 + i * 19 }));

const rng = createRng(7);
const HOUSES = [
  ...Array.from({ length: 9 }, (_, i) => 430 + i * 36),
  ...Array.from({ length: 9 }, (_, i) => 900 + i * 36),
].map((x) => ({ x, h: Math.round(16 + rng() * 20), lit: rng() > 0.4 }));

/** Hallgrímskirkja's basalt-column tower above the city and Faxaflói bay. */
export function Reykjavik() {
  return (
    <>
      <Ridge points={ESJA} fill={FAR} smooth />
      <Water y={252} />
      <g fill={NEAR}>
        <rect x="0" y="300" width="1600" height="60" />
        {HOUSES.map((h) => (
          <g key={h.x}>
            <rect x={h.x} y={300 - h.h} width="30" height={h.h + 1} />
            <path d={`M${h.x - 2} ${301 - h.h} L${h.x + 15} ${290 - h.h} L${h.x + 32} ${301 - h.h} Z`} />
          </g>
        ))}
        <rect x="788" y="150" width="24" height="152" />
        <path d="M788 151 L800 112 L812 151 Z" />
        {STEPS.map((s) => (
          <g key={s.dx}>
            <rect x={800 + s.dx} y={s.top} width="14" height={302 - s.top} />
            <rect x={786 - s.dx} y={s.top} width="14" height={302 - s.top} />
          </g>
        ))}
      </g>
      <Window x={796} y={166} w={8} h={8} />
      {HOUSES.filter((h) => h.lit).map((h) => (
        <Window key={h.x} x={h.x + 11} y={302 - h.h * 0.6} w={6} h={6} />
      ))}
    </>
  );
}
