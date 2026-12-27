import type { ImageItem, MultipitchRoute, ScrollspyItem } from './types';

export const PENA_ALICANTE_MULTI_HERO: ImageItem = {
  id: 'penia-alic-arriba',
  alt: 'Parte alta de Peña Alicante',
  caption: 'Peña Alicante — Vías de Multipitch',
  kind: 'photo',
};

export const PENA_ALICANTE_MULTI_NAV: ScrollspyItem[] = [
  { id: 'acceso-multi', label: 'Acceso & Descuelgues' },
  { id: 'carne-zaperoco', label: 'Carne Fiesta & Zaperoco' },
  { id: 'repisa-vias', label: 'Desde Repisa' },
  { id: 'contrafuerte-vias', label: 'Terapia & Contrafuerte' },
  { id: 'descenso', label: 'Descenso desde cumbre' },
];

export const ACCESS_TEXT = [
  'Desde el parking coger la pista de tierra unos 100m hasta el final de la cuesta y coger la senda que sale a la derecha hacia el barranco del caldero y continuar hasta encontrarnos bajo la pared donde sale una senda que sube a la base, 20 minutos aprox.',
];

export const ACCESS_IMAGES: ImageItem[] = [
  { id: 'terapia83', alt: 'Escalando en Peña Alicante', caption: 'Peña Alicante — Pared principal', kind: 'photo' },
  { id: 'pea-a-alicante-vias-largas', alt: 'Croquis general vías largas Peña Alicante', caption: 'Croquis general — Vías largas Peña Alicante', kind: 'topo' },
];

export const DESCUELGUES_TEXT = [
  'Esto nos indica que hay descuelgues con cadena en las vías.',
  'Están situados en lugares en los que no haya roce al bajar y en algunas vías están justo por debajo de la repisa en la que se hace reunión de pared.',
  'Las reuniones "R" están situadas en lugares con algo de repisa para más comodidad aunque se recomienda guindola.',
  '"Infierno", "Cortocircuito", "Ay, mi cabeza!" hay descuelgues intermedios a mitad del tercer largo ya que se pueden escalar del tirón el segundo largo y parte del tercero, resultando 50m de escalada que con cuerda de 100m, nos permite volver a bajar a la repisa del primer largo.',
  'En el tercer largo de las vías "Cortocircuito" y "Terapia en la tapia" si queremos repetir el tercer largo encontraremos un descuelgue a los 45m llevar cuerda de 100 m, la repisa de reunión de pared se encuentra 11m más arriba.',
];

export const DESCUELGUES_IMAGES: ImageItem[] = [
  { id: 'croquis-largos-repisa-jpg', alt: 'Croquis largos desde la repisa', caption: 'Esquema — Largos desde la repisa', kind: 'topo' },
  { id: 'cadena-azul', alt: 'Símbolo de cadena azul indicando descuelgue', caption: 'Descuelgue equipado con cadena', kind: 'legend' },
  { id: 'descuelgue', alt: 'Ejemplo de descuelgue', caption: 'Descuelgue situado para evitar roce', kind: 'legend' },
];

export const ALICANTE_MULTI_CARNE_GROUP: MultipitchRoute[] = [
  {
    id: 'carne-fiesta',
    name: 'Carne Fiesta',
    wall: 'Zona Derecha / Chorreras',
    maxGrade: '8a',
    totalLength: '160m',
    descent:
      'Descenso por la línea de rápel a la izquierda, que se encuentra fácil, o descender caminando por detrás de cumbre y por el collado del Payju a la izquierda (30 minutos).',
    pitches: [
      { label: 'R1', grade: '7b', length: '45m', description: 'Placa técnica y fina de pies. A los 10m de comenzar a escalar se divide en dos líneas con la misma dificultad, por la derecha más mantenida y de regletas.' },
      { label: 'R2', grade: '8a', length: '30m', description: 'La primera parte de buenas regletas en roca gris de calidad y parte final de fuerza de dedos y muy técnica de pies donde hay que escalar muy fino. Hay descuelgue en la reunión.' },
      { label: 'R3', grade: '6c+', length: '25m', description: 'Recorrido en travesía a la izquierda por buen canto para llegar a un pino en el que nos podremos sentar, reunión de chapas.' },
      { label: 'R4', grade: '7b', length: '55m', description: 'Bonita escalada en una placa de buena calidad ligeramente desplomada y muy disfrutona con algún tramo más técnico.' },
    ],
    images: [
      { id: 'carne-fiesta-zaperoco-grados-y-mas', alt: 'Croquis Carne Fiesta y Zaperoco', caption: 'Croquis — Carne Fiesta (8a, 160m) y Zaperoco (7b+, 160m)', kind: 'topo' },
    ],
  },
  {
    id: 'zaperoco',
    name: 'Zaperoco',
    wall: 'Zona Derecha / Chorreras',
    maxGrade: '7b+',
    totalLength: '160m',
    summary: 'Si queremos continuar a cumbre R3 y R4 son comunes con "Carne fiesta".',
    pitches: [
      { label: 'R1', grade: '7b', length: '45m', description: 'Escalada de placa sobre regletas que va aumentando el desplome y en los últimos metros con sección a bloque.' },
      { label: 'R2', grade: '7b+', description: 'Comienza a la izquierda de la reunión por un muro más desplomado en su primera parte con bonitos movimientos y muy aéreo.' },
    ],
    images: [
      { id: 'carne-fiesta-zaperoco-grados-y-mas', alt: 'Croquis Zaperoco', caption: 'Croquis — Carne Fiesta y Zaperoco', kind: 'topo' },
    ],
  },
];

