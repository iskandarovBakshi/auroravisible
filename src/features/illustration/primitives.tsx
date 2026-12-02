import { VIEW_H, VIEW_W, clamp01, lerpColor, ridgePath, starField, type Point } from './sky';
import type { ReactNode } from 'react';

export const WARM = '#ffcf7a';
export const FAR = 'var(--night-700)';
export const MID = 'var(--night-800)';
export const NEAR = 'var(--night-950)';

export type AuroraPalette = 'classic' | 'storm' | 'faint' | 'compare';

const PALETTES: Record<AuroraPalette, { low: string; mid: string; high: string; strength: number }> = {
  classic: { low: '#4ee6a5', mid: '#6b4fe0', high: '#ff4fb0', strength: 1 },
  storm: { low: '#4ee6a5', mid: '#ff4fb0', high: '#ff5a7a', strength: 1 },
  faint: { low: '#4ee6a5', mid: '#6b4fe0', high: '#6b4fe0', strength: 0.45 },
  compare: { low: '#7aa7f0', mid: '#9b8cf0', high: '#6b4fe0', strength: 0.8 },
};

export function Sky({ id, daylight }: { id: string; daylight: number }) {
  const top = lerpColor('#070b18', '#4f6a99', daylight);
  const horizon = lerpColor('#1c2649', '#c3d0e6', daylight);
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={horizon} />
        </linearGradient>
      </defs>
      <rect width={VIEW_W} height={VIEW_H} fill={`url(#${id}-sky)`} />
    </>
  );
}

export function Stars({ seed, daylight }: { seed: number; daylight: number }) {
  const visibility = 1 - clamp01(daylight * 1.4);
  if (visibility <= 0) return null;
  return (
    <g fill="#e9eef8" opacity={visibility}>
      {starField(seed, 90).map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={s.o} />
      ))}
    </g>
  );
}

const GREEN_CURTAIN =
  'M-50 200 C 200 130, 430 215, 700 160 S 1150 95, 1650 165 L1650 205 C 1300 150, 1000 235, 700 200 S 250 180, -50 240 Z';
const GREEN_RAYS =
  'M-50 200 C 200 130, 430 215, 700 160 S 1150 95, 1650 165 L1650 60 C 1150 0, 700 70, 400 40 S 50 60, -50 90 Z';
const VIOLET_BAND =
  'M-50 125 C 250 65, 500 145, 800 95 S 1300 45, 1650 105 L1650 150 C 1300 95, 1050 170, 800 140 S 300 115, -50 170 Z';
const HIGH_BAND =
  'M250 75 C 520 20, 800 85, 1060 50 S 1380 30, 1480 65 C 1320 105, 1100 95, 950 105 S 480 115, 250 75 Z';

export function AuroraRibbons({
  id,
  intensity,
  palette = 'classic',
}: {
  id: string;
  intensity: number;
  palette?: AuroraPalette;
}) {
  const p = PALETTES[palette];
  const k = clamp01(intensity) * p.strength;
  if (k <= 0) return null;
  return (
    <g opacity={k}>
      <defs>
        <filter id={`${id}-blur-l`} x="-10%" y="-60%" width="120%" height="220%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id={`${id}-blur-m`} x="-10%" y="-60%" width="120%" height="220%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <linearGradient id={`${id}-rays`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={p.low} stopOpacity="0.55" />
          <stop offset="1" stopColor={p.low} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={HIGH_BAND} fill={p.high} opacity="0.5" filter={`url(#${id}-blur-l)`} />
      <path d={VIOLET_BAND} fill={p.mid} opacity="0.6" filter={`url(#${id}-blur-l)`} />
      <path d={GREEN_RAYS} fill={`url(#${id}-rays)`} filter={`url(#${id}-blur-m)`} />
      <path d={GREEN_CURTAIN} fill={p.low} opacity="0.9" filter={`url(#${id}-blur-m)`} />
    </g>
  );
}

export function Ridge({
  points,
  fill,
  smooth,
}: {
  points: readonly Point[];
  fill: string;
  smooth?: boolean;
}) {
  return <path d={ridgePath(points, { smooth })} fill={fill} />;
}

/** Still water or ice from `y` down, with a faint aurora shimmer. */
export function Water({ y, frozen = false }: { y: number; frozen?: boolean }) {
  const lines = [0.18, 0.38, 0.62, 0.85];
  const depth = VIEW_H - y;
  return (
    <g>
      <rect x="0" y={y} width={VIEW_W} height={depth} fill={frozen ? '#1a2240' : '#121a33'} />
      <g stroke="#4ee6a5" strokeLinecap="round" opacity={frozen ? 0.16 : 0.22}>
        {lines.map((t, i) => (
          <line
            key={t}
            x1={420 + i * 70}
            x2={1180 - i * 50}
            y1={y + depth * t}
            y2={y + depth * t}
            strokeWidth={frozen ? 1 : 1.5}
          />
        ))}
      </g>
    </g>
  );
}

/** [base, top, width scale] per tier, as fractions of the tree height. */
const SPRUCE_TIERS = [
  [0, 0.55, 1],
  [0.3, 0.8, 0.8],
  [0.55, 1, 0.6],
] as const;

/** Narrow conifer; `h` is its height above the base point. */
export function Spruce({
  x,
  y,
  h,
  fill = NEAR,
  tiers = 3,
}: {
  x: number;
  y: number;
  h: number;
  fill?: string;
  tiers?: 1 | 3;
}) {
  const w = h * 0.32;
  if (tiers === 1) return <path d={`M${x} ${y - h} L${x + w / 2} ${y} L${x - w / 2} ${y} Z`} fill={fill} />;
  return (
    <g fill={fill}>
      {SPRUCE_TIERS.map(([from, to, scale]) => {
        const top = y - h * to;
        const base = y - h * from;
        const half = (w / 2) * scale;
        return <path key={from} d={`M${x} ${top} L${x + half} ${base} L${x - half} ${base} Z`} />;
      })}
    </g>
  );
}

export function Window({ x, y, w = 7, h = 8 }: { x: number; y: number; w?: number; h?: number }) {
  return <rect x={x} y={y} width={w} height={h} fill={WARM} rx="1" />;
}

/** Scales its children about an anchor point, usually a landmark's base. */
export function Scaled({
  x,
  y,
  s,
  children,
}: {
  x: number;
  y: number;
  s: number;
  children: ReactNode;
}) {
  return <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}>{children}</g>;
}
