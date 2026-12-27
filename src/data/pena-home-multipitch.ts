import type { ImageItem, MultipitchRoute, ScrollspyItem } from './types';

export const PENA_HOME_MULTI_HERO: ImageItem = {
  id: 'motorhead301',
  alt: "Escalando Motörhead en la Penya de l'Home",
  caption: "Vías de Multipitch — Penya de l'Home",
  kind: 'photo',
};

export const PENA_HOME_MULTI_NAV: ScrollspyItem[] = [
  { id: 'info-multi', label: 'Info & Material' },
  { id: 'pared-izquierda', label: 'Pared Izquierda (6)' },
  { id: 'pared-derecha', label: 'Pared Derecha (13)' },
  { id: 'rapel', label: 'Rápel & Descenso' },
];

export const MULTI_INTRO_NOTES = [
  'Todas las vías están equipadas con parabolt y pensadas para escalar con cuerda simple. Las reuniones se encuentran en el lugar más cómodo posible.',
  'Llevar guindola para más comodidad y cuerda auxiliar para la mochila.',
  'Hay descuelgues en las vías, incluso a mitad de recorrido cuando desploma mucho; algunos descuelgues se encuentran unos metros por debajo de la repisa donde se hace reunión y así evitaremos roces al bajar.',
  'Para los más aventureros que no tienen reparo en caminar pueden plantearse subir a cumbre y bajar por los últimos largos de las vías y encontrarse con unas placas semi-desplomadas de séptimo grado de muy buena calidad de roca y en una jornada hacer varios finales de vía y bajar por la línea de rápel.',
  'La manera de bajar desde cumbre es caminando o por la línea de rápel (explicado más abajo).',
];

export const MULTI_OVERVIEW_IMAGES: ImageItem[] = [
  { id: 'panoramica-home-senderos1', alt: "Panorámica y senderos de Penya de l'Home", caption: 'Panorámica y senderos de acceso', kind: 'map' },
  { id: 'pared-izquierda-rutas', alt: 'Croquis general Pared Izquierda multipitch', caption: 'Visión general — Pared Izquierda', kind: 'topo' },
  { id: 'vias-largas-derecha-2', alt: 'Croquis general Pared Derecha multipitch', caption: 'Visión general — Pared Derecha', kind: 'topo' },
  { id: 'cadena-azul', alt: 'Símbolo de cadena azul indicando descuelgue', caption: 'Descuelgue equipado con cadena', kind: 'legend' },
  { id: 'descuelgue', alt: 'Ejemplo de descuelgue', caption: 'Reunión / descuelgue en pared', kind: 'legend' },
];

export const PARED_IZQ_MULTI_OVERVIEW: ImageItem = {
  id: 'pared-izquierda-rutas',
  alt: "Croquis general de la Pared Izquierda en Penya de l'Home",
  caption: 'Croquis general — Pared Izquierda (Multipitch)',
  kind: 'topo',
};

export const PARED_DER_MULTI_OVERVIEW: ImageItem = {
  id: 'vias-largas-derecha',
  alt: "Croquis general de la Pared Derecha en Penya de l'Home",
  caption: 'Croquis general — Pared Derecha (Multipitch)',
  kind: 'topo',
};

