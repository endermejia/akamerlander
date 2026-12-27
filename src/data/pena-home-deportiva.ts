import type { ImageItem, ScrollspyItem, SportRoute } from './types';

export const PENA_HOME_DEPORTIVA_HERO: ImageItem = {
  id: 'diablo-chorreras',
  alt: "Escalando chorreras en la Penya de l'Home",
  caption: "Penya de l'Home — Sector de escalada deportiva",
  kind: 'photo',
};

export const PENA_HOME_DEPORTIVA_NAV: ScrollspyItem[] = [
  { id: 'acceso', label: 'Acceso & Condiciones' },
  { id: 'descuelgues', label: 'Descuelgues' },
  { id: 'muro-principal', label: 'Muro Principal (1–24)' },
  { id: 'repisa', label: 'Desde la Repisa' },
  { id: 'techo', label: 'El Techo' },
  { id: 'pared-izquierda', label: 'Pared Izquierda' },
  { id: 'repisa-izquierda', label: 'Repisa Izquierda' },
];

export const ACCESS_TEXT = [
  'Desde el parking hasta la Penya de L´Home son 3 km y 450m de desnivel, 1h 10" aprox.',
  'Coger la pista que nos lleva por debajo de las paredes unos 20/25 min hasta una bifurcación a 1´8 km y subir por la derecha hacia el racó de Seva, pasar una casa con una barca y continuar la pista que sube por la izquierda hacia el collado 35/40 min.',
  'Desde el collado veremos la pared del Esquenall del home a la que bajaremos por una pequeña senda. Para ir a la Penya del home continuar subiendo por la senda de la derecha unos 20 minutos.',
];

export const ORIENTATION_TEXT = [
  'Situado a una altitud de 950 m con orientación Oeste y Suroeste.',
  'En invierno el sol va apareciendo a partir de las 12h por la parte izquierda de la pared "vida salvaje" y sobre las 14h tendremos sol en el resto del muro. Los días fríos con aire del norte y Este, estaremos muy recogidos y si hace sol se estará de lujo.',
  'Hay mucho contraste de temperatura en invierno y de un día para el otro cambiar totalmente si sale el sol o si entran nubes, pasando de ropa térmica a manga corta.',
  'Abril - Mayo - Junio podremos escalar a la sombra hasta las 14h/15h y por la tarde en la pared donde está "Forajido" tendremos sombra a partir de las 17h.',
  'Tener en cuenta llevar frontal para los meses de Otoño-invierno, porque acabaremos de noche.',
];

export const ACCESS_IMAGES: ImageItem[] = [
  { id: 'panoramica-total2-cabecisso-d-or', alt: "Panorámica total del Cabeçó d'Or", caption: "Panorámica total del Cabeçó d'Or", kind: 'map' },
  { id: 'acceso-1-copia', alt: 'Croquis de acceso 1 desde el parking', caption: 'Acceso 1 — Pista principal desde el parking', kind: 'map' },
  { id: 'penya-home-parking', alt: "Parking de la Penya de l'Home", caption: 'Zona de parking', kind: 'map' },
  { id: 'acceso-2', alt: 'Croquis de acceso 2', caption: 'Acceso 2 — Bifurcación hacia el racó de Seva', kind: 'map' },
  { id: 'penia-home-senderos1', alt: "Senderos hacia Esquenall y Penya de l'Home", caption: 'Senderos desde el collado', kind: 'map' },
  { id: 'acceso-antenas', alt: 'Acceso por la zona de las antenas', caption: 'Subida hacia la pared desde el collado', kind: 'map' },
  { id: 'paredes-pintadas-home', alt: "Sectores pintados sobre la pared de Penya de l'Home", caption: "Distribución de sectores en la Penya de l'Home", kind: 'topo' },
];

