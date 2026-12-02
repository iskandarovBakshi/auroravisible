import { NEAR, Scaled } from '../primitives';
import { Horizon } from './Horizon';

/** A lone photographer and tripod on a knoll, facing the whole sky. */
export function Home() {
  return (
    <>
      <Horizon />
      <Scaled x={830} y={292} s={1.9}>
        <g fill={NEAR} stroke={NEAR} strokeLinecap="round">
          <circle cx="820" cy="247" r="7" stroke="none" />
          <path d="M813 256 L827 256 L830 278 L826 292 L822 292 L820 280 L818 292 L814 292 L810 278 Z" stroke="none" />
          <line x1="826" y1="262" x2="848" y2="260" strokeWidth="3" />
          <rect x="846" y="252" width="16" height="10" rx="2" stroke="none" />
          <g strokeWidth="2">
            <line x1="854" y1="262" x2="842" y2="292" />
            <line x1="854" y1="262" x2="855" y2="292" />
            <line x1="854" y1="262" x2="868" y2="292" />
          </g>
        </g>
      </Scaled>
    </>
  );
}