export const PARED_IZQUIERDA_MULTI: MultipitchRoute[] = [
  {
    id: 'coronavirus',
    num: '1',
    name: 'Coronavirus',
    wall: 'Pared Izquierda',
    maxGrade: '7a+',
    totalLength: '110m',
    summary: 'Vía muy recomendable, por su calidad y lo espectacular de su recorrido.',
    descent:
      'Al llegar a cumbre, si aún queremos hacer algo más, desde la reunión podemos rapelar los dos últimos largos de "Canario inquieto" de 6c+ y escalarlos que son muy bonitos y aéreos.',
    pitches: [
      { label: 'R1', grade: '7a+', length: '45m', description: 'Precioso largo muy completo con muchas secciones de resolver movimientos finos y técnicos.' },
      { label: 'R2', grade: '7a+', length: '30m', description: 'Fuerza resistencia por buena roca en desplome y un recorrido muy bonito.' },
      { label: 'R3', grade: '6c', length: '30m', description: 'Parte muy desplomada con fisura ancha de buenos agarres y físico, con mucho ambiente por la altura a la que estamos.' },
    ],
    images: [
      { id: 'coronavirus1-croquis', alt: 'Croquis vía Coronavirus 7a+ 110m', caption: 'Croquis — Coronavirus (7a+, 110m)', kind: 'topo' },
    ],
  },
  {
    id: 'canario-inquieto',
    num: '2',
    name: 'Canario Inquieto',
    wall: 'Pared Izquierda',
    maxGrade: '7c',
    totalLength: '110m',
    draws: '15 cintas',
    gearNotes: ['R1+R2 enlazables (22 cintas)'],
    pitches: [
      { label: 'R1', grade: '6c', length: '20m', description: 'Placa fisurada muy técnica y sorprende al escalarla de lo bonita que es, podemos montar reunión muy cómoda o continuar hasta la siguiente reunión.' },
      { label: 'R1+R2', grade: '7c', length: '40m', draws: '22 cintas', description: 'Se pueden unir los dos largos.' },
      { label: 'R2', grade: '7c', length: '20m', description: 'Tramo muy intenso de bloqueos y pasos de fuerza con un final de regletas pequeñas. Hay descuelgue.' },
      { label: 'R3', grade: '7b+', length: '25m', description: 'Placa semi-desplomada con tramos de resistencia en regletas de coral. Hay descuelgue.' },
      { label: 'R4', grade: '6c+', length: '30m', description: 'Muro en parte fisurado de buenos cantos y desplomado. Sin descuelgue.' },
      { label: 'R5', grade: '6c+', length: '15m', description: 'Tramo concentrado en una barriga con paso de fuerza.' },
    ],
    images: [
      { id: 'penia-home-2-y-3-croquis', alt: 'Croquis Canario Inquieto y Combinado Canario', caption: 'Croquis — Canario Inquieto (2) y Combinado Canario (3)', kind: 'topo' },
    ],
  },
  {
    id: 'combinado-canario',
    num: '3',
    name: 'Combinado Canario',
    wall: 'Pared Izquierda',
    maxGrade: '8a+?',
    totalLength: '110m',
    pitches: [
      { label: 'R1', grade: '6b+', length: '15m', description: 'Placa poco atractiva a primera vista, pero luego sorprende por los movimientos técnicos en regletas y buena adherencia.' },
      { label: 'R2', grade: '8a+?', length: '50m', description: 'Comienza con mucho desplome y mantenida en exigencia física, pasar de largo un descuelgue intermedio y llegar a la repisa con descuelgue.' },
      { label: 'R3', grade: '6c+', length: '30m', description: 'Muro en parte fisurado de buenos cantos y desplomado. Sin descuelgue.' },
      { label: 'R4', grade: '6c+', length: '15m', description: 'Tramo concentrado en una barriga con paso de fuerza.' },
    ],
    images: [
      { id: 'penia-home-2-y-3-croquis', alt: 'Croquis Combinado Canario', caption: 'Croquis — Canario Inquieto (2) y Combinado Canario (3)', kind: 'topo' },
    ],
  },
  {
    id: 'aufale-nene',
    num: '4',
    name: 'Aúfale Nene',
    wall: 'Pared Izquierda',
    maxGrade: '8a',
    totalLength: '120m',
    gearNotes: ['R1+R2 enlazables (22 cintas)'],
    descent: 'Al llegar arriba caminar hacia la derecha y bajar unos metros y tenemos el rápel muy cerca pero hay que asomarse para verlo.',
    pitches: [
      { label: 'R1', grade: '6b+', length: '15m', description: 'Placa que sorprende por los movimientos técnicos y buena adherencia.' },
      { label: 'R1+R2', grade: '8a', length: '50m', draws: '22 cintas', description: 'Podemos enlazar los dos largos.' },
      { label: 'R2', grade: '8a', length: '35m', description: 'Muro bastante desplomado de columnas con secuencia a bloque y fuerza resistencia. Hay descuelgue.' },
      { label: 'R3', grade: '7c+/8a?', length: '40m', description: 'Primera parte desplomada con columnas para entrar en una placa de regletas de coral muy técnica. Hay descuelgue.' },
      { label: 'R4', grade: '6a+', length: '30m', description: 'Placa de caliza gris de muy buena roca.' },
    ],
    images: [
      { id: 'penia-home-croquis-izq-4-5', alt: 'Croquis Aúfale Nene y Depredador', caption: 'Croquis — Aúfale Nene (4) y Depredador (5)', kind: 'topo' },
    ],
  },
  {
    id: 'depredador',
    num: '5',
    name: 'Depredador',
    wall: 'Pared Izquierda',
    maxGrade: '8a+?',
    totalLength: '120m',
    descent: 'Al llegar arriba caminar hacia la derecha y bajar unos metros y tenemos el rápel muy cerca pero hay que asomarse para verlo.',
    pitches: [
      { label: 'R1', grade: '6b+', length: '15m', description: 'Placa que sorprende por los movimientos técnicos y buena adherencia.' },
      { label: 'R2', grade: '8a+?', length: '35m', description: 'Escalada muy física en un muro muy desplomado y con columnas.' },
      { label: 'R3', grade: '7c+/8a', length: '40m', description: 'Escalada con mucho ambiente por el desplome y de resistencia.' },
      { label: 'R4', grade: '6a+', length: '30m', description: 'Placa de caliza gris de muy buena roca.' },
    ],
    images: [
      { id: 'penia-home-croquis-izq-4-5', alt: 'Croquis Depredador', caption: 'Croquis — Aúfale Nene (4) y Depredador (5)', kind: 'topo' },
    ],
  },
  {
    id: 'on-fire',
    num: '6',
    name: 'On Fire',
    wall: 'Pared Izquierda',
    maxGrade: '8b?',
    totalLength: '120m',
    descent: 'Al llegar arriba caminar hacia la derecha y bajar unos metros y tenemos el rápel muy cerca pero hay que asomarse para verlo.',
    pitches: [
      { label: 'R1', grade: '6b+', length: '15m', description: 'Placa que sorprende por los movimientos finos y buena adherencia.' },
      { label: 'R2', grade: '8b?', length: '35m', description: 'Progresar por el interior de la cueva con una primera parte muy intensa, para cruzar un techo con movimientos atléticos, pasar de largo el descuelgue intermedio y continuar por un desplome de columnas.' },
      { label: 'R3', grade: '8a+?', length: '40m', description: 'Muro de columnas desplomado y con mucho ambiente que pasa por debajo de un pequeño techo.' },
    ],
    images: [
      { id: 'on-fire', alt: 'Croquis vía On Fire 8b? 120m', caption: 'Croquis — On Fire (8b?, 120m)', kind: 'topo' },
    ],
  },
];

