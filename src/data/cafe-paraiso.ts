import type { ImageItem, ScrollspyItem, SportRoute } from './types';

export const CAFE_HERO: ImageItem = {
  id: 'cafe-escalando',
  alt: 'Escalando en el sector Café Paraíso',
  caption: 'Café Paraíso — 900 m altitud',
  kind: 'photo',
};

export const CAFE_NAV: ScrollspyItem[] = [
  { id: 'acceso-viento', label: 'Acceso & Refugio Viento' },
  { id: 'croquis-vias', label: 'Croquis & Vías (1–8)' },
  { id: 'galeria', label: 'Galería (12)' },
];

export const CAFE_INTRO = [
  'Por encima del Sherpa a 10 minutos llegamos al "Café paraíso" a 900m de altitud.',
  'Un rincón agradable con unas vistas espectaculares de la costa de Alicante, donde podemos disfrutar de una escalada muy intensa con recorridos de unos 20m empezando con desplome de agujeros y columnas y luego más vertical con pequeñas regletas con grados que pueden parecer muy ajustados.',
  'Este sector surgió por la iniciativa de mi hermano Ralph, que abrió las tres primeras rutas "Café paraíso", "Indomable" y "Tequila Sunrise" con lo cual me vi en la tesitura de continuar con el trabajo y abrir más líneas.',
  'Los días que hace mucho aire en el Sherpa por encima de 20 km/h, aquí podemos encontrar refugio ya que se encuentra algo más recogido.',
  'El sol entra a las 9h y la sombra a las 14h.',
];

export const CAFE_CONTEXT_IMAGES: ImageItem[] = [
  { id: 'equipando-cafe-paraiso', alt: 'Equipando en Café Paraíso', caption: 'Equipando en Café Paraíso', kind: 'photo' },
  { id: 'cafe-paraiso-y-sherpa1', alt: 'Ubicación de Café Paraíso por encima del Sherpa', caption: 'Café Paraíso sobre el sector Sherpa', kind: 'topo' },
  { id: 'thumb-p5010001-1024', alt: 'Vista de la pared y costa de Alicante desde Café Paraíso', caption: 'Vistas desde Café Paraíso', kind: 'photo' },
];

export const CAFE_TOPO: ImageItem = {
  id: 'pared-cafe-paraiso-grados',
  alt: 'Croquis con grados de Café Paraíso',
  caption: 'Croquis — Café Paraíso (vías 1–8)',
  kind: 'topo',
};

export const CAFE_ROUTES: SportRoute[] = [
  { num: '1', name: 'Adrenalina', grade: '7a' },
  { num: '2', name: 'Anorexia vertical', grade: '7a+' },
  { num: '3', name: 'La guinda del pastel', grade: '7b' },
  { num: '4', name: 'Café paraíso', grade: '7b+', openers: 'Ralph Kammerlander' },
  { num: '5', name: 'Indomable', grade: '7c/+', openers: 'Ralph Kammerlander' },
  { num: '6', name: 'Tequila sunrise', grade: '7b+', openers: 'Ralph Kammerlander' },
  { num: '7', name: 'Café bombón', grade: '7c+' },
  { num: '8', name: 'Café expreso', grade: '7c' },
];

export const CAFE_GALLERY: ImageItem[] = [
  { id: 'thumb-pa290724-1024', alt: 'Escalada en Café Paraíso', caption: 'Café Paraíso', kind: 'photo' },
  { id: 'thumb-pa310617-1024', alt: 'Escalada en Café Paraíso', caption: 'Café Paraíso', kind: 'photo' },
  { id: 'thumb-pb160627-1024', alt: 'Escalada en Café Paraíso', caption: 'Café Paraíso', kind: 'photo' },
  { id: 'thumb-pa310623-1024', alt: 'Escalada en Café Paraíso', caption: 'Café Paraíso', kind: 'photo' },
  { id: 'thumb-pa290747-1024', alt: 'Escalada en Café Paraíso', caption: 'Café Paraíso', kind: 'photo' },
  { id: 'thumb-p4300048-1024', alt: 'Escalada en Café Paraíso', caption: 'Café Paraíso', kind: 'photo' },
  { id: 'thumb-p4300046-1024', alt: 'Escalada en Café Paraíso', caption: 'Café Paraíso', kind: 'photo' },
  { id: 'thumb-pa280713-1024', alt: 'Escalada en Café Paraíso', caption: 'Café Paraíso', kind: 'photo' },
  { id: 'thumb-pa280673-1024', alt: 'Escalada en Café Paraíso', caption: 'Café Paraíso', kind: 'photo' },
  { id: 'thumb-pa280671-1024', alt: 'Escalada en Café Paraíso', caption: 'Café Paraíso', kind: 'photo' },
  { id: 'thumb-pa290750-1024', alt: 'Escalada en Café Paraíso', caption: 'Café Paraíso', kind: 'photo' },
  { id: 'thumb-pa280651-1024', alt: 'Escalada en Café Paraíso', caption: 'Café Paraíso', kind: 'photo' },
];
