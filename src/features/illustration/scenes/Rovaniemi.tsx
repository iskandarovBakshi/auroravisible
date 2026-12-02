import { FAR, MID, NEAR, Ridge, Scaled, Spruce } from '../primitives';
import { treeRow } from './forest';

const OUNASVAARA = [[0, 250], [400, 222], [700, 206], [1000, 216], [1300, 240], [1600, 236]] as const;
const SNOW = '#1a2240';

const BACK = treeRow(11, 0, 1600, 26, 34, 70);
const FRONT = [...treeRow(12, 360, 560, 34, 70, 120), ...treeRow(13, 1060, 1260, 34, 70, 120)];

/** Snowy spruce forest below Ounasvaara, with a reindeer in the clearing. */
export function Rovaniemi() {
  return (
    <>
      <Ridge points={OUNASVAARA} fill={FAR} smooth />
      {BACK.map((t) => (
        <Spruce key={t.x} x={t.x} y={292} h={t.h} fill={MID} tiers={1} />
      ))}
      <rect x="0" y="290" width="1600" height="70" fill={SNOW} />
      <Scaled x={800} y={320} s={1.6}>
        <g fill={NEAR} stroke={NEAR} strokeLinecap="round">
          <ellipse cx="800" cy="292" rx="34" ry="14" stroke="none" />
          <path d="M826 286 L842 262 L852 266 L838 294 Z" stroke="none" />
          <ellipse cx="854" cy="264" rx="10" ry="5.5" stroke="none" transform="rotate(18 854 264)" />
          <g strokeWidth="4">
            <line x1="778" y1="298" x2="775" y2="320" />
            <line x1="788" y1="301" x2="790" y2="320" />
            <line x1="812" y1="301" x2="809" y2="320" />
            <line x1="822" y1="298" x2="827" y2="320" />
          </g>
          <path
            d="M846 258 L838 238 M840 243 L830 239 M838 238 L843 228 M851 258 L857 236 M856 242 L867 238 M857 236 L853 226"
            fill="none"
            strokeWidth="2.5"
          />
        </g>
      </Scaled>
      {FRONT.map((t) => (
        <Spruce key={t.x} x={t.x} y={340} h={t.h} />
      ))}
    </>
  );
}
