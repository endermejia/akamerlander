import type { ImageItem, ScrollspyItem, SportRoute } from './types';

export const SHERPA_HERO: ImageItem = {
  id: 'img-6768',
  alt: 'Muro principal del sector Sherpa en Alicante',
  caption: 'Sector Sherpa — 830 m altitud',
  kind: 'photo',
};

export const SHERPA_NAV: ScrollspyItem[] = [
  { id: 'acceso-historia', label: 'Acceso & Historia' },
  { id: 'sector-sherpa', label: 'Sherpa (1–37)' },
  { id: 'sector-sherpita', label: 'Sherpita (1–7)' },
  { id: 'galeria', label: 'Galería (13)' },
];

export const SHERPA_INTRO = [
  'Mayo del 2026 se puede escalar en Sherpa y Café Paraíso.',
  'Desde el parking caminar por la pista de tierra 5 min y al final de la rampa sale un camino a la derecha que lleva al barranco del caldero y vemos la Peña Alicante, seguir el camino que va por medio del barranco: en total 35 min, 1,7 km y 300 m de desnivel, situado a 830 m de altitud.',
  'En el año 2003 comencé a abrir las primeras líneas: "Sherpa" que da nombre al sector, "Canario" y "Guanche" y no fue hasta el 2009 que volví a retomar el equipamiento, contando a día de hoy con 37 vías de dificultades comprendidas entre el 6c y el 8b+.',
  'Se trata de un muro semi-desplomado donde la continuidad es el factor predominante; las características y color de la roca hacen complicada la escalada a vista en algunas vías porque no se intuyen las regletas.',
];

export const SHERPA_CREDITS = [
  '"Situación embarazosa" y "¿Dónde están mis amigos?": con Anaya.',
  'José López "Sucina": apertura de "Ermitaña", primeros 10 metros de "Viejos chochos", tramo medio de "Aquí hay turrón" y principio de "Los Motivados".',
  'Con Oscar: "Dj. Cox".',
  'Con Alberto Gil "Friki": comienzo de "Aquí hay turrón".',
  'Con Ralph: "Pantera rosa", "The Flintstones", "Metal Hammer", "Rock n\'roll".',
  'Con Roberto López: "Game Over".',
  'Resto de vías equipadas por Alex Kammerlander.',
];

export const SHERPA_TOPOS: ImageItem[] = [
  { id: 'subiendo-sherpa', alt: 'Camino de subida al sector Sherpa', caption: 'Subida hacia el sector Sherpa', kind: 'photo' },
  { id: 'sherpa', alt: 'Croquis del sector Sherpa (vías 1 a 37)', caption: 'Croquis completo — Sector Sherpa (1–37)', kind: 'topo' },
  { id: 'img-6776', alt: 'Pared del sector Sherpa', caption: 'Vista frontal del muro del Sherpa', kind: 'photo' },
  { id: 'sherpa-escalada1', alt: 'Escalando en el sector Sherpa', caption: 'Escalada en el Sherpa', kind: 'photo' },
  { id: 'sherpa-y-sherpita', alt: 'Situación de Sherpa y Sherpita', caption: 'Relación entre Sherpa y Sherpita', kind: 'topo' },
];

export const SHERPA_ROUTES: SportRoute[] = [
  { num: '1', name: 'Dulces sueños', grade: '6c' },
  { num: '2', name: 'Pata de cabra', grade: '6c+' },
  { num: '3', name: 'Situación embarazosa', grade: '6c+', openers: 'con Anaya' },
  { num: '4', name: '¿Dónde están mis amigos?', grade: '7a', openers: 'con Anaya' },
  { num: '5', name: 'Error de cálculo', grade: '7a+/b' },
  { num: '6', name: 'Que te pierde la boquita', grade: '7b+' },
  { num: '7', name: 'Maneras de vivir', grade: '7c' },
  { num: '8', name: 'Viejos chochos', grade: '7a', openers: 'primeros 10m Sucina' },
  { num: '9', name: 'Pantera rosa', grade: '6c+', openers: 'con Ralph' },
  { num: '10', name: 'Sangre y sudor', grade: '6c+' },
  { num: '11', name: 'Aquí hay turrón', grade: '7a+', openers: 'con Friki y Sucina' },
  { num: '12', name: 'Homenaje al guanche Nene', grade: '7b' },
  { num: '13', name: 'Aires patagónicos', grade: '7b/+' },
  { num: '14', name: 'Arrecife de coral', grade: '7a+' },
  { num: '15', name: 'La Orotava', grade: '7b+' },
  { num: '16', name: 'Guachinche', grade: '8a' },
  { num: '17', name: 'Game Over', grade: '8a', openers: 'con Roberto López' },
  { num: '18', name: 'Chicharrero', grade: '8a+' },
  { num: '19', name: 'Dj "Cox"', grade: '8a+', openers: 'con Oscar' },
  { num: '20', name: 'La ventana del diablo', grade: '8a' },
  { num: '21', name: 'Los motivados', grade: '8b+', openers: 'inicio Sucina' },
  { num: '22', name: 'Soltero y con taladro', grade: '8a+' },
  { num: '23', name: 'Come gofio', grade: '8a' },
  { num: '24', name: 'Ermitaña', grade: '8a+', openers: 'con José López "Sucina"' },
  { num: '25', name: 'Mojo verde', grade: '8a+' },
  { num: '26', name: 'Mojo picón', grade: '8a' },
  { num: '27', name: 'Guanche', grade: '8a/+' },
  { num: '28', name: 'Canario', grade: '8a+' },
  { num: '29', name: 'Sherpa', grade: '7c' },
  { num: '30', name: 'A ritmo de trance', grade: '7b+' },
  { num: '31', name: 'The Flintstones', grade: '7a+', openers: 'con Ralph' },
  { num: '32', name: 'Metal Hammer', grade: '7a+', openers: 'con Ralph' },
  { num: '33', name: 'Fustígame', grade: '7a' },
  { num: '34', name: "Rock n'roll", grade: '7a+', openers: 'con Ralph' },
  { num: '35', name: 'Dulce castigo', grade: '7a+' },
  { num: '36', name: 'Gozando', grade: '7a+' },
  { num: '37', name: 'Destroy everything', grade: '6c+/7a' },
];

