/** Shared domain types for the aurora visibility engine. */

export interface Coords {
  lat: number;
  lon: number;
}

export interface Viewspot {
  name: string;
  coords: Coords;
  description: string;
  travelTime?: string;
}

export interface Webcam {
  name: string;
  url: string;
  /** Set when the camera is a YouTube live stream to embed on the page. */
  youtubeId?: string;
}

export interface Tour {
  title: string;
  url: string;
  provider: 'getyourguide' | 'viator' | 'klook';
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Destination {
  slug: string;
  name: string;
  country: string;
  /** Country flag emoji shown in compact listings */
  flag: string;
  coords: Coords;
  /** IANA timezone, e.g. "Europe/Oslo" */
  timezone: string;
  /** Corrected geomagnetic latitude, degrees */
  magLat: number;
  /** Kp index at which aurora is typically visible overhead */
  kpThreshold: number;
  tagline: string;
  intro: string;
  viewspots: Viewspot[];
  webcams: Webcam[];
  tours: Tour[];
  faq: FaqItem[];
  /** Hand-set sky map area; derived from the viewspots when absent */
  mapBounds?: { south: number; west: number; north: number; east: number };
}

/** One 3-hour entry from the NOAA SWPC Kp forecast. */
export interface KpEntry {
  /** Block start, UTC */
  timeUtc: string;
  kp: number;
  kind: 'observed' | 'estimated' | 'predicted';
  /** True when the value comes from the crude 27-day outlook (days 4+). */
  lowConfidence?: boolean;
}

/** One hour of cloud forecast. Percentages 0-100. */
export interface CloudHour {
  /** Hour start, UTC ISO string */
  timeUtc: string;
  low: number;
  mid: number;
  high: number;
  total: number;
}

export type FactorName = 'darkness' | 'geomagnetic' | 'sky' | 'moon';

export interface FactorSet {
  darkness: number;
  geomagnetic: number;
  sky: number;
  moon: number;
}

export interface BlockScore {
  /** Block start, UTC ISO */
  startUtc: string;
  /** Block end, UTC ISO */
  endUtc: string;
  /** 0-10, one decimal */
  score: number;
  factors: FactorSet;
  kp: number;
  kpKind: KpEntry['kind'];
  lowConfidence: boolean;
}

export interface NightScore {
  /** Local calendar date the night begins on, YYYY-MM-DD */
  dateLocal: string;
  /** 0-10, one decimal: max over the night's blocks */
  score: number;
  /** Block achieving the max, null if no dark blocks */
  bestBlock: BlockScore | null;
  /** Weakest factor at the best block */
  limitingFactor: FactorName | null;
  blocks: BlockScore[];
  /** False when any block relies on the 27-day outlook (days 4+) */
  highConfidence: boolean;
}
