import type { CragOverview, ImageItem } from './types';
import { getSectorRegulation } from './regulations';

const rHome = getSectorRegulation('pena-home');
const rAlicante = getSectorRegulation('pena-alicante');
const rSherpaGroup = getSectorRegulation('sherpa-group');
const rCafe = getSectorRegulation('cafe-paraiso');
const rEsquenall = getSectorRegulation('esquenall');

export const SITE = {
  brand: "AK // CABEÇÓ D'OR",
  title: "Escalada-climbing Alicante — Alex Kammerlander",
  description:
    "Guía completa de escalada deportiva y multipitch en el Cabeçó d'Or (Busot, Alicante): Penya de l'Home, Peña Alicante, Sherpa, Sherpita, Café Paraíso y Esquenall.",
  youtube: 'https://www.youtube.com/@akamerlander73',
  author: 'Alex Kammerlander',
};

export const HERO_IMAGE: ImageItem = {
  id: 'equipando-rastas-repisa1',
  alt: "Equipando en la repisa de las paredes del Cabeçó d'Or",
  caption: "Equipando nuevas líneas en el Cabeçó d'Or",
  kind: 'photo',
};

export const INTRO_PARAGRAPHS = [
  'Este sitio web ha sido creado para dar información de las rutas que se han ido abriendo en los últimos años en este rincón de Alicante, en su mayoría por Alex Kammerlander.',
  'Las rutas que salen pueden sufrir modificaciones para su mejora en calidad y equipamiento, aún así no hay garantía absoluta de seguridad. Se recomienda revisar los croquis antes de realizar cualquiera de las rutas aquí descritas.',
];

export const RESTRICTION_2026 = {
  badge: 'AVISO REGULACIÓN 2026',
  title: 'NIDIFICACIÓN DEL ÁGUILA PERDICERA · BARRANCO DEL CALDERO',
  body: '2026 entre Enero - Junio queda temporalmente prohibida la escalada por nidificación del águila perdicera en los sectores que hay en el barranco del Caldero: Penya Alicante, Torre del Ojal, Cresta de las Jotas y Sherpita.',
  update: 'Mayo 2026: Queda abierto el Sherpa y Café Paraíso.',
  restrictedSectors: ['Penya Alicante', 'Torre del Ojal', 'Cresta de las Jotas', 'Sherpita'],
  openSectors: ['Sherpa', 'Café Paraíso', "Penya de l'Home", "Esquenall de l'Home"],
};

export const DISCLAIMER_PARAGRAPHS = [
  'El autor se exime de toda responsabilidad en cualquier acción que se realice con la información que aquí se ofrece.',
  'La escalada es un deporte potencialmente peligroso que requiere de los conocimientos técnicos precisos antes de realizar cualquier escalada.',
];

export const GENERAL_MAPS: ImageItem[] = [
  {
    id: 'panoramica-cabezo-mapas',
    alt: "Mapa panorámico de sectores en el Cabeçó d'Or",
    caption: "Panorámica general y situación de sectores — Cabeçó d'Or",
    kind: 'map',
  },
  {
    id: 'mapa-cabecisso3',
    alt: "Mapa de accesos del Cabeçó d'Or",
    caption: "Mapa topográfico de accesos desde el parking",
    kind: 'map',
  },
  {
    id: 'panoramica-total2-cabecisso-d-or',
    alt: "Panorámica total del Cabeçó d'Or",
    caption: "Panorámica total del Cabeçó d'Or",
    kind: 'map',
  },
];

