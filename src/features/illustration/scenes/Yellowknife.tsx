import { FAR, NEAR, Scaled, Spruce, Water, Window } from '../primitives';
import { treeRow } from './forest';

const SHORE = treeRow(31, 0, 1600, 16, 12, 28);
const NEAR_TREES = [...treeRow(32, 280, 460, 26, 60, 110), ...treeRow(33, 1150, 1330, 26, 60, 110)];

/** A float plane parked on the frozen expanse of Great Slave Lake. */
export function Yellowknife() {
  return (
    <>
      <rect x="0" y="262" width="1600" height="8" fill={FAR} />
      {SHORE.map((t) => (
        <Spruce key={t.x} x={t.x} y={266} h={t.h} fill={FAR} tiers={1} />
      ))}
      <Water y={268} frozen />
      <ellipse cx="800" cy="300" rx="360" ry="8" fill="#4ee6a5" opacity="0.1" />
      <Scaled x={810} y={316} s={1.9}>
        <g fill={NEAR} stroke={NEAR} strokeLinecap="round">
          <path d="M722 316 L884 316 Q 896 316 900 307 L726 307 Z" stroke="none" />
          <path d="M748 284 L852 279 Q 874 279 882 290 L862 301 L760 301 Z" stroke="none" />
          <path d="M748 285 L736 256 L754 258 L772 286 Z" stroke="none" />
          <rect x="778" y="273" width="76" height="5" rx="2" stroke="none" />
          <g strokeWidth="2.5">
            <line x1="804" y1="278" x2="796" y2="300" />
            <line x1="834" y1="278" x2="842" y2="300" />
            <line x1="790" y1="301" x2="788" y2="308" />
            <line x1="846" y1="301" x2="850" y2="308" />
          </g>
          <line x1="886" y1="278" x2="886" y2="302" strokeWidth="2" />
        </g>
        <Window x={858} y={283} w={10} h={6} />
      </Scaled>
      {NEAR_TREES.map((t) => (
        <Spruce key={t.x} x={t.x} y={350} h={t.h} />
      ))}
    </>
  );
}
