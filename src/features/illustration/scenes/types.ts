import type { ComponentType } from 'react';
import type { AuroraPalette } from '../primitives';

export interface LandscapeProps {
  /** Prefix for gradient, filter and clip ids, unique per illustration. */
  id: string;
}

export interface SceneDef {
  Landscape: ComponentType<LandscapeProps>;
  aurora: AuroraPalette | 'none';
}