export const DESCUELGUES_TEXT = [
  'Esta pared tiene muchas vías que van hasta cumbre en varios largos y las reuniones de pared en los sitios más cómodos posibles con algo de repisa.',
  'Aquí se describen los recorridos con la idea de escalada deportiva hasta los 50m y volver al suelo. Para ver los croquis hacia cumbre abrir el enlace Multipitch.',
  'Los descuelgues están situados en lugares que evitan el roce al bajar, por eso algunos los encontramos unos metros por debajo de las repisas donde se hace reunión de pared.',
  'También hay descuelgues a mitad de recorrido en las partes más desplomadas para evitar quedar colgando en el vacío y desmontar con más comodidad y algunas cintas fijas.',
  'Hay dos grandes repisas a las que podemos subir y escalar unas vías con chorreras muy buenas con mucha calidad que se describen más abajo (las líneas de puntos naranja).',
  'Hay cintas fijas con maillón en muchas vías.',
  'Para los más aventureros que no tienen reparo en caminar pueden plantearse subir a cumbre y bajar por los últimos largos de las vías y encontrarse con unas placas semi-desplomadas de séptimo grado de muy buena calidad de roca y en una jornada hacer varios finales de vía y bajar por la línea de rápel. (Mirar croquis de las vías multi-pitch).',
];

export const DESCUELGUES_IMAGES: ImageItem[] = [
  { id: 'cadena-azul', alt: 'Símbolo de cadena azul indicando descuelgue', caption: 'Descuelgue equipado con cadena', kind: 'legend' },
  { id: 'descuelgue', alt: 'Ejemplo de descuelgue en pared', caption: 'Reunión / descuelgue para bajar sin roce', kind: 'legend' },
];

export const MURO_PRINCIPAL_TOPOS: ImageItem[] = [
  { id: 'vias-deportivas-2', alt: "Croquis general de vías deportivas en Penya de l'Home", caption: 'Croquis general — Muro Principal (1–24)', kind: 'topo' },
  { id: 'ak-73-lineas-1024', alt: 'Croquis líneas AK-73 y alrededores', caption: 'Detalle líneas AK-73, Furtivo y adyacentes', kind: 'topo' },
  { id: 'motorhead-rocio', alt: 'Escalando Motörhead 7b+', caption: 'Escalando Motörhead 7b+', kind: 'photo' },
];

