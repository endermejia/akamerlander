import type { ImageItem, ScrollspyItem, SportRoute } from './types';

export const PENA_ALICANTE_DEPORTIVA_HERO: ImageItem = {
  id: 'dsc-0195',
  alt: 'Pared de Peña Alicante en el Barranco del Caldero',
  caption: 'Peña Alicante — Escalada Deportiva',
  kind: 'photo',
};

export const PENA_ALICANTE_DEPORTIVA_NAV: ScrollspyItem[] = [
  { id: 'acceso', label: 'Acceso & Repisa' },
  { id: 'descuelgues', label: 'Descuelgues' },
  { id: 'canal-repisa', label: 'Canal / Repisa (1–29)' },
  { id: 'contrafuerte', label: 'Contrafuerte / Chorreras (30–54)' },
  { id: 'creditos', label: 'Créditos' },
];

export const ACCESS_TEXT = [
  'Sector orientado al NW, nos proporciona sombra por la mañana, en meses de verano entra el sol a las 15h y ya en diciembre entra muy poco a última hora. En Julio y Agosto la humedad de la noche la absorbe la roca más anaranjada y crea un tacto húmedo que desaparece a media mañana cuando sopla aire, las vías que hay sobre el contrafuerte están más expuestas al aire y los segundos largos son de caliza gris de muy buena roca.',
  'Desde el parking son 20 minutos, caminamos por la pista unos 100m y al final de una pequeña subida sale un camino señalizado a la derecha por el racó del caldero, desde donde se divisa la Peña de Alicante y en su base el sector de deportiva "Chorreras".',
];

export const ACCESS_IMAGES: ImageItem[] = [
  { id: 'paredes-alicante', alt: 'Panorámica de las paredes de Peña Alicante', caption: 'Paredes de Peña Alicante', kind: 'topo' },
  { id: 'chorreras-alicante', alt: 'Sector Chorreras en la base de Peña Alicante', caption: 'Sector Chorreras en la base', kind: 'topo' },
  { id: 'terapia4', alt: 'Escalando Terapia en la tapia en Peña Alicante', caption: 'Terapia en la tapia', kind: 'photo' },
  { id: 'ferrata-alicante', alt: 'Acceso por cuerda fija y peldaños a la repisa', caption: 'Acceso a la repisa por peldaños y cuerdas fijas', kind: 'photo' },
  { id: 'img-7143', alt: 'Subida por la canal equipada', caption: 'Canal interior equipada', kind: 'photo' },
];

export const REPISA_SUPERIOR_IMAGES: ImageItem[] = [
  { id: 'img-7409', alt: 'Repisa superior de Peña Alicante', caption: 'Imágenes de la repisa superior', kind: 'photo' },
  { id: 'img-7321', alt: 'Vista desde la repisa superior', caption: 'Imágenes de la repisa superior', kind: 'photo' },
  { id: '793bfd05-e81c-4066-a7ef-c9b861849ba6-1-105-c', alt: 'Escaladores en la repisa superior de Peña Alicante', caption: 'Imágenes de la repisa superior', kind: 'photo' },
];

export const DESCUELGUES_TEXT = [
  'Aquí se describen vías deportivas para escalar un largo de cuerda hasta 50m y poder volver a la repisa con cuerda de 80m ó 100m. Para ver los recorridos completos hasta cumbre hay que mirar los croquis de Multipitch.',
  'Las vías: "Infierno", "Cortocircuito" y "Ay mi cabeza" se pueden escalar hasta los 50m de recorrido donde hay un descuelgue. A mitad de recorrido a 20m pasaremos de largo la reunión de pared para hacer multipitch.',
  'Los descuelgues están situados en los lugares donde no haya roce para bajar.',
];

export const DESCUELGUES_IMAGES: ImageItem[] = [
  { id: 'cadena-azul', alt: 'Símbolo de cadena azul indicando descuelgue', caption: 'Descuelgue equipado con cadena', kind: 'legend' },
  { id: 'descuelgue', alt: 'Ejemplo de descuelgue', caption: 'Descuelgue situado para evitar roce', kind: 'legend' },
];

