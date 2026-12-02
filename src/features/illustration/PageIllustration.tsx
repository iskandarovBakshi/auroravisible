import type { ReactNode } from 'react';
import { AuroraRibbons, Sky, Stars } from './primitives';
import { SCENES, type SceneId } from './scenes';
import { VIEW_H, VIEW_W, hashSeed } from './sky';
import styles from './PageIllustration.module.css';

interface PageIllustrationProps {
  scene: SceneId;
  /** Aurora strength, 0–1. */
  intensity?: number;
  /** How bright the sky is, 0 (full night) to 1 (midnight sun). */
  daylight?: number;
}

/** Decorative panoramic band at the top of a page. */
export function PageIllustration({ scene, intensity = 1, daylight = 0 }: PageIllustrationProps) {
  const { Landscape, aurora } = SCENES[scene];
  const id = `il-${scene}`;
  // Three stacked SVGs so the blurred aurora is its own composited layer:
  // the GPU moves the rasterised bitmap instead of re-blurring every frame.
  return (
    <div className={styles.band} aria-hidden="true" data-illustration={scene}>
      <div className={styles.layers}>
        <Layer>
          <Sky id={id} daylight={daylight} />
          <Stars seed={hashSeed(scene)} daylight={daylight} />
        </Layer>
        {aurora !== 'none' && (
          <Layer className={styles.aurora}>
            <AuroraRibbons id={id} intensity={intensity} palette={aurora} />
          </Layer>
        )}
        <Layer>
          <Landscape id={id} />
        </Layer>
      </div>
    </div>
  );
}

function Layer({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMax slice"
      focusable="false"
    >
      {children}
    </svg>
  );
}
