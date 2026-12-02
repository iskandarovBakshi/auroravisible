import { About } from './About';
import { Abisko } from './Abisko';
import { Compare } from './Compare';
import { Fairbanks } from './Fairbanks';
import { Faq } from './Faq';
import { Globe } from './Globe';
import { Home } from './Home';
import { Legal } from './Legal';
import { Lofoten } from './Lofoten';
import { Methodology } from './Methodology';
import { Reykjavik } from './Reykjavik';
import { Rovaniemi } from './Rovaniemi';
import { Storm } from './Storm';
import { Tromso } from './Tromso';
import { Yellowknife } from './Yellowknife';
import { Levi } from './Levi';
import { Saariselka } from './Saariselka';
import { Whitehorse } from './Whitehorse';
import type { SceneDef } from './types';

export const DESTINATION_SCENE_IDS = [
  'tromso',
  'lofoten',
  'abisko',
  'rovaniemi',
  'reykjavik',
  'fairbanks',
  'yellowknife',
  'saariselka',
  'levi',
  'whitehorse',
] as const;

export const PAGE_SCENE_IDS = [
  'home',
  'destinations',
  'compare',
  'storm',
  'methodology',
  'faq',
  'about',
  'legal',
] as const;

export type SceneId = (typeof DESTINATION_SCENE_IDS)[number] | (typeof PAGE_SCENE_IDS)[number];

export const SCENES: Record<SceneId, SceneDef> = {
  tromso: { Landscape: Tromso, aurora: 'classic' },
  lofoten: { Landscape: Lofoten, aurora: 'classic' },
  abisko: { Landscape: Abisko, aurora: 'classic' },
  rovaniemi: { Landscape: Rovaniemi, aurora: 'classic' },
  reykjavik: { Landscape: Reykjavik, aurora: 'classic' },
  fairbanks: { Landscape: Fairbanks, aurora: 'classic' },
  yellowknife: { Landscape: Yellowknife, aurora: 'classic' },
  saariselka: { Landscape: Saariselka, aurora: 'classic' },
  levi: { Landscape: Levi, aurora: 'classic' },
  whitehorse: { Landscape: Whitehorse, aurora: 'classic' },
  home: { Landscape: Home, aurora: 'classic' },
  destinations: { Landscape: Globe, aurora: 'faint' },
  compare: { Landscape: Compare, aurora: 'none' },
  storm: { Landscape: Storm, aurora: 'storm' },
  methodology: { Landscape: Methodology, aurora: 'faint' },
  faq: { Landscape: Faq, aurora: 'classic' },
  about: { Landscape: About, aurora: 'classic' },
  legal: { Landscape: Legal, aurora: 'faint' },
};

export function isSceneId(value: string): value is SceneId {
  return Object.hasOwn(SCENES, value);
}