export const CANAL_ACCESS_TEXT = [
  'El acceso a las rutas 1 a 18 se realiza por la canal interior del sector, subiendo por peldaños y cuerdas fijas.',
  'Tras superar los primeros peldaños encontramos las vías: "Rocinante" y "Tonterías las justas" que tienen en común las primeras 7 chapas.',
  'A continuación viene la vía "Todos contra el fuerte" que empieza muy pegada al contrafuerte en sus primeros 10m y se puede evitar subiendo a la repisa exterior y comenzar la vía desde ahí.',
];

export const CANAL_TOPO: ImageItem = {
  id: 'repisa-pena-pared-reducida-num',
  alt: 'Croquis vías 1 a 29 desde la repisa superior de Peña Alicante',
  caption: 'Croquis — Canal Interior / Repisa Superior (1–29)',
  kind: 'topo',
};

export const CANAL_ROUTES: SportRoute[] = [
  { num: '1', name: 'Hormona dominante', grade: '6b/+', length: '30m' },
  { num: '2', name: 'Lo que el alisio se llevó', grade: '6b/+', length: '30m', byAlex: true },
  { num: '3', name: 'Pierre nodoyuna', grade: '6b/+', length: '28m' },
  { num: '4', name: 'War inside my head', grade: '6b/+', length: '26m', byAlex: true },
  { num: '5', name: 'Electroshock', grade: '7a+', length: '16m', byAlex: true, openers: 'con Ralph Kammerlander' },
  { num: '6', name: 'Paranoid', grade: '7a+/b', length: '18m' },
  { num: '7', name: 'Ozzy Osbourne', grade: '7a', length: '18m', byAlex: true },
  { num: '8', name: 'Suicidal tendencies', grade: '7b/+', length: '22m', byAlex: true, openers: 'con Ralph Kammerlander' },
  { num: '9', name: 'Angel of death', grade: '7b+', length: '22m', byAlex: true },
  { num: '10', name: 'Infierno', grade: '7b+', gradeR1: '7b', gradeR2: '7b+', lengthR1: '25m', lengthR2: '45m', draws: '25', byAlex: true, openers: 'con Ralph Kammerlander' },
  { num: '11', name: 'Achicharraíto', grade: '7c', length: '48m', byAlex: true },
  { num: '12', name: 'Cortocircuito', grade: '7b+', gradeR1: '7b', gradeR2: '7b+', lengthR1: '30m', lengthR2: '50m', draws: '25', byAlex: true },
  { num: '13', name: 'Cerebro destruido', grade: '7c', length: '30m', byAlex: true, openers: 'con Alberto Gil "Friki"' },
  { num: '14', name: 'Terapia en la tapia', grade: '7b+', length: '35m', byAlex: true },
  { num: '15', name: "Seek n' destroy", grade: '7b+', length: '45m', draws: '22', byAlex: true },
  { num: '16', name: 'Ay mi cabeza!', grade: '7b+', gradeR1: '7b', gradeR2: '7b+', lengthR1: '45m', lengthR2: '45m', draws: '23', byAlex: true },
  { num: '17', name: 'Sin reputación no hay respeto', grade: '7c+', length: '25m', byAlex: true },
  { num: '18', name: 'Todos contra el fuerte', grade: '8a', length: '45m', notes: 'Entera: 8a (45m) · Desde la repisa: 7c (35m).' },
  { num: '19', name: 'Tonterías las justas', grade: '8a', length: '50m', draws: '26', byAlex: true },
  { num: '20', name: 'Rocinante', grade: '8a+', gradeR1: '7c', gradeR2: '8a+', lengthR1: '30m', lengthR2: '45m', byAlex: true },
  { num: '21', name: 'Sensación de pinzar', grade: '8a', gradeR1: '7c', gradeR2: '8a', lengthR1: '35m', lengthR2: '45m' },
  { num: '22', name: 'Aromas del cabezo', grade: '8a+', gradeR1: '8a', gradeR2: '8a+', lengthR1: '35m', lengthR2: '45m' },
  { num: '23', name: 'Inima', grade: '7c', gradeR1: '7c', lengthR1: '15m' },
  { num: '24', name: 'Mona lisa', grade: '8a+', gradeR2: '8a+', lengthR2: '40m' },
  { num: '25', name: 'Manzana de newton', grade: '8b', length: '40m' },
  { num: '26', name: '27 primaveras', grade: '7c+', length: '40m' },
  { num: '27', name: 'Confía en nadie', grade: '8b+', length: '45m' },
  { num: '28', name: 'Terra', grade: '7c/+', length: '40m' },
  { num: '29', name: 'Avalon', grade: '7c/+', length: '40m' },
];