export const SHERPITA_INTRO = [
  'Antes de llegar al Sherpa encontramos una primera pared abierta en el año 2012 por Roberto López, Jorge Orós, Pablo Mora y Jorge Soriano.',
  'Escalada de regletas y poco desplome, buenas vías sin tener que subir hasta el Sherpa y recogido del viento cuando sube por el barranco.',
];

export const SHERPITA_TOPO: ImageItem = {
  id: 'sherpita-2',
  alt: 'Croquis del sector Sherpita',
  caption: 'Croquis — Sector Sherpita',
  kind: 'topo',
};

export const SHERPITA_ROUTES: SportRoute[] = [
  { num: '1', name: 'De la O', grade: '7c' },
  { num: '1*', name: 'Variante (De la O)', grade: '7c' },
  { num: '2', name: 'Eyaculador precox', grade: '6c' },
  { num: '3', name: 'Peligro de extinción', grade: '7a+' },
  { num: '4', name: 'Aguila rosa', grade: '7a+' },
  { num: '5', name: 'Grufandinorock', grade: '7a' },
  { num: '6', name: 'La terracita', grade: '7a/+' },
  { num: '7', name: 'La vía en rosa', grade: '7a' },
];

export const SHERPA_GALLERY: ImageItem[] = [
  { id: 'motivados3', alt: 'Escalando Los motivados en Sherpa', caption: 'Los motivados — Sherpa', kind: 'photo' },
  { id: 'sherpa-irene2', alt: 'Irene escalando en Sherpa', caption: 'Irene en Sherpa', kind: 'photo' },
  { id: '2f98ac08-bd69-4c56-847e-5092e48fdcae', alt: 'Escalada en el muro del Sherpa', caption: 'Sherpa', kind: 'photo' },
  { id: 'motivados1', alt: 'Secuencia en Los motivados', caption: 'Los motivados — Sherpa', kind: 'photo' },
  { id: 'sherpa-calentar2', alt: 'Calentamiento en el Sherpa', caption: 'Sherpa', kind: 'photo' },
  { id: '000f21aa-f128-4ef0-99f9-b812985c878a-1-201-a', alt: 'Movimiento en regletas en Sherpa', caption: 'Sherpa', kind: 'photo' },
  { id: 'motivados2', alt: 'Progresión en Los motivados', caption: 'Los motivados — Sherpa', kind: 'photo' },
  { id: 'sherpa-calentar1', alt: 'Vías de calentamiento en Sherpa', caption: 'Sherpa', kind: 'photo' },
  { id: '2a27ce1a-aeeb-43da-8b6f-97dd894f1bdb', alt: 'Escalada en Sherpa', caption: 'Sherpa', kind: 'photo' },
  { id: 'motivados-5', alt: 'Los motivados parte alta', caption: 'Los motivados — Sherpa', kind: 'photo' },
  { id: 'sherpa-escalando-3', alt: 'Escalador en Sherpa', caption: 'Sherpa', kind: 'photo' },
  { id: 'sherpa-contraluz', alt: 'Contraluz en el Sherpa', caption: 'Contraluz — Sherpa', kind: 'photo' },
  { id: 'sherpa-calentar', alt: 'Escalada de calentamiento en Sherpa', caption: 'Sherpa', kind: 'photo' },
];
