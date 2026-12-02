import { FAR, MID, NEAR, Ridge, Water } from '../primitives';

const LAPPORTEN = [
  [0, 250], [200, 230], [420, 182], [600, 138], [700, 152], [760, 200], [800, 214], [840, 200],
  [900, 152], [1000, 138], [1180, 182], [1400, 232], [1600, 250],
] as const;
const BIRCH_HILLS = [[0, 282], [300, 270], [600, 288], [1000, 278], [1300, 290], [1600, 274]] as const;

const BIRCHES = [
  { x: 430, h: 62 }, { x: 452, h: 48 }, { x: 1150, h: 70 }, { x: 1176, h: 52 }, { x: 1198, h: 60 },
];

/** Lake Torneträsk under the U-shaped notch of Lapporten. */
export function Abisko() {
  return (
    <>
      <Ridge points={LAPPORTEN} fill={FAR} smooth />
      <Ridge points={BIRCH_HILLS} fill={MID} smooth />
      <Water y={300} frozen />
      <ellipse cx="800" cy="324" rx="300" ry="9" fill="#4ee6a5" opacity="0.12" />
      <g stroke={NEAR} strokeLinecap="round">
        {BIRCHES.map(({ x, h }) => (
          <g key={x}>
            <line x1={x} y1={350} x2={x + 2} y2={350 - h} strokeWidth="3" />
            <line x1={x + 1} y1={350 - h * 0.55} x2={x + 12} y2={350 - h * 0.8} strokeWidth="1.5" />
            <line x1={x + 1} y1={350 - h * 0.7} x2={x - 9} y2={350 - h * 0.92} strokeWidth="1.5" />
          </g>
        ))}
      </g>
      <Ridge points={[[0, 345], [600, 340], [1600, 346]]} fill={NEAR} smooth />
    </>
  );
}