export const CONTRAF_TOPOS: ImageItem[] = [
  { id: 'pea-a-sin-contrafuertejpg', alt: 'Croquis Peña Alicante sin contrafuerte (vías 30 a 40)', caption: 'Croquis — Zona sin contrafuerte (30–40)', kind: 'topo' },
  { id: 'chorreras-alicante-croquis', alt: 'Croquis sector Chorreras de Peña Alicante', caption: 'Croquis — Chorreras Alicante (41–54)', kind: 'topo' },
  { id: 'chorreras-pintado-lineas-y-grados1-awv9lk7rvqtzlkg8', alt: 'Chorreras líneas y grados pintados', caption: 'Líneas y grados pintados — Chorreras', kind: 'topo' },
];

export const CONTRAF_ROUTES: SportRoute[] = [
  { num: '30', name: 'Amnesia', grade: '7c', openers: 'con Fabián Gomis' },
  { num: '31', name: 'Danza mora', grade: '8a+' },
  { num: '32', name: 'Clemencia', grade: '8b' },
  { num: '33', name: 'Caribbean power', grade: '8b' },
  { num: '34', name: 'Columneta', grade: '8a+/b', gradeR1: '7c+', gradeR2: '8a+/b' },
  { num: '35', name: 'Pasión de hija', grade: '8a+/b', gradeR1: '8a+', gradeR2: '8a+/b' },
  { num: '36', name: 'Pasión de padre', grade: '8a+', gradeR1: '8a', gradeR2: '8a+' },
  { num: '37', name: 'Sucina Power', grade: '8b', gradeR1: '7b', gradeR2: '8b' },
  { num: '38', name: 'Dragosté', grade: '7a+ / ?', gradeR1: '7a+', gradeR2: '?' },
  { num: '39', name: 'Pitulichón', grade: '7c+', gradeR1: '6c+', gradeR2: '7c+' },
  { num: '40', name: 'Jury', grade: '7b' },
  { num: '41', name: 'Foarte usoara', grade: '7a', gradeR1: '6b+', gradeR2: '7a' },
  { num: '42', name: 'Fiager', grade: '8a', gradeR1: '7a', gradeR2: '8a' },
  { num: '43', name: 'Trío de ases', grade: '7c' },
  { num: '44', name: 'Zaperoco', grade: '7b', gradeR1: '7a+', gradeR2: '7b', openers: 'con Ralph Kammerlander' },
  { num: '45', name: 'Carne fiesta', grade: '7b', gradeR1: '7a', gradeR2: '7b' },
  { num: '46', name: 'Papitas arrugadas', grade: '7a' },
  { num: '47', name: 'Bienmesabe', grade: '7a+' },
  { num: '48', name: 'Txoriburu', grade: '6c', gradeR1: '6b+', gradeR2: '6c' },
  { num: '49', name: '(Sin nombre)', grade: '6a' },
  { num: '50', name: '(Sin nombre)', grade: '6a+' },
  { num: '51', name: '(Sin nombre)', grade: 'V' },
  { num: '52', name: '(Sin nombre)', grade: '6a+' },
  { num: '53', name: 'Broca quemada', grade: '6c' },
  { num: '54', name: 'Cortocircuito', grade: '6c' },
];

export const CREDITS_TEXT = [
  'Las vías marcadas con [AK] (color verde en la web original): abiertas por Alex Kammerlander.',
  '"Amnesia" abierta con Fabián Gomis.',
  '"Suicidal tendencies", "Infierno", "Zaperoco" y "Electroshock" abiertas con Ralph Kammerlander.',
  '"Cerebro destruido" abierta con Alberto Gil "Friki".',
];
