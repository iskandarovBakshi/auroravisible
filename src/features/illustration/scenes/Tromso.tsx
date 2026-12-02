import { FAR, MID, NEAR, Ridge, WARM, Water, Window } from '../primitives';

const PEAKS = [
  [0, 190], [120, 150], [210, 175], [330, 120], [450, 170], [560, 140], [640, 175], [760, 115],
  [880, 160], [990, 130], [1100, 175], [1230, 118], [1350, 165], [1470, 135], [1600, 170],
] as const;
const ISLAND = [
  [0, 250], [150, 232], [300, 256], [420, 238], [520, 262], [1080, 262], [1200, 240], [1350, 252],
  [1600, 234],
] as const;
const SHORE = [
  [0, 318], [250, 305], [380, 330], [400, 380], [1180, 380], [1200, 326], [1400, 308], [1600, 316],
] as const;

const DECK = { x0: 400, cx: 700, x1: 960, y0: 302, cy: 214 };
const SPANS = Array.from({ length: 9 }, (_, i) => (i + 1) / 10).map((t) => ({
  x: (1 - t) ** 2 * DECK.x0 + 2 * t * (1 - t) * DECK.cx + t ** 2 * DECK.x1,
  y: (1 - t) ** 2 * DECK.y0 + 2 * t * (1 - t) * DECK.cy + t ** 2 * DECK.y0,
}));

/** Fjord peaks, the arched Tromsø Bridge and the Arctic Cathedral. */
export function Tromso() {
  return (
    <>
      <Ridge points={PEAKS} fill={FAR} />
      <Ridge points={ISLAND} fill={MID} />
      <Water y={296} />
      <g stroke={NEAR} strokeLinecap="round">
        <path
          d={`M${DECK.x0} ${DECK.y0} Q ${DECK.cx} ${DECK.cy} ${DECK.x1} ${DECK.y0}`}
          fill="none"
          strokeWidth="9"
        />
        {SPANS.map((s) => (
          <line key={s.x} x1={s.x} y1={s.y} x2={s.x} y2={320} strokeWidth="7" />
        ))}
      </g>
      <g fill={WARM}>
        {SPANS.map((s) => (
          <circle key={s.x} cx={s.x} cy={s.y - 8} r="2.6" />
        ))}
      </g>
      <g fill={NEAR}>
        <path d="M1000 304 L1052 180 L1104 304 Z" />
        <path d="M1026 304 L1076 200 L1126 304 Z" />
        <path d="M1052 304 L1098 220 L1144 304 Z" />
        <path d="M1078 304 L1118 240 L1158 304 Z" />
      </g>
      <path d="M1036 304 L1052 252 L1068 304 Z" fill={WARM} opacity="0.85" />
      <Ridge points={SHORE} fill={NEAR} />
      <Window x={210} y={300} w={5} h={5} />
      <Window x={1420} y={302} w={5} h={5} />
    </>
  );
}
