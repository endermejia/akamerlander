import type { GlobalRouteEntry, MultipitchRoute, SportRoute } from './types';
import { getSectorRegulation, type SectorRegId } from './regulations';
import { gradeBucket } from './helpers';
import {
  MURO_PRINCIPAL_ROUTES,
  PARED_IZQ_ROUTES,
  REPISA_IZQ_ROUTES,
  REPISA_ROUTES,
} from './pena-home-deportiva';
import { PARED_DERECHA_MULTI, PARED_IZQUIERDA_MULTI } from './pena-home-multipitch';
import { CANAL_ROUTES, CONTRAF_ROUTES } from './pena-alicante-deportiva';
import {
  ALICANTE_MULTI_CARNE_GROUP,
  ALICANTE_MULTI_CONTRAF_GROUP,
  ALICANTE_MULTI_REPISA_GROUP,
} from './pena-alicante-multipitch';
import { SHERPA_ROUTES, SHERPITA_ROUTES } from './sherpa';
import { CAFE_ROUTES } from './cafe-paraiso';
import { ESQUENALL_ROUTES } from './esquenall';

function fromSport(
  routes: SportRoute[],
  crag: string,
  cragSlug: string,
  subsector: string,
  url: string,
  anchor: string,
  regId: SectorRegId,
): GlobalRouteEntry[] {
  const status2026 = getSectorRegulation(regId).status;
  return routes.map((r) => ({
    name: r.name,
    num: r.num,
    grade: r.grade,
    gradeBucket: gradeBucket(r.grade),
    length: r.length ?? r.lengthR2 ?? r.lengthR1,
    draws: r.draws ?? r.drawsR2 ?? r.drawsR1,
    crag,
    cragSlug,
    subsector,
    modality: 'deportiva',
    url,
    anchor,
    status2026,
    regId,
    byAlex: r.byAlex,
    notes: [r.notes, r.openers].filter(Boolean).join(' · ') || undefined,
  }));
}

function fromMulti(
  routes: MultipitchRoute[],
  crag: string,
  cragSlug: string,
  url: string,
  regId: SectorRegId,
): GlobalRouteEntry[] {
  const status2026 = getSectorRegulation(regId).status;
  return routes.map((r) => ({
    name: r.name,
    num: r.num ?? 'M',
    grade: r.maxGrade,
    gradeBucket: gradeBucket(r.maxGrade),
    length: r.totalLength,
    draws: r.draws,
    crag,
    cragSlug,
    subsector: r.wall ?? 'Multipitch',
    modality: 'multipitch',
    url,
    anchor: r.id,
    status2026,
    regId,
    notes: r.summary,
  }));
}

export const ALL_ROUTES: GlobalRouteEntry[] = [
  ...fromSport(MURO_PRINCIPAL_ROUTES, "Penya de l'Home", 'pena-home', 'Muro Principal', '/pena-home/deportiva', 'muro-principal', 'pena-home'),
  ...fromSport(REPISA_ROUTES, "Penya de l'Home", 'pena-home', 'Desde la Repisa', '/pena-home/deportiva', 'repisa', 'pena-home'),
  ...fromSport(PARED_IZQ_ROUTES, "Penya de l'Home", 'pena-home', 'Pared Izquierda', '/pena-home/deportiva', 'pared-izquierda', 'pena-home'),
  ...fromSport(REPISA_IZQ_ROUTES, "Penya de l'Home", 'pena-home', 'Repisa Izquierda', '/pena-home/deportiva', 'repisa-izquierda', 'pena-home'),
  ...fromMulti(PARED_IZQUIERDA_MULTI, "Penya de l'Home", 'pena-home', '/pena-home/multipitch', 'pena-home'),
  ...fromMulti(PARED_DERECHA_MULTI, "Penya de l'Home", 'pena-home', '/pena-home/multipitch', 'pena-home'),
  ...fromSport(CANAL_ROUTES, 'Peña Alicante', 'pena-alicante', 'Canal / Repisa (1–29)', '/pena-alicante/deportiva', 'canal-repisa', 'pena-alicante'),
  ...fromSport(CONTRAF_ROUTES, 'Peña Alicante', 'pena-alicante', 'Contrafuerte / Chorreras (30–54)', '/pena-alicante/deportiva', 'contrafuerte', 'pena-alicante'),
  ...fromMulti(ALICANTE_MULTI_CARNE_GROUP, 'Peña Alicante', 'pena-alicante', '/pena-alicante/multipitch', 'pena-alicante'),
  ...fromMulti(ALICANTE_MULTI_REPISA_GROUP, 'Peña Alicante', 'pena-alicante', '/pena-alicante/multipitch', 'pena-alicante'),
  ...fromMulti(ALICANTE_MULTI_CONTRAF_GROUP, 'Peña Alicante', 'pena-alicante', '/pena-alicante/multipitch', 'pena-alicante'),
  ...fromSport(SHERPA_ROUTES, 'Sherpa', 'sherpa', 'Sector Sherpa', '/sherpa', 'sector-sherpa', 'sherpa'),
  ...fromSport(SHERPITA_ROUTES, 'Sherpita', 'sherpita', 'Sector Sherpita', '/sherpa', 'sector-sherpita', 'sherpita'),
  ...fromSport(CAFE_ROUTES, 'Café Paraíso', 'cafe-paraiso', 'Café Paraíso', '/cafe-paraiso', 'croquis-vias', 'cafe-paraiso'),
  ...fromSport(ESQUENALL_ROUTES, "Esquenall de l'Home", 'esquenall', "Esquenall de l'Home", '/esquenall', 'croquis-vias', 'esquenall'),
];

export const TOTAL_ROUTES_COUNT = ALL_ROUTES.length;