export const MURO_PRINCIPAL_ROUTES: SportRoute[] = [
  { num: '1', name: 'Vida salvaje', grade: '7a', length: '40m', draws: '20' },
  { num: '2', name: 'El Forajido', grade: '7a', gradeR1: '6c+', gradeR2: '7a', lengthR1: '35m', lengthR2: '50m', drawsR1: '13', drawsR2: '18' },
  { num: '3', name: 'Asilvestrado', grade: '7a', length: '35m', draws: '14' },
  { num: '3*', name: 'Asilvestrado + Busot-nes', grade: '7c+', gradeR1: '6c', gradeR2: '7c+', lengthR1: '20m', lengthR2: '50m', drawsR1: '10', drawsR2: '19' },
  { num: '4', name: 'Tirando de Busot-nes', grade: '8a+', gradeR1: '7c', gradeR2: '8a+', lengthR1: '20m', lengthR2: '50m', drawsR1: '11', drawsR2: '23' },
  { num: '5', name: 'Remando al viento', grade: '8a+', gradeR1: '8a', gradeR2: '8a+', lengthR1: '25m', lengthR2: '50m', drawsR1: '13', drawsR2: '26' },
  { num: '6', name: 'Navegando a muerte', grade: '8a+', gradeR1: '7c/+', gradeR2: '8a+', lengthR1: '25m', lengthR2: '50m', drawsR1: '10', drawsR2: '24' },
  { num: '7', name: 'AK-73', grade: '8a+', gradeR1: '7c/+', gradeR2: '8a+', lengthR1: '27m', lengthR2: '50m', drawsR1: '14', drawsR2: '24' },
  { num: '8', name: 'Furtivo', grade: '8a', gradeR1: '7b+', gradeR2: '8a', lengthR1: '30m', lengthR2: '50m', drawsR1: '16', drawsR2: '26' },
  { num: '9', name: 'Locura galopante', grade: '7b+', gradeR1: '7b+', lengthR1: '30m', drawsR1: '15' },
  { num: '10', name: 'Madurito sexy', grade: '7a+/b', length: '20m', draws: '12' },
  { num: '11', name: "Rock n'wall", grade: '7b+', gradeR1: '6b+', gradeR2: '7b+', lengthR1: '20m', lengthR2: '50m', drawsR1: '10', drawsR2: '24' },
  { num: '12', name: 'Motörhead', grade: '7b+', gradeR1: '6b', gradeR2: '7b+', lengthR1: '20m', lengthR2: '50m', drawsR1: '10', drawsR2: '24' },
  { num: '13', name: 'Lagrimas endemoniadas', grade: '7b+', gradeR1: '6b', gradeR2: '7b+', lengthR1: '20m', lengthR2: '50m', drawsR1: '9', drawsR2: '24' },
  { num: '14', name: 'Jugando con el diablo', grade: '7b+', gradeR1: '6b', gradeR2: '7b+', lengthR1: '20m', lengthR2: '50m', drawsR1: '9', drawsR2: '24' },
  { num: '15', name: 'Las barbas del demonio', grade: '7c/+', gradeR1: '7c/+', lengthR1: '35m', drawsR1: '19' },
  { num: '16', name: 'Tres en raya', grade: '8a ?', gradeR2: '8a ?', lengthR2: '45m', drawsR2: '27' },
  { num: '17', name: 'Solitario', grade: '8a+?', gradeR2: '8a+?', lengthR2: '45m', drawsR2: '27' },
  { num: '18', name: 'Lady halcón', grade: '7c+', gradeR1: '7b+', gradeR2: '7c+', lengthR1: '45m', lengthR2: '55m', drawsR1: '23', drawsR2: '27' },
  { num: '19', name: 'Lince ibérico', grade: '7b+', length: '45m', draws: '22' },
  { num: '20', name: 'Gestiona la mente', grade: '7c', gradeR1: '7b', gradeR2: '7c', lengthR1: '43m', lengthR2: '52m', drawsR1: '18', drawsR2: '20' },
  { num: '21', name: 'Especie protegida', grade: '8a', gradeR1: '7b+', gradeR2: '8a', lengthR1: '43m', lengthR2: '52m', drawsR1: '16', drawsR2: '17' },
  { num: '22', name: 'Directísima', grade: '7c+?', gradeR1: '7b', gradeR2: '7c+?', lengthR1: '40m', lengthR2: '55m', drawsR1: '18', drawsR2: '23', notes: 'Terminando por Simbiosis 7c+? 55m (23 cintas).' },
  { num: '23', name: 'Simbiosis', grade: '8a+?', gradeR1: '8a?', gradeR2: '8a+?', lengthR1: '40m', lengthR2: '55m', drawsR1: '18', drawsR2: '25' },
  { num: '24', name: 'Quebrantahuesos', grade: '8a?', length: '50m', draws: '20' },
];

export const REPISA_NOTES = [
  'Podemos subir a la repisa por las vías 9, 10, 11 y 12.',
  'Hay cuerda fija para movernos más libremente por la repisa, teniendo bastante espacio para movernos y sentarnos a descansar dos cordadas perfectamente.',
  'Las vías tienen descuelgues intermedios para desmontar con más comodidad ya que hay bastante desplome.',
  'Para bajar de la repisa al suelo podemos hacer rápel desde las chapas con anilla que hay a la izquierda de la repisa o bien desde el descuelgue que hay a la derecha de la repisa.',
];