export const CRAGS: CragOverview[] = [
  {
    id: 'pena-home',
    regId: 'pena-home',
    index: '01',
    name: "Penya de l'Home",
    shortName: 'Peña Home',
    slug: '/pena-home/deportiva',
    modalities: 'Deportiva + Multipitch',
    status2026: rHome.status,
    statusLabel: rHome.label,
    statusNote: rHome.note,
    approachTime: '1h – 1h15′',
    distance: '3 km',
    elevationGain: '450 m D+',
    altitude: '950 m',
    orientation: 'W / SW',
    sunInfo: 'Sol desde 12h–13h (invierno) / Sombra hasta 14h–15h (primavera)',
    windNotes:
      'Base muy a resguardo con aire del N / NW / E. Duro en enero-febrero si supera 20 km/h de Oeste y <10 °C en Busot.',
    gradeRange: '6a+ – 8b?',
    routeCount: '50+ largos',
    heroImage: {
      id: 'diablo-chorreras',
      alt: "Escalando chorreras en la Penya de l'Home",
      caption: "Penya de l'Home — Chorreras desplegadas sobre Busot",
      kind: 'photo',
    },
    galleryImages: [
      { id: 'panoramica-home-senderos1', alt: "Panorámica y senderos de Penya de l'Home", caption: "Panorámica de senderos de aproximación", kind: 'map' },
      { id: 'paredes-pintadas-home', alt: "Mapa de paredes de Penya de l'Home", caption: "Situación de las paredes", kind: 'topo' },
      { id: 'penya-home-parking', alt: "Parking de acceso a Penya de l'Home", caption: "Parking y arranque de pista", kind: 'map' },
      { id: 'penya-de-l-home-web', alt: "Vista general de Penya de l'Home", caption: "Vista general del muro", kind: 'photo' },
      { id: 'acceso-2', alt: "Croquis de acceso 2", caption: "Bifurcación hacia el racó de Seva", kind: 'map' },
      { id: 'acceso-1-copia', alt: "Croquis de acceso 1", caption: "Recorrido general desde el parking", kind: 'map' },
      { id: 'penia-home-senderos1', alt: "Senderos hacia el collado y paredes", caption: "Sendero desde el collado", kind: 'map' },
      { id: 'esquenall-y-home-1', alt: "Vista conjunta de Esquenall y Penya de l'Home", caption: "Esquenall y Penya de l'Home desde el collado", kind: 'map' },
    ],
    summary: [
      'PEÑA HOME: Desde el parking entre 1h y 1h15′ aprox. 950 m altitud, orientación Oeste y suroeste, sol a partir de las 13h.',
    ],
    seasonNotes: [
      'En Otoño-Invierno los días fríos con temperaturas máximas por debajo de 15 grados y con aire del Norte y NW y despejado se está de lujo, la base se encuentra a resguardo y podemos encontrar un rincón agradable con el calor del sol de invierno.',
      'Enero y febrero son meses fríos y de viento, cuando supera los 20km/h de Oeste y temperaturas máximas por debajo de 10 grados en Busot y la humedad del levante hacen que las condiciones sean duras.',
      'Abril-Mayo-Noviembre, son buenos meses para aprovechar las mañanas porque no hace frío.',
    ],
    links: [
      { label: 'DEPORTIVA', href: '/pena-home/deportiva', variant: 'sport' },
      { label: 'MULTIPITCH', href: '/pena-home/multipitch', variant: 'multipitch' },
    ],
  },
  {
    id: 'pena-alicante',
    regId: 'pena-alicante',
    index: '02',
    name: 'Peña Alicante',
    shortName: 'Peña Alicante',
    slug: '/pena-alicante/deportiva',
    modalities: 'Deportiva + Multipitch',
    status2026: rAlicante.status,
    statusLabel: rAlicante.label,
    statusNote: rAlicante.note,
    approachTime: '20′',
    altitude: 'Barranco Caldero',
    orientation: 'NW',
    sunInfo: 'Sombra de mañana. Sol desde 15h en verano; sin sol en invierno.',
    windNotes:
      'La roca naranja absorbe humedad nocturna en julio-agosto. El aire de levante (~12h) seca rápido la pared.',
    gradeRange: 'V – 8b+',
    routeCount: '54 dep. / 10 multi.',
    heroImage: {
      id: 'img-6737',
      alt: 'Paredes de Peña Alicante',
      caption: 'Peña Alicante desde el Barranco del Caldero',
      kind: 'photo',
    },
    galleryImages: [
      { id: 'img-6737', alt: 'Vista general de Peña Alicante', caption: 'Peña Alicante', kind: 'photo' },
      { id: 'penia-chorreras1', alt: 'Sector Chorreras en Peña Alicante', caption: 'Chorreras en la base de Peña Alicante', kind: 'photo' },
    ],
    summary: [
      'PEÑA ALICANTE: Desde el parking 20′.',
      'Orientación Noroeste, en verano el sol entra a las 15h y en Otoño ya por la tarde y en Invierno ya no da el sol. Pared que absorbe mucho la humedad del ambiente sobre todo la roca naranja, por lo que en agosto se humedece bastante, sobre las 12h el aire del levante seca muy rápido la pared.',
    ],
    links: [
      { label: 'DEPORTIVA', href: '/pena-alicante/deportiva', variant: 'sport' },
      { label: 'MULTIPITCH', href: '/pena-alicante/multipitch', variant: 'multipitch' },
    ],
  },
  {
    id: 'sherpa',
    regId: 'sherpa-group',
    index: '03',
    name: 'Sherpa & Sherpita',
    shortName: 'Sherpa',
    slug: '/sherpa',
    modalities: 'Deportiva',
    status2026: rSherpaGroup.status,
    statusLabel: rSherpaGroup.label,
    statusNote: rSherpaGroup.note,
    approachTime: '35′',
    distance: '1,7 km',
    elevationGain: '300 m D+',
    altitude: '830 m',
    orientation: 'E',
    sunInfo: 'Sombra a partir de las 14h.',
    windNotes:
      'Expuesto al aire. En días de mucho viento (>20 km/h) encontraréis refugio en Café Paraíso (10 min arriba).',
    gradeRange: '6c – 8b+',
    routeCount: '37 + 8 vías',
    heroImage: {
      id: 'escalada-sherpa-arreglada',
      alt: 'Escalada en el sector Sherpa',
      caption: 'Sector Sherpa — Muro de continuidad',
      kind: 'photo',
    },
    galleryImages: [
      { id: 'escalada-sherpa-arreglada', alt: 'Escalando en el muro del Sherpa', caption: 'Sector Sherpa', kind: 'photo' },
      { id: 'sherpa-subida1', alt: 'Subida por el barranco del Caldero hacia el Sherpa', caption: 'Aproximación por el barranco del Caldero', kind: 'photo' },
    ],
    summary: [
      'SHERPA: Desde el parking 35′. 830m altitud.',
      'Orientación Este, tendremos sombra a partir de las 14h, el Sherpa está más expuesto al aire, los días de mucho viento encontramos refugio en el Café paraíso. Desde el parking caminar por la pista de tierra 5 min y al final de la rampa sale un camino a la derecha que lleva al barranco del caldero y vemos la Peña Alicante, seguir el camino que va por medio del barranco.',
    ],
    links: [{ label: 'VER SHERPA & SHERPITA', href: '/sherpa', variant: 'sport' }],
  },
  {
    id: 'cafe-paraiso',
    regId: 'cafe-paraiso',
    index: '04',
    name: 'Café Paraíso',
    shortName: 'Café Paraíso',
    slug: '/cafe-paraiso',
    modalities: 'Deportiva',
    status2026: rCafe.status,
    statusLabel: rCafe.label,
    statusNote: rCafe.note,
    approachTime: '45′ (10′ sobre Sherpa)',
    altitude: '900 m',
    orientation: 'E / SE',
    sunInfo: 'Sol desde 9h · Sombra a partir de 14h.',
    windNotes:
      'Refugio natural los días que hace mucho aire en el Sherpa (>20 km/h).',
    gradeRange: '7a – 7c+',
    routeCount: '8 vías',
    heroImage: {
      id: 'cafe-escalando',
      alt: 'Escalando en Café Paraíso con vistas a la costa de Alicante',
      caption: 'Café Paraíso a 900 m de altitud',
      kind: 'photo',
    },
    galleryImages: [
      { id: 'cafe-paraiso-y-sherpa1', alt: 'Ubicación de Café Paraíso respecto a Sherpa', caption: 'Café Paraíso sobre el Sherpa', kind: 'map' },
    ],
    summary: [
      'Por encima del Sherpa a 10 minutos llegamos al "Café paraíso" a 900m de altitud.',
      'Un rincón agradable con unas vistas espectaculares de la costa de Alicante, donde podemos disfrutar de una escalada muy intensa con recorridos de unos 20m empezando con desplome de agujeros y columnas y luego más vertical con pequeñas regletas.',
    ],
    links: [{ label: 'VER CAFÉ PARAÍSO', href: '/cafe-paraiso', variant: 'sport' }],
  },
  {
    id: 'esquenall',
    regId: 'esquenall',
    index: '05',
    name: "Esquenall de l'Home",
    shortName: 'Esquenall',
    slug: '/esquenall',
    modalities: 'Deportiva',
    status2026: rEsquenall.status,
    statusLabel: rEsquenall.label,
    statusNote: rEsquenall.note,
    approachTime: '45′',
    altitude: '710 m',
    orientation: 'W',
    sunInfo: 'Sol a partir de las 14h.',
    windNotes: 'Pared más expuesta al aire; los días de viento fuerte se notará bastante.',
    gradeRange: '6a+ – 8a',
    routeCount: '22 vías',
    heroImage: {
      id: 'esquenall-muro-1024',
      alt: "Muro de Esquenall de l'Home",
      caption: "Esquenall de l'Home — Orientación Oeste",
      kind: 'photo',
    },
    galleryImages: [
      { id: 'esquenall-muro-1024', alt: "Pared principal de Esquenall de l'Home", caption: "Muro principal del Esquenall", kind: 'photo' },
    ],
    summary: [
      'ESQUENALL: Desde el parking 45′ aprox. Orientación Oeste, 710m altitud. Sol a partir de las 14h. La pared está más expuesta al aire con lo cual los días de viento fuerte se notará bastante.',
    ],
    links: [{ label: 'VER ESQUENALL', href: '/esquenall', variant: 'sport' }],
  },
];