export const PARED_DERECHA_MULTI: MultipitchRoute[] = [
  {
    id: 'vida-salvaje',
    num: '1',
    name: 'Vida Salvaje',
    wall: 'Pared Derecha',
    maxGrade: '7a+',
    totalLength: '100m',
    draws: '17 cintas',
    summary: 'Excelente vía para una toma de contacto con la pared; la línea de rápel se realiza por esta vía.',
    descent: 'Línea principal de rápel de la pared derecha.',
    pitches: [
      { label: 'R1', grade: '7a', length: '40m', description: 'Largo muy variado con desplome de buen canto, placa de regletas y final muy aéreo.' },
      { label: 'R2', grade: '7a+', length: '40m', description: 'Tramo de placa muy técnica de regletas pequeñas.' },
      { label: 'R3', grade: '6a+', length: '20m', description: 'Remontar una barriga y continuar por una rampa a cumbre.' },
    ],
    images: [
      { id: 'vida-salvaje-croquis', alt: 'Croquis vía Vida Salvaje', caption: 'Croquis — Vida Salvaje (7a+, 100m)', kind: 'topo' },
      { id: 'vida-salvaje-l3', alt: 'Vida Salvaje largo 3', caption: 'Vida Salvaje — L3', kind: 'photo' },
      { id: 'vida-salvaje-beto-1', alt: 'Beto escalando Vida Salvaje', caption: 'Vida Salvaje', kind: 'photo' },
      { id: 'vida-salvaje-beto', alt: 'Vida Salvaje en placa', caption: 'Vida Salvaje', kind: 'photo' },
      { id: 'rapel-antenas-pintado', alt: 'Línea de rápel pintada en pared', caption: 'Línea de rápel por Vida Salvaje', kind: 'topo' },
      { id: 'vida-salvaje-rapel-1', alt: 'Rapelando por Vida Salvaje', caption: 'Rápel por Vida Salvaje', kind: 'photo' },
    ],
  },
  {
    id: 'el-forajido',
    num: '2',
    name: 'El Forajido',
    wall: 'Pared Derecha',
    maxGrade: '7a',
    totalLength: '100m',
    draws: '21 cintas',
    summary:
      'A la misma repisa de R1 llegan dos vías más: "Tirando de Busot-nes" (8a+, 50m, muy desplomada con buenos cantos y paso a bloque en el techo) y más a su derecha "Remando al viento" (8a+, 50m).',
    descent: 'Descenso: Rápel por la vía "Vida salvaje".',
    pitches: [
      { label: 'R1', grade: '7a', length: '50m', description: 'Muy buen canto y aérea, pasar de largo el descuelgue intermedio y continuar hasta la repisa.' },
      { label: 'R2', grade: '7a', length: '30m', description: 'Tramo de continuidad entre chorreras y regletas.' },
      { label: 'R3', grade: '6c', length: '20m', description: 'Tramo con un bloque explosivo.' },
    ],
    images: [],
  },
  {
    id: 'ak-73',
    num: '7',
    name: 'AK-73',
    wall: 'Pared Derecha',
    maxGrade: '8a+',
    totalLength: '100m',
    draws: '25 cintas',
    summary:
      'Esta vía se ve muy clara desde el suelo por la chorrera grande que hay a 30m y está abierta hasta cumbre. Podemos escalar hasta la repisa a 55m por las vías 6 "Navegando a muerte" (8a+) y 8 "Furtivo" (8a).',
    pitches: [
      { label: 'R1', grade: '8a+', length: '55m', description: 'Primera mitad de fuerza resistencia por chorreras desplomadas con un paso a bloque, pasar de largo el descuelgue a 25m y continuar por el muro desplomado de chorreras y un final de placa, pasar de largo otro descuelgue y subir a la repisa y la reunión con chapas con anilla.' },
      { label: 'R2', grade: '7a+', length: '45m', draws: '21 cintas', description: 'Muro de buena roca con placa técnica y semi-desplomado.' },
    ],
    images: [
      { id: 'ak-73-y-furtivo', alt: 'Croquis AK-73 y Furtivo', caption: 'Croquis — AK-73 (8a+) y Furtivo (8a)', kind: 'topo' },
    ],
  },
  {
    id: 'locura-galopante',
    num: '9',
    name: 'Locura Galopante',
    wall: 'Pared Derecha',
    maxGrade: '7c+/8a',
    totalLength: '110m',
    draws: '24 cintas',
    pitches: [
      { label: 'R1', grade: '7b', length: '20m', description: 'Escalar unos primeros metros con movimientos intensos entre chorreras y un tramo fisurado que nos lleva a la repisa y montaremos reunión en las chapas con anilla que hay a la derecha.' },
      { label: 'R2', grade: '7c+/8a', length: '35m', description: 'Primer tramo desplomado con chorreras y buenos reposos, pasar de largo el descuelgue a 20m donde comienzan movimientos más físicos y más desplomado con buenos cantos y remonta a una parte más vertical que nos lleva al segundo descuelgue y unos metros por encima una repisa con la reunión de pared.' },
      { label: 'R3', grade: '7a/+', length: '45m', description: 'Placa semi-desplomada de continuidad y técnica en buena roca.' },
    ],
    images: [
      { id: 'locura-galop-y-madurito-web', alt: 'Croquis Locura Galopante y Madurito Sexy', caption: 'Croquis — Locura Galopante (9) y Madurito Sexy (10)', kind: 'topo' },
    ],
  },
  {
    id: 'madurito-sexy',
    num: '10',
    name: 'Madurito Sexy',
    wall: 'Pared Derecha',
    maxGrade: '7c+',
    totalLength: '110m',
    draws: '24 cintas',
    pitches: [
      { label: 'R1', grade: '7a+/b', length: '20m', description: 'Tramo desplomado de chorreras y de tacos buenos, pasar el descuelgue y en la repisa está la reunión con chapas con anilla.' },
      { label: 'R2', grade: '7c+', length: '40m', description: 'Primera parte de buenas chorreras y aumenta gradualmente el desplome para llegar hasta un primer descuelgue a 25m y continuar por otro desplome con pasos de fuerza, hasta llegar a una placa técnica, la reunión está por encima del 2º descuelgue en una buena repisa.' },
      { label: 'R3', grade: '7a+', length: '45m', description: 'Placa semi-desplomada de buenas regletas.' },
    ],
    images: [
      { id: 'locura-galop-y-madurito-web', alt: 'Croquis Madurito Sexy', caption: 'Croquis — Locura Galopante (9) y Madurito Sexy (10)', kind: 'topo' },
    ],
  },
  {
    id: 'rock-n-wall',
    num: '11',
    name: "Rock n'wall",
    wall: 'Pared Derecha',
    maxGrade: '8a',
    totalLength: '110m',
    draws: '23 cintas',
    gearNotes: ['Guindola recomendada'],
    pitches: [
      { label: 'R1', grade: '6b+', length: '20m', description: 'Placa de regletas sobre roca de buena adherencia.' },
      { label: 'R2', grade: '8a', length: '45m', description: 'Primera mitad de buenas chorreras hasta el primer descuelgue "D1" a 30m y luego se pone más desplomado con columnas que dan buen canto y bloqueos largos hasta llegar a la reunión con un descuelgue, llevar guindola para más comodidad.' },
      { label: 'R3', grade: '6c+', length: '20m', description: 'Tramo desplomado con buenos cantos en travesía a la izquierda hasta una repisa, donde podemos montar reunión y así poder ver al compañero en el último largo.' },
      { label: 'R4', grade: '7a', length: '15m', description: 'Tramo final bastante desplomado y aéreo con buenas presas y todo el patio a nuestros pies.' },
    ],
    images: [
      { id: 'rock-wall-1', alt: "Rock n'wall secuencia 1", caption: "Rock n'wall (8a, 110m)", kind: 'photo' },
      { id: 'rock-wall-2', alt: "Rock n'wall secuencia 2", caption: "Rock n'wall", kind: 'photo' },
      { id: 'rock-wall-3', alt: "Rock n'wall secuencia 3", caption: "Rock n'wall", kind: 'photo' },
      { id: 'rock-n-wall', alt: "Rock n'wall croquis o acción", caption: "Rock n'wall", kind: 'photo' },
      { id: 'rock-wall-5', alt: "Rock n'wall secuencia 5", caption: "Rock n'wall", kind: 'photo' },
      { id: 'rock-wall-6', alt: "Rock n'wall secuencia 6", caption: "Rock n'wall", kind: 'photo' },
    ],
  },
  {
    id: 'motorhead',
    num: '12',
    name: 'Motörhead',
    wall: 'Pared Derecha',
    maxGrade: '7c+',
    draws: '22 cintas',
    gearNotes: ['Guindola recomendada'],
    pitches: [
      { label: 'R1', grade: '6b', length: '20m', description: 'Placa de buena adherencia con pequeños agujeros, llevar guindola para la vía.' },
      { label: 'R2', grade: '7c+', length: '45m', description: 'Muro de chorreras con algunos crux y buenos reposos, pasar un descuelgue a 30m y continuar subiendo por las chorreras para llegar a una travesía a la derecha muy desplomada y buenas rodillas que nos lleva a la reunión con descuelgue. Recomendable una guindola.' },
      { label: 'R3', grade: '6c', length: '15m', description: 'Tramo corto para llegar a un sitio más cómodo para montar reunión que la anterior no tiene repisa.' },
      { label: 'R4', grade: '7a+', length: '25m', description: 'Tramo muy técnico y bastante aéreo.' },
    ],
    images: [
      { id: 'motorhead301', alt: 'Escalando Motörhead', caption: 'Motörhead (7c+)', kind: 'photo' },
      { id: 'motorhead2', alt: 'Motörhead largo desplomado', caption: 'Motörhead', kind: 'photo' },
      { id: 'motorhead3', alt: 'Motörhead travesía de chorreras', caption: 'Motörhead', kind: 'photo' },
      { id: 'motorhead0028', alt: 'Motörhead en acción', caption: 'Motörhead', kind: 'photo' },
      { id: 'motorhead-rocio-3', alt: 'Rocío escalando Motörhead', caption: 'Rocío en Motörhead', kind: 'photo' },
    ],
  },
  {
    id: 'jugando-con-el-diablo',
    num: '13',
    name: 'Jugando con el Diablo',
    wall: 'Pared Derecha',
    maxGrade: '7c',
    totalLength: '110m',
    draws: '16 cintas',
    gearNotes: ['R1+R2 enlazables (24 cintas)', 'R2+R3 enlazables (28 cintas)'],
    pitches: [
      { label: 'R1', grade: '6b', length: '18m', draws: '9 cintas', description: 'Placa de buena adherencia con pequeños agujeros.' },
      { label: 'R1+R2', grade: '7b+', length: '50m', draws: '24 cintas', description: 'Podemos escalar del tirón los dos primeros largos pero hay que llevar más cintas y contar con el peso de la cuerda.' },
      { label: 'R2', grade: '7b+', length: '30m', draws: '16 cintas', description: 'Primera parte desplome de chorreras de buen canto con algún paso de fuerza y buenos reposos.' },
      { label: 'R2+R3', grade: '7c', length: '50m', draws: '28 cintas', description: 'Se pueden unir los dos largos de una tirada.' },
      { label: 'R3', grade: '7b', length: '20m', draws: '13 cintas', description: 'Continuar por el muro de chorreras hacia derecha con algunas buenas rodillas, hasta una pequeña repisa, hay descuelgue.' },
      { label: 'R4', grade: '7b+', length: '30m', draws: '14 cintas', description: 'Seguir por un muro semi-desplomado donde hay que escalar más técnico y de usar mucho los pies.' },
    ],
    images: [
      { id: 'rock-motor-diablo-ylememn02zi4pblv', alt: 'Croquis Rock n wall, Motörhead y Jugando con el Diablo', caption: 'Croquis — Rock n\'wall, Motörhead y Jugando con el Diablo', kind: 'topo' },
      { id: 'diablo-chorreras', alt: 'Chorreras de Jugando con el Diablo', caption: 'Jugando con el Diablo — Chorreras', kind: 'photo' },
      { id: 'jugando-diablo-l3-7b-alex', alt: 'Alex en L3 de Jugando con el Diablo', caption: 'Alex en L3 (7b)', kind: 'photo' },
      { id: 'jugando-con-el-diablo-l3-alex', alt: 'Jugando con el Diablo L3', caption: 'Jugando con el Diablo — L3', kind: 'photo' },
      { id: 'jugando-diablo-reunion', alt: 'Reunión de Jugando con el Diablo', caption: 'Reunión en Jugando con el Diablo', kind: 'photo' },
      { id: 'reunioin-jugando-diablo-l3-alex-y-anaya', alt: 'Alex y Anaya en la reunión de L3', caption: 'Alex y Anaya en la reunión de L3', kind: 'photo' },
      { id: 'thumb-img-9164-1024', alt: 'Galería Jugando con el Diablo', caption: 'Jugando con el Diablo', kind: 'photo' },
      { id: 'thumb-img-9196-1024', alt: 'Galería Jugando con el Diablo', caption: 'Jugando con el Diablo', kind: 'photo' },
      { id: 'thumb-img-9201-1024', alt: 'Galería Jugando con el Diablo', caption: 'Jugando con el Diablo', kind: 'photo' },
      { id: 'thumb-img-9280-r-1024', alt: 'Galería Jugando con el Diablo', caption: 'Jugando con el Diablo', kind: 'photo' },
      { id: 'thumb-img-9293-1024', alt: 'Galería Jugando con el Diablo', caption: 'Jugando con el Diablo', kind: 'photo' },
      { id: 'thumb-img-9296-2-2-1024', alt: 'Galería Jugando con el Diablo', caption: 'Jugando con el Diablo', kind: 'photo' },
      { id: 'thumb-img-9309-r-r-1024', alt: 'Galería Jugando con el Diablo', caption: 'Jugando con el Diablo', kind: 'photo' },
      { id: 'thumb-img-9330-r-1024', alt: 'Galería Jugando con el Diablo', caption: 'Jugando con el Diablo', kind: 'photo' },
      { id: 'thumb-img-9340-r-r-1024', alt: 'Galería Jugando con el Diablo', caption: 'Jugando con el Diablo', kind: 'photo' },
      { id: 'thumb-img-9395-1024', alt: 'Galería Jugando con el Diablo', caption: 'Jugando con el Diablo', kind: 'photo' },
      { id: 'thumb-img-9402-1024', alt: 'Galería Jugando con el Diablo', caption: 'Jugando con el Diablo', kind: 'photo' },
      { id: 'thumb-img-9419-1024', alt: 'Galería Jugando con el Diablo', caption: 'Jugando con el Diablo', kind: 'photo' },
    ],
  },
  {
    id: 'tres-en-raya',
    num: '14',
    name: 'Tres en Raya / Solitario',
    wall: 'Pared Derecha',
    maxGrade: '8a?',
    draws: '27 cintas',
    summary:
      'Paño de roca que empezó abriendo José López "Sucina" con la ayuda de Alberto Gil "Friki" y quedó sin terminar. 13 años más tarde retomé la faena y salieron dos líneas que llegan a cumbre: Tres en raya y Solitario.',
    pitches: [
      { label: 'R1', grade: '8a?', length: '50m', draws: '27 cintas', description: 'Primera parte por una placa sencilla hasta llegar al desplome donde se bifurca en dos líneas: por la izquierda con bastante desplome y buenos agarres, pasar el descuelgue y montar reunión en la repisa. Por derecha "Solitario", algo más dura con bastante continuidad sin apenas reposo, subir a la repisa.' },
      { label: 'R2', grade: '7c?', length: '25m', draws: '14 cintas', description: 'Subir una línea de chorrera muy evidente hasta la repisa y reunión compartida con "Jugando con el diablo". Hay descuelgue.' },
      { label: 'R3', grade: '7b+?', length: '30m', draws: '16 cintas', description: 'Remontar a la derecha de la reunión por una placa semi-desplomada de buena caliza.' },
    ],
    images: [
      { id: 'jugando-motor-solitario1', alt: 'Croquis Jugando, Motörhead, Tres en raya y Solitario', caption: 'Croquis — Tres en raya y Solitario', kind: 'topo' },
    ],
  },
  {
    id: 'lady-halcon',
    num: '17',
    name: 'Lady Halcón',
    wall: 'Pared Derecha',
    maxGrade: '7c+?',
    totalLength: '105m',
    draws: '23 cintas',
    pitches: [
      { label: 'R1', grade: '7b+', length: '50m', description: 'Buena escalada por una chorrera desplomada con bloqueos largos hasta una repisa.' },
      { label: 'R2', grade: '7c/+?', length: '35m', description: 'Tramo muy desplomado y bastante físico, pasar de largo dos descuelgues que sirven para bajarnos si queremos probar el largo, y llegar a una repisa.' },
      { label: 'R3', grade: '6c', length: '20m', description: 'Bonita placa hasta cumbre.' },
    ],
    images: [
      { id: 'lince-iberico', alt: 'Croquis Lince ibérico y Lady Halcón', caption: 'Croquis — Zona Lady Halcón / Lince ibérico', kind: 'topo' },
      { id: 'techo-lateral-reuniones', alt: 'Reuniones en el lateral del techo', caption: 'Reuniones lateral del techo', kind: 'topo' },
      { id: 'penia-home-vias-techo', alt: 'Croquis vías del techo', caption: 'Croquis general sector techo', kind: 'topo' },
    ],
  },
  {
    id: 'directisima',
    num: '21',
    name: 'Directísima',
    wall: 'Pared Derecha',
    maxGrade: '7b / A1',
    totalLength: '105m',
    draws: '18 cintas',
    gearNotes: ['Fisureros', 'Friends hasta 4', 'Microfriends', 'Estribos', 'Guindola (L3 y L4)'],
    summary: 'Abierta por J. Martín "Mercury", J. Palomares y J. Casillas en el año 2009.',
    pitches: [
      { label: 'R1', grade: '6a+', length: '20m', description: 'La línea original va por el diedro de V de la derecha hasta la repisa pero podemos empezar por la placa de "Especie protegida" preciosa placa equipada y en la repisa hay una reunión con chapa y un cáncamo, pero podemos continuar escalando hasta la R2 (40m, 18 cintas).' },
      { label: 'R2', grade: '7b', length: '20m', description: 'Seguir la línea de chapas por el desplome de chorreras hacia la derecha por un recorrido de buenas columnas y con buenos invertidos. La guindola se agradecerá.' },
      { label: 'R3', grade: '7a/A1', length: '20m', description: 'Usar estribos para pasar a la derecha y encontrar una fisura muy buena.' },
      { label: 'R4', grade: '7a', length: '45m', description: 'Fisura evidente.' },
    ],
    images: [],
  },
  {
    id: 'simbiosis',
    num: '22',
    name: 'Simbiosis',
    wall: 'Pared Derecha',
    maxGrade: '8a+?',
    totalLength: '105m',
    draws: '24 cintas',
    pitches: [
      { label: 'R1', grade: 'V', length: '12m', description: 'Largo de acceso a la primera repisa.' },
      { label: 'R2', grade: '8a/+?', length: '45m', description: 'Tramo muy desplomado entre chorreras y secuencias a bloque, pasar el descuelgue y seguir por un paño de escalada de fuerza resistencia y tendremos la reunión al lado de otro descuelgue para poder bajarnos y probar el largo.' },
      { label: 'R3', grade: '6b/+', length: '25m', description: 'Pequeña fisura y placa en buena roca caliza.' },
    ],
    images: [],
  },
  {
    id: 'quebrantahuesos',
    num: '23',
    name: 'Quebrantahuesos',
    wall: 'Pared Derecha',
    maxGrade: '8a?',
    totalLength: '105m',
    draws: '20 cintas',
    pitches: [
      { label: 'R1', grade: 'V', length: '12m', description: 'Largo de acceso.' },
      { label: 'R2', grade: '8a?', length: '30m', description: 'Tramo muy desplomado de chorreras y pasos duros con una fisura al final.' },
      { label: 'R3', grade: '7a+/b+?', length: '50m', description: 'Bonita placa de roca caliza gris con pasos duros que va paralela a la fisura de su izquierda y que coge algo de liquen cuando ha llovido mucho.' },
    ],
    images: [],
  },
];

export const RAPEL_TEXT = [
  'Podemos subir a la cumbre donde se encuentra la caseta forestal y justo en la última curva de la pista sale a la izquierda una senda de unos 60m que nos va llevando hacia el descenso por el barranco con hitos y algunos destrepes fáciles en la parte final (25 min).',
];

export const RAPEL_IMAGES: ImageItem[] = [
  { id: 'rapeles-home', alt: "Croquis de los rápeles de Penya de l'Home", caption: "Línea de rápel — Penya de l'Home", kind: 'topo' },
  { id: 'rapel-antenas-web', alt: 'Rápel desde la zona de las antenas', caption: 'Situación del rápel desde las antenas', kind: 'topo' },
  { id: 'cumbre-home-rapel', alt: 'Acceso al rápel desde la cumbre', caption: 'Acceso a los rápeles desde cumbre', kind: 'map' },
  { id: 'home-cumbre-maps1-jpg', alt: 'Mapa de descenso desde cumbre', caption: 'Mapa de descenso caminando desde la caseta forestal (25 min)', kind: 'map' },
];