export const REPISA_TOPOS: ImageItem[] = [
  { id: 'penia-home-vista-repisa', alt: "Escalando los primeros metros de Rock n'wall hacia la repisa", caption: 'Escalando los primeros metros de "Rock n\'wall" llegando a la repisa (también válido para Motörhead, Jugando con el diablo y Lagrimas endemoniadas)', kind: 'photo' },
  { id: 'repisa-home-vias', alt: 'Croquis de las vías desde la repisa', caption: 'Croquis — Vías que se escalan subiendo a la repisa', kind: 'topo' },
  { id: 'home-repisa', alt: 'Varias cordadas en la repisa y escalando Madurito sexy', caption: 'Varias cordadas en la repisa y escalando "Madurito sexy" con camisa blanca', kind: 'photo' },
  { id: 'repisa-antena-1024', alt: 'Vista de la repisa y líneas de descenso', caption: 'Repisa equipada con cuerda fija y rápeles laterales', kind: 'topo' },
  { id: 'pared-diablo', alt: 'Pared del diablo con líneas pintadas', caption: 'Sector Pared del Diablo desde la repisa', kind: 'topo' },
  { id: 'motorhead-rocio-2', alt: 'Escalando Motörhead desde la repisa', caption: 'Motörhead desde la repisa', kind: 'photo' },
];

export const REPISA_ROUTES: SportRoute[] = [
  { num: '1', name: 'Locura galopante', grade: '7c+/8a', gradeR1: '7b', gradeR2: '7c+/8a', lengthR1: '25m', lengthR2: '35m', drawsR1: '16', drawsR2: '23' },
  { num: '2', name: 'Madurito sexy', grade: '7c+', gradeR1: '7b+', gradeR2: '7c+', lengthR1: '30m', lengthR2: '40m', drawsR1: '17', drawsR2: '24' },
  { num: '11', name: "Rock n'wall", grade: '8a', gradeR1: '7b+', gradeR2: '8a', lengthR1: '35m', lengthR2: '50m', drawsR1: '14', drawsR2: '23' },
  { num: '12', name: 'Motörhead', grade: '7c+', gradeR1: '7b+', gradeR2: '7c+', lengthR1: '35m', lengthR2: '50m', drawsR1: '15', drawsR2: '24' },
  { num: '13', name: 'Lagrimas endemoniadas', grade: '7c+', gradeR1: '7b+', gradeR2: '7c+', lengthR1: '35m', lengthR2: '50m', drawsR1: '15', drawsR2: '22' },
  { num: '14', name: 'Jugando con el diablo', grade: '7c', gradeR1: '7b+', gradeR2: '7c', lengthR1: '35m', lengthR2: '55m', drawsR1: '15', drawsR2: '28' },
  { num: '23', name: 'Simbiosis', grade: '8a+?', gradeR1: '8a?', gradeR2: '8a+?', lengthR1: '30m', lengthR2: '45m', drawsR1: '14', drawsR2: '22' },
  { num: '24', name: 'Quebrantahuesos', grade: '8a?', length: '30m', draws: '16' },
];

export const LOCURA_GALLERY: ImageItem[] = [
  { id: 'img-1866', alt: 'Locura galopante segundo largo', caption: 'Locura galopante 7c+ (L2 desde repisa)', kind: 'photo' },
  { id: 'locura-galop-l2-1', alt: 'Locura galopante L2 secuencia', caption: 'Locura galopante 7c+ L2', kind: 'photo' },
  { id: 'img-1932', alt: 'Locura galopante desplome de chorreras', caption: 'Locura galopante 7c+ L2', kind: 'photo' },
  { id: 'img-3029', alt: 'Escalando desde la repisa', caption: 'Galería repisa — Locura galopante', kind: 'photo' },
  { id: 'img-3032', alt: 'Secuencia en chorreras desde la repisa', caption: 'Galería repisa — Locura galopante', kind: 'photo' },
  { id: 'img-3034', alt: 'Paso desplomado desde la repisa', caption: 'Galería repisa — Locura galopante', kind: 'photo' },
  { id: 'img-3047', alt: 'Progresión en muro de chorreras', caption: 'Galería repisa — Locura galopante', kind: 'photo' },
  { id: 'img-3041', alt: 'Detalle de escalada en la repisa', caption: 'Galería repisa — Locura galopante', kind: 'photo' },
];

