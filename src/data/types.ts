import type { SectorRegId } from './regulations';

export interface ImageItem {
  id: string;
  alt: string;
  caption?: string;
  kind?: 'topo' | 'map' | 'photo' | 'legend';
}

export interface SportRoute {
  num: string;
  name: string;
  grade: string;
  gradeR1?: string;
  gradeR2?: string;
  length?: string;
  lengthR1?: string;
  lengthR2?: string;
  draws?: string;
  drawsR1?: string;
  drawsR2?: string;
  notes?: string;
  byAlex?: boolean;
  openers?: string;
}

export interface MultipitchPitch {
  label: string;
  grade: string;
  length?: string;
  draws?: string;
  description: string;
}

export interface MultipitchRoute {
  id: string;
  num?: string;
  name: string;
  wall?: string;
  maxGrade: string;
  totalLength?: string;
  draws?: string;
  gearNotes?: string[];
  summary?: string;
  descent?: string;
  pitches: MultipitchPitch[];
  images: ImageItem[];
}

export type Status2026 = 'open' | 'restricted' | 'partial';

export interface CragLink {
  label: string;
  href: string;
  variant?: 'sport' | 'multipitch' | 'default';
}

export interface CragOverview {
  id: string;
  regId: SectorRegId;
  index: string;
  name: string;
  shortName: string;
  slug: string;
  modalities: string;
  status2026: Status2026;
  statusLabel: string;
  statusNote: string;
  approachTime: string;
  distance?: string;
  elevationGain?: string;
  altitude: string;
  orientation: string;
  sunInfo: string;
  windNotes: string;
  gradeRange: string;
  routeCount: string;
  heroImage: ImageItem;
  galleryImages: ImageItem[];
  summary: string[];
  seasonNotes?: string[];
  links: CragLink[];
}

export interface ScrollspyItem {
  id: string;
  label: string;
}

export interface GlobalRouteEntry {
  name: string;
  num: string;
  grade: string;
  gradeBucket: 'V-6c+' | '7a-7b+' | '7c-7c+' | '8a+';
  length?: string;
  draws?: string;
  crag: string;
  cragSlug: string;
  subsector: string;
  modality: 'deportiva' | 'multipitch';
  url: string;
  anchor: string;
  status2026: Status2026;
  regId: SectorRegId;
  byAlex?: boolean;
  notes?: string;
}

export interface ImageDimensions {
  width: number;
  height: number;
}
