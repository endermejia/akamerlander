import type { ImageItem, ScrollspyItem, SportRoute } from './types';

export const ESQUENALL_HERO: ImageItem = {
  id: 'esquenall-muro-1024',
  alt: "Muro principal de Esquenall de l'Home",
  caption: "Esquenall de l'Home — 710 m altitud · Orientación W",
  kind: 'photo',
};

export const ESQUENALL_NAV: ScrollspyItem[] = [
  { id: 'acceso-mapas', label: 'Acceso & Mapas' },
  { id: 'historia', label: 'Historia' },
  { id: 'croquis-vias', label: 'Croquis & Vías (1–21)' },
];

export const ESQUENALL_ACCESS = [
  'Desde el parking son 45 minutos, caminamos la pista de tierra que va por debajo de las paredes y pasada una casa llegamos a un cruce en unos 20 minutos, continuamos por el camino que sube a la derecha y llegamos a otra casa con una barca, veremos a la derecha señalizado el desvío de la cumbre del cabezó de Or, continuamos el camino que sube por detrás de la casa y llegamos al collado, donde veremos la pared del Esquenall un poco más abajo, tomamos la senda que sale a nuestra derecha y va bajando.',
];

export const ESQUENALL_ACCESS_IMAGES: ImageItem[] = [
  { id: 'esquenall-y-home-1', alt: "Vista conjunta de Esquenall y Penya de l'Home", caption: "Esquenall y Penya de l'Home desde el sendero", kind: 'map' },
  { id: 'panoramica-home-senderos1', alt: "Panorámica de senderos de aproximación", caption: 'Panorámica de senderos hacia el collado', kind: 'map' },
  { id: 'penia-home-senderos1', alt: 'Bajada al Esquenall desde el collado', caption: 'Desvío desde el collado hacia el Esquenall', kind: 'map' },
];

export const ESQUENALL_HISTORY = [
  "Este sector fue descubierto por \"Sucina\" y \"Agustín\" a primeros del 2000, equipando dos líneas y no fue hasta el año 2016 cuando \"Roberto\" volvió para continuar con la apertura de nuevas líneas, quedando un rincón agradable para los días de invierno por su orientación Oeste. Los días de mucho aire se nota bastante.",
];

export const ESQUENALL_TOPOS: ImageItem[] = [
  { id: 'esquenall-croquis', alt: "Croquis general de Esquenall de l'Home", caption: "Croquis — Esquenall de l'Home (1–21)", kind: 'topo' },
  { id: 'esquenall-dere', alt: 'Parte derecha del muro del Esquenall', caption: 'Muro derecho — Esquenall', kind: 'topo' },
];

export const ESQUENALL_ROUTES: SportRoute[] = [
  { num: '1', name: 'Punto rojo Billy', grade: '7b' },
  { num: '2', name: 'ZZ top', grade: '7a+' },
  { num: '3', name: 'Hueva de Maruca', grade: '7c', gradeR1: '7b+' },
  { num: '4', name: 'Grufan poder te dará', grade: '7b+', gradeR1: '7a+' },
  { num: '5', name: 'Damecuerda.com', grade: '7c+', gradeR1: '7a+' },
  { num: '6', name: 'De Agus.es', grade: '7b+' },
  { num: '7', name: 'Chilam Galdrán', grade: '7c' },
  { num: '8', name: 'Tulson Tolf', grade: '7b' },
  { num: '9', name: 'Sucina', grade: '7b+' },
  { num: '10', name: 'Vicentina', grade: '7a+' },
  { num: '10*', name: 'Vicentina pal Sucina', grade: '7b' },
  { num: '11', name: 'Alberto Chorén', grade: '7b+' },
  { num: '12', name: 'Cansino mediterráneo', grade: '7a+' },
  { num: '13', name: 'Suríto', grade: '6c+' },
  { num: '14', name: 'The Margalef teacher', grade: '8a' },
  { num: '15', name: 'Maleta bomba', grade: '7b+' },
  { num: '16', name: 'Geotécnica Orós', grade: '8a' },
  { num: '17', name: 'El hombre tranquilo', grade: '7b' },
  { num: '18', name: 'La piedra Rosela', grade: '7a+' },
  { num: '19', name: 'Climbingarden', grade: '6c' },
  { num: '20', name: 'Km 0', grade: '6b' },
  { num: '21', name: "Esquenall de L'Home", grade: '6a+' },
];