export const TECHO_TOPOS: ImageItem[] = [
  { id: 'techo-antenas-vias-2-1024', alt: 'Croquis de las vías que recorren el techo', caption: 'Croquis — Vías del Techo', kind: 'topo' },
  { id: 'techo-antenas-reuniones2', alt: 'Reuniones y descuelgues del sector Techo', caption: 'Esquema de reuniones y descuelgues del Techo', kind: 'topo' },
];

export const TECHO_NOTES = [
  'En este lado de la pared va entrando más tarde el sol y en el techo entra muy tarde.',
  'La vía 17 "Lady halcón" al llegar a la repisa a 45m podemos continuar otras 6 chapas con cintas fijas más hasta otro descuelgue que pertenece al segundo largo.',
  'Las vías 19 "Gestiona la mente" y 20 "Especie protegida" 52m las últimas cintas están fijas y podemos bajarnos directamente al suelo desde el segundo descuelgue con cuerda de 100m porque llegamos al tramo con peldaños.',
  'Para escalar las vías 22 "Simbiosis" y 23 "Quebrantahuesos" será mejor subir hasta la primera reunión a 12m y así la cuerda irá mejor y tienen algunas cintas fijas.',
];

export const DIRECTISIMA_NOTE = {
  title: '21. Directísima: A1+ (2009)',
  openers: 'Abierta por J. Martín "Mercury", J. Palomares y J. Casillas en el año 2009.',
  body: 'El segundo largo "L2" dibujado en color amarillo, usaron cordinos, alguna uña y algunos parabolt para abrirlo, se puede escalar en libre empezando por la placa de "Especie protegida" y al llegar al desplome de chorreras continuar escalando hacia la derecha por las chorreras y una plancha lisa con buenos invertidos, en la penúltima chapa se cruza "Simbiosis" que sigue por el techo hasta un primer descuelgue al que podemos llegar quedando más intensa de grado. D1: 7c+? 55m con cuerda de 100m llegaremos a la repisa.',
};

export const GESTIONA_GALLERY: ImageItem[] = [
  { id: 'gestiona-mente-4-copia', alt: 'Gestiona la mente secuencia 4', caption: 'Gestiona la mente', kind: 'photo' },
  { id: 'gestiona-mente-5-copia', alt: 'Gestiona la mente secuencia 5', caption: 'Gestiona la mente', kind: 'photo' },
  { id: 'gestiona-mente-6-copia', alt: 'Gestiona la mente secuencia 6', caption: 'Gestiona la mente', kind: 'photo' },
  { id: 'gestiona-mente-8-copia', alt: 'Gestiona la mente secuencia 8', caption: 'Gestiona la mente', kind: 'photo' },
  { id: 'gestiona-mente-7-copia', alt: 'Gestiona la mente secuencia 7', caption: 'Gestiona la mente', kind: 'photo' },
  { id: 'gestiona-mente-1-copia', alt: 'Gestiona la mente secuencia 1', caption: 'Gestiona la mente', kind: 'photo' },
  { id: 'gestiona-mente-3-copia', alt: 'Gestiona la mente secuencia 3', caption: 'Gestiona la mente', kind: 'photo' },
];

export const PARED_IZQ_NOTES = [
  'La pared de la izquierda tiene un pie de vía más cómodo con la sombra de unos olivos para los días soleados.',
  'Las vías "Coronavirus" y "Paciencia" son muy recomendables por ser recorridos espectaculares en roca excelente.',
  'La vía 3 "Combinado canario" desde el suelo podemos escalar 45m hasta un descuelgue intermedio, para hacer el segundo largo completo subir a la repisa.',
  'La vía 4 "Aúfale Nene" se puede escalar desde el suelo hasta arriba pero por el desplome que tiene se notará el peso de la cuerda, las cintas llevan un recorrido muy recto para evitar quiebros.',
];

export const PARED_IZQ_CREDITS = [
  '"Paciencia": Abierta por Ralph Boris y Nuria Castejón, bonita placa técnica en buena roca de caliza gris.',
  '"Diablillo": Abierta con mi hermano Ralph. Ideal para calentar en buena roca.',
  '"Maldita sea la fuerte" y "Anatomía del miedo": Abiertas con Rocío Gras.',
];