export const ALICANTE_MULTI_REPISA_GROUP: MultipitchRoute[] = [
  {
    id: 'tonterias-las-justas',
    name: 'Tonterías las Justas',
    wall: 'Desde Repisa',
    maxGrade: '8a',
    totalLength: '125m',
    draws: '24–28 cintas',
    gearNotes: ['Guindola recomendada'],
    descent: 'Rápel: unos metros a la izquierda de la reunión.',
    pitches: [
      { label: 'R1', grade: '8a', length: '50m', draws: '28 cintas', description: 'Maratón de escalada, la parte más física la primera parte y con buenos descansos y un crux de presa pequeña muy arriba y con mucho ambiente por estar fuera del desplome. Llevar guindola para la reunión que la repisa es pequeña. 28 cintas (se pueden ir moviendo y con 24 va bien). Alternativa: llegar a R2 escalando desde la repisa "Todos contra el fuerte" 7c (35m).' },
      { label: 'R2', grade: '7b', length: '30m', description: 'Placa fina de presa pequeña y de continuidad sobre pequeños agujeros, unos metros por encima de la reunión veremos un descuelgue de la vía "Sin reputación, no hay respeto".' },
      { label: 'R3', grade: '7b+', length: '45m', description: 'Preciosa placa con roca excelente que supera panzas de roca gris muy adherente y gotas de agua con ambiente muy aéreo.' },
    ],
    images: [
      { id: 'tonterias-justas-web', alt: 'Croquis Tonterías las justas 8a 125m', caption: 'Croquis — Tonterías las justas', kind: 'topo' },
    ],
  },
  {
    id: 'sin-reputacion',
    name: 'Sin Reputación no hay Respeto',
    wall: 'Desde Repisa',
    maxGrade: '7c+',
    totalLength: '100m',
    draws: '20 cintas',
    gearNotes: ['Guindola recomendada'],
    descent: 'Hay 2 chapas con anilla y podremos bajar por la izquierda, hacia las chapas con anilla de "Ay, mi cabeza".',
    pitches: [
      { label: 'R1', grade: '7c+', length: '30m', description: 'Muy buen largo con intensidad en la primera parte y luego resistencia. Llevar guindola. Podemos llegar a R1 por la vía de la izquierda "Ay, mi cabeza!".' },
      { label: 'R2', grade: '7b', length: '30m', description: 'Placa técnica de caliza gris con gotas de agua. Hay descuelgue en la reunión.' },
      { label: 'R3', grade: '7b', length: '30m', description: 'Va subiendo por un espolón divertido de agujeros pequeños y escalada técnica.' },
    ],
    images: [
      { id: 'ay-mi-cabeza-sin-re-web', alt: 'Croquis Ay mi cabeza y Sin reputación no hay respeto', caption: 'Croquis — Ay mi cabeza! y Sin reputación', kind: 'topo' },
    ],
  },
  {
    id: 'ay-mi-cabeza-combinacion',
    name: 'Ay mi Cabeza + Sin Reputación',
    wall: 'Desde Repisa (Combinación)',
    maxGrade: '7b',
    totalLength: '100m',
    draws: '20 cintas',
    summary:
      'Esta combinación entrando por el primer largo de "Ay mi cabeza" (7b) y continuando por los dos siguientes largos de "Sin reputación no hay respeto" (7b), hacen que sea una línea muy mantenida y bonita; dispone de reuniones con descuelgue.',
    pitches: [
      { label: 'R1', grade: '7b', length: '30m', description: 'Primer largo de "Ay mi cabeza!".' },
      { label: 'R2', grade: '7b', length: '30m', description: 'Segundo largo de "Sin reputación no hay respeto".' },
      { label: 'R3', grade: '7b', length: '30m', description: 'Tercer largo de "Sin reputación no hay respeto".' },
    ],
    images: [],
  },
  {
    id: 'ay-mi-cabeza',
    name: 'Ay mi Cabeza!',
    wall: 'Desde Repisa',
    maxGrade: '7c',
    totalLength: '100m',
    draws: '22 cintas',
    gearNotes: ['Descuelgues en reuniones para rapelar', 'Guindola opcional'],
    descent: 'Hay dos chapas con anilla en cumbre y podremos bajar por la misma vía.',
    pitches: [
      { label: 'R1', grade: '7b', length: '30m', description: 'Comienza a la izquierda de la repisa con unos primeros metros intensos y luego con buenos reposos entre secciones. Llevar guindola si queremos más comodidad. Desde esta reunión podemos cambiarnos a la reunión de la derecha, quedando una combinación muy mantenida con tres largos de 7b.' },
      { label: 'R2', grade: '7c', length: '43m', description: 'Placa técnica de continuidad, a los 20m pasaremos de largo el descuelgue de "Seek n\'destroy" y seguiremos por el muro hasta una repisa con dos chapas con anilla.' },
      { label: 'R3', grade: '6a+', length: '20m', description: 'Tramo por diedros y bonita escalada hasta cumbre.' },
    ],
    images: [
      { id: 'repisa-alicante1', alt: 'Repisa de Peña Alicante', caption: 'Repisa de inicio — Peña Alicante', kind: 'photo' },
    ],
  },
];

