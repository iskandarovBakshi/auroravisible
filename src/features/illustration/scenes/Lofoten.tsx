import { FAR, MID, NEAR, Ridge, Scaled, Water, Window } from '../primitives';

const PEAKS = [
  [0, 200], [90, 140], [150, 180], [230, 100], [300, 170], [380, 125], [450, 190], [540, 110],
  [610, 160], [690, 92], [760, 170], [860, 120], [930, 180], [1020, 105], [1100, 165], [1190, 115],
  [1260, 180], [1350, 130], [1430, 190], [1520, 140], [1600, 180],
] as const;
const FOOTHILLS = [[0, 250], [180, 218], [320, 252], [1250, 254], [1400, 222], [1600, 246]] as const;

const RED = '#7c2f3c';
const CABINS = [560, 660, 760, 860];

/** Sea-to-summit peaks over red rorbu cabins on stilts. */
export function Lofoten() {
  return (
    <>
      <Ridge points={PEAKS} fill={FAR} />
      <Ridge points={FOOTHILLS} fill={MID} />
      <Water y={290} />
      <Scaled x={760} y={300} s={1.3}>
        <rect x="540" y="296" width="420" height="5" fill={NEAR} />
        {CABINS.map((x, i) => {
          const top = i % 2 === 0 ? 260 : 266;
          return (
            <g key={x}>
              <g stroke={NEAR} strokeWidth="3">
                {[8, 35, 62].map((dx) => (
                  <line key={dx} x1={x + dx} y1={300} x2={x + dx} y2={322} />
                ))}
              </g>
              <rect x={x} y={top} width="70" height={298 - top} fill={RED} />
              <path d={`M${x - 6} ${top + 2} L${x + 35} ${top - 24} L${x + 76} ${top + 2} Z`} fill={NEAR} />
              <Window x={x + 31} y={top + 10} />
            </g>
          );
        })}
      </Scaled>
    </>
  );
}