export const PARED_IZQ_TOPOS: ImageItem[] = [
  { id: 'pared-izquierd-deportiva-web', alt: 'Croquis general Pared Izquierda deportiva', caption: 'Croquis — Pared Izquierda (Deportiva)', kind: 'topo' },
  { id: 'pared-deportiva-izquierda1', alt: 'Detalle vías Pared Izquierda', caption: 'Líneas de la Pared Izquierda', kind: 'topo' },
  { id: 'placa-antenas-web', alt: 'Placa técnica de la zona izquierda', caption: 'Placa de caliza gris en Pared Izquierda', kind: 'topo' },
  { id: 'img-2754', alt: 'Escalando en Pared Izquierda', caption: 'Pared Izquierda', kind: 'photo' },
  { id: 'img-2749', alt: 'Secuencia en Pared Izquierda', caption: 'Pared Izquierda', kind: 'photo' },
  { id: 'img-2736', alt: 'Movimiento en placa Pared Izquierda', caption: 'Pared Izquierda', kind: 'photo' },
];

export const PARED_IZQ_ROUTES: SportRoute[] = [
  { num: '1', name: 'Coronavirus', grade: '7a+', length: '45m', draws: '22', notes: 'Muy recomendable, roca excelente.' },
  { num: '2', name: 'Canario inquieto', grade: '7c', gradeR1: '6c', gradeR2: '7c', lengthR1: '20m', lengthR2: '40m', drawsR1: '11', drawsR2: '22' },
  { num: '3', name: 'Combinado canario', grade: '8a?', gradeR1: '6b+', gradeR2: '8a?', lengthR1: '15m', lengthR2: '45m', drawsR1: '9', drawsR2: '23', notes: 'Descuelgue intermedio a 45m.' },
  { num: '4', name: 'Aúfale Nene', grade: '8a', gradeR1: '6b+', gradeR2: '8a', lengthR1: '15m', lengthR2: '50m', drawsR1: '9', drawsR2: '23', notes: 'Cintas rectas para evitar quiebros.' },
  { num: '7', name: 'Paciencia', grade: '7a', length: '40m', draws: '17', openers: 'Ralph Boris y Nuria Castejón', notes: 'Placa técnica en caliza gris.' },
  { num: '8', name: 'Anatomía del miedo', grade: '6c', length: '35m', draws: '17', openers: 'con Rocío Gras' },
  { num: '9', name: 'Diablillo', grade: '6b+', length: '30m', draws: '13', openers: 'con Ralph Kammerlander', notes: 'Ideal para calentar.' },
  { num: '10', name: 'Maldita sea la fuerte', grade: '6b', length: '30m', draws: '13', openers: 'con Rocío Gras' },
];

export const REPISA_IZQ_NOTE =
  'Aquí también podemos subir a la repisa por un largo muy bonito de regletas y llegar a una repisa cómoda que nos permite movernos a la cueva de la izquierda.';

export const REPISA_IZQ_TOPO: ImageItem[] = [
  { id: 'pared-izquierda-repisa', alt: 'Croquis Repisa de la Pared Izquierda', caption: 'Croquis — Vías desde la repisa de Pared Izquierda', kind: 'topo' },
];

export const REPISA_IZQ_ROUTES: SportRoute[] = [
  { num: '3', name: 'Combinado canario', grade: '8a+?', gradeR1: '8a/+?', gradeR2: '8a+?', lengthR1: '35m', lengthR2: '45m', drawsR1: '15', drawsR2: '21' },
  { num: '4', name: 'Aúfale Nene', grade: '8a', length: '35m', draws: '14' },
  { num: '5', name: 'Depredador', grade: '8a+?', length: '35m', draws: '17' },
  { num: '6', name: 'On fire', grade: '8b?', gradeR1: '8a?', gradeR2: '8b?', lengthR1: '15m', lengthR2: '40m', drawsR1: '10', drawsR2: '24' },
];