export const ALICANTE_MULTI_CONTRAF_GROUP: MultipitchRoute[] = [
  {
    id: 'terapia-en-la-tapia',
    name: 'Terapia en la Tapia',
    wall: 'Contrafuerte',
    maxGrade: '7b+',
    totalLength: '150m',
    draws: '26 cintas',
    gearNotes: ['Guindola recomendada', 'Cuerda de 90m'],
    summary: 'Podemos acceder a la repisa escalando un primer largo que compartimos con "Cortocircuito".',
    descent: 'Ya desde aquí podemos caminar a cumbre o hacer 20m de rápel para dar con las chapas con anilla de "Ay mi cabeza" a nuestra derecha.',
    pitches: [
      { label: 'R1', grade: '6c', length: '50m', description: 'Primeros metros de una placa muy fina y con alguna chorrera en la que nos tocará remar, a 20m pasaremos un descuelgue y continuar escalando hasta una repisa de reunión, desplazarnos unos metros a la derecha de la repisa para empezar el siguiente largo.' },
      { label: 'R2', grade: '7b+', length: '35m', description: 'Excelente largo, muy completo y variado, con agujeros, regletas y chorrera. Aunque hay repisa, si llevamos guindola mejor, aquí llegan las vías "Cortocircuito" y "Cerebro destruido".' },
      { label: 'R3', grade: '7b+', length: '56m', draws: '26 cintas', description: 'Comienza por las chapas de la derecha por una barriga y luego un paño de caliza gris de buena roca, pasar de largo el descuelgue a 42m (que sirve para bajarnos sin roces de nuevo a la repisa). La reunión está 11m por encima y tiene 2 chapas con anilla.' },
    ],
    images: [
      { id: 'cortocircuito-y-terapia-croquis1', alt: 'Croquis Cortocircuito y Terapia en la tapia', caption: 'Croquis — Cortocircuito y Terapia en la tapia', kind: 'topo' },
      { id: 'terapia5', alt: 'Escalando Terapia en la tapia', caption: 'Escalando desde la repisa del contrafuerte "Terapia en la tapia" 7b+', kind: 'photo' },
      { id: 'terapia6', alt: 'Terapia en la tapia secuencia', caption: 'Terapia en la tapia', kind: 'photo' },
      { id: 'terapia1', alt: 'Terapia en la tapia largo', caption: 'Terapia en la tapia', kind: 'photo' },
      { id: 'terapia-89', alt: 'Terapia en la tapia parte alta', caption: 'Terapia en la tapia', kind: 'photo' },
    ],
  },
  {
    id: 'cortocircuito',
    name: 'Cortocircuito',
    wall: 'Contrafuerte',
    maxGrade: '7b+',
    totalLength: '150m',
    draws: '26 cintas',
    gearNotes: ['Guindola recomendada', 'Cuerda de 90–100m'],
    descent: 'Desde aquí podemos caminar a cumbre o bajarnos haciendo un rápel de 20m hasta la reunión de "Ay, mi cabeza".',
    pitches: [
      { label: 'R1', grade: '6c', length: '50m', description: 'Primer largo en común con "Terapia en la tapia".' },
      { label: 'R2', grade: '7b', length: '30m', description: 'Muro desplomado que a mitad de largo conecta con un muro más vertical con presa pequeña hasta llegar a la repisa donde encontramos una reunión común con "Terapia en la tapia".' },
      { label: 'R3', grade: '7b+', length: '56m', description: 'Empezar por las chapas de la izquierda en busca de una chorrera y pasar de largo un descuelgue a 20m, continuar por un muro de caliza gris con gotas de agua y algo más desplomado, pasaremos de largo otro descuelgue a 42m (que sirve para bajarnos sin roces de nuevo a la reunión) y 11 metros más arriba llegamos a la repisa de reunión con 2 chapas con anilla.' },
    ],
    images: [],
  },
  {
    id: 'infierno',
    name: 'Infierno',
    wall: 'Contrafuerte',
    maxGrade: '7c+',
    totalLength: '150m',
    draws: '25 cintas',
    gearNotes: ['Guindola recomendada', 'Cuerda de 100m'],
    descent: 'En caso de subir hacia cumbre, justo por encima de la reunión se encuentra la repisa donde podremos caminar hacia cumbre y veremos unos metros a la derecha 2 chapas con anilla de "Cortocircuito" y ya en la cumbre veremos otra reunión con chapas con anilla para rápel.',
    pitches: [
      { label: 'R1', grade: '6c', length: '50m', description: 'Común con "Cortocircuito" o bien podemos acceder por la canal y comenzar desde la repisa.' },
      { label: 'R2', grade: '7b', length: '28m', description: 'Primera parte con chorreras y una muy definida que sube por la pared y luego un bombe con una barriga con pasos de tirar de brazos y pocos pies, para llegar a un diedro donde tenemos la reunión, llevar guindola para más comodidad. Reunión común con "Angel of death".' },
      { label: 'R3', grade: '7c+', length: '48m', draws: '25 cintas', description: 'Recomendable cuerda de 100m y así volver a bajar a la repisa. Muro gris de calidad con tramos de placa fina y tramos de fuerza resistencia sobre presa pequeña. Pasar de largo un descuelgue a 20m y continuar hasta otro descuelgue a 48m situado unos metros por debajo de la repisa de cumbre.' },
    ],
    images: [
      { id: 'penia-alicante-diablo', alt: 'Croquis Infierno y Angel of death', caption: 'Croquis — Infierno (7c+) y Angel of death (7b+)', kind: 'topo' },
      { id: 'terapia82', alt: 'Escalando en la zona Infierno / Terapia', caption: 'Pared superior de Peña Alicante', kind: 'photo' },
    ],
  },
  {
    id: 'angel-of-death',
    name: 'Angel of Death',
    wall: 'Contrafuerte',
    maxGrade: '7b+',
    totalLength: '150m',
    draws: '26 cintas',
    gearNotes: ['Guindola recomendada', 'Cuerda de 100m'],
    descent: 'En caso de seguir hacia cumbre, unos metros por encima de la reunión se encuentra la repisa donde podremos caminar hacia cumbre; veremos dos chapas con anilla unos metros a la derecha de "Cortocircuito" y ya en la cumbre veremos el rápel.',
    pitches: [
      { label: 'R1', grade: '6c', length: '50m', description: 'Común con "Cortocircuito" o bien podemos subir por la canal y acceder por la repisa.' },
      { label: 'R2', grade: '7b+', length: '28m', description: 'Escalada muy fanática de fuerza resistencia sobre regletas, con movimientos dinámicos en los que prima la velocidad y la precisión en los pies. Hay un descuelgue justo antes de la repisa de reunión, para bajarnos sin roces.' },
      { label: 'R3', grade: '7b', length: '48m', description: 'Recomendable cuerda de 100m y así volver a la repisa. Línea de chapas que sale recta por un muro gris muy disfrutón que nos lleva a una rampa de la que sale una barriga desplomada que nos exigirá fuerza y bloqueo, para remontar a un muro de unos 15m de resistencia hasta la reunión. Ideal usar este largo para luego bajar y poner las cintas en "Infierno".' },
    ],
    images: [],
  },
];

export const DESCENSO_TEXT = [
  'Desde cumbre veremos al fondo a la derecha la senda que nos lleva al collado del Payju.',
  'También podemos bajar caminando por la izquierda de la pared y llegar a la repisa, que hay cuerdas fijas para desplazarse.',
];

export const DESCENSO_IMAGES: ImageItem[] = [
  { id: 'descenso-payju', alt: 'Senda de descenso hacia el collado del Payju', caption: 'Descenso hacia el collado del Payju', kind: 'map' },
  { id: 'panoramica-cumbre1', alt: 'Panorámica desde la cumbre de Peña Alicante', caption: 'Panorámica desde cumbre', kind: 'map' },
  { id: 'penia-alicante-rapel-1-web', alt: 'Línea de rápel de Peña Alicante', caption: 'Línea de rápel desde la cumbre', kind: 'topo' },
];
