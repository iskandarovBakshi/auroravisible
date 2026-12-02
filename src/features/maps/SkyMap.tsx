'use client';

import { useId, useMemo, useState } from 'react';
import type { LocalGeometry } from '@/lib/maps/geometry';
import type { LabelRect } from '@/lib/maps/labels';
import { upsample } from '@/lib/maps/interpolate';
import styles from './SkyMap.module.css';

/** Cloud field resolution drawn on screen (cells per side). */
const FIELD_CELLS = 32;
/** Below this effective cloud % the sky reads as clear: no haze. */
const HAZE_FLOOR = 8;
/** Capped so coast and lakes still show through a fully overcast sky. */
const HAZE_MAX_OPACITY = 0.62;

export interface SkyMapSpot {
  n: number;
  x: number;
  y: number;
  label: LabelRect;
  /** Cloud % per hour; empty when the spot had no data */
  values: number[];
  meanPct: number | null;
  clearestLocal: string | null;
}

export interface SkyMapData {
  geometry: LocalGeometry;
  gridSize: number;
  /** Local "HH:00" per frame */
  hours: string[];
  grid: number[][];
  initialIndex: number;
  town: { name: string; x: number; y: number; label: LabelRect };
  spots: SkyMapSpot[];
}

interface SkyMapProps {
  data: SkyMapData;
  strings: { aria: string; slider: string; clear: string; overcast: string; credit: string };
}

function hazeOpacity(pct: number): number {
  if (pct <= HAZE_FLOOR) return 0;
  return Math.min(HAZE_MAX_OPACITY, ((pct - HAZE_FLOOR) / (100 - HAZE_FLOOR)) * HAZE_MAX_OPACITY * 1.1);
}

/** Pill colour reads at a glance: green = go, ice = maybe, faint = cloudy. */
function cloudClass(pct: number | undefined): string {
  if (pct === undefined) return styles.pctUnknown;
  if (pct <= 25) return styles.pctClear;
  if (pct <= 60) return styles.pctMixed;
  return styles.pctCloudy;
}

export function SkyMap({ data, strings }: SkyMapProps) {
  const [index, setIndex] = useState(data.initialIndex);
  const uid = useId().replace(/:/g, '');
  const { width, height, d, lakes } = data.geometry;
  const field = useMemo(
    () => upsample(data.grid[index], data.gridSize, FIELD_CELLS),
    [data.grid, data.gridSize, index],
  );
  const cellW = width / FIELD_CELLS;
  const cellH = height / FIELD_CELLS;
  const last = data.hours.length - 1;

  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={strings.aria} className={styles.svg}>
          <defs>
            <filter id={`haze-${uid}`} x="-5%" y="-5%" width="110%" height="110%">
              <feGaussianBlur stdDeviation={cellW * 0.9} />
            </filter>
            <clipPath id={`frame-${uid}`}>
              <rect width={width} height={height} />
            </clipPath>
          </defs>
          <g clipPath={`url(#frame-${uid})`}>
            <rect width={width} height={height} className={styles.sea} />
            <path d={d} className={styles.land} />
            {lakes && <path d={lakes} className={styles.sea} />}
            <g filter={`url(#haze-${uid})`} className={styles.haze}>
              {field.map((pct, i) => {
                const opacity = hazeOpacity(pct);
                if (opacity === 0) return null;
                return (
                  <rect
                    key={i}
                    x={(i % FIELD_CELLS) * cellW - 0.5}
                    y={Math.floor(i / FIELD_CELLS) * cellH - 0.5}
                    width={cellW + 1}
                    height={cellH + 1}
                    fillOpacity={opacity}
                  />
                );
              })}
            </g>
          </g>

          <g className={styles.town}>
            <rect x={data.town.x - 9} y={data.town.y - 9} width={18} height={18} rx={4} />
            <text x={data.town.label.x + 12} y={data.town.label.y + data.town.label.h / 2}>
              {data.town.name}
            </text>
          </g>

          {data.spots.map((spot) => {
            const pct = spot.values[index];
            const { label } = spot;
            const ax = Math.min(Math.max(spot.x, label.x), label.x + label.w);
            const ay = Math.min(Math.max(spot.y, label.y), label.y + label.h);
            return (
              <g key={spot.n} className={`${styles.spot} ${cloudClass(pct)}`}>
                <line x1={spot.x} y1={spot.y} x2={ax} y2={ay} className={styles.leader} />
                <circle cx={spot.x} cy={spot.y} r={11} className={styles.dot} />
                <rect x={label.x} y={label.y} width={label.w} height={label.h} rx={label.h / 2} className={styles.pill} />
                <text x={label.x + label.w / 2} y={label.y + label.h / 2} className={styles.pillText}>
                  <tspan className={styles.pillNum}>{spot.n}</tspan>
                  {pct === undefined ? ' · –' : ` · ${pct}%`}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className={styles.controls}>
        <label className={styles.sliderRow}>
          <span className={styles.sliderLabel}>{strings.slider}</span>
          <output className={styles.hour} aria-live="polite">
            {data.hours[index]}
          </output>
          <input
            type="range"
            min={0}
            max={last}
            step={1}
            value={index}
            disabled={last === 0}
            aria-valuetext={data.hours[index]}
            onChange={(e) => setIndex(Number(e.target.value))}
            className={styles.slider}
          />
        </label>
        <div className={styles.ticks} aria-hidden="true">
          <span>{data.hours[0]}</span>
          <span>{data.hours[last]}</span>
        </div>
        <div className={styles.legend} aria-hidden="true">
          <span>{strings.clear}</span>
          <span className={styles.ramp} />
          <span>{strings.overcast}</span>
        </div>
      </div>
      <figcaption className={styles.credit}>{strings.credit}</figcaption>
    </figure>
  );
}
