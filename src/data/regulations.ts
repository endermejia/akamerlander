export type SectorRegId =
  | 'pena-home'
  | 'pena-alicante'
  | 'sherpa'
  | 'sherpita'
  | 'cafe-paraiso'
  | 'esquenall'
  | 'sherpa-group';

export type RegStatus = 'open' | 'restricted' | 'partial';

export interface SectorRegState {
  status: RegStatus;
  label: string;
  shortLabel: string;
  note: string;
  inSeason: boolean;
  year: number;
}

export interface EarlyOpeningEntry {
  sectorId: Exclude<SectorRegId, 'sherpa-group'>;
  /** 1-indexed month (1 = Jan, 5 = May, 6 = Jun) */
  fromMonth: number;
  fromDay?: number;
  note: string;
}

export interface AnnualOverride {
  year: number;
  openedEarly: EarlyOpeningEntry[];
  generalNote?: string;
}

export interface BannerState {
  variant: 'open' | 'restricted';
  badgeText: string;
  headline: string;
  body: string;
  updateNote?: string;
  restrictedList: string[];
  openList: string[];
}

export const ANNUAL_NESTING_WINDOW = {
  startMonth: 1,
  endMonth: 6,
  species: 'águila perdicera',
  area: 'Barranco del Caldero',
  extraWalls: ['Torre del Ojal', 'Cresta de las Jotas'],
};

const MONTH_UPPER = [
  'ENERO',
  'FEBRERO',
  'MARZO',
  'ABRIL',
  'MAYO',
  'JUNIO',
  'JULIO',
  'AGOSTO',
  'SEPTIEMBRE',
  'OCTUBRE',
  'NOVIEMBRE',
  'DICIEMBRE',
];

export const REGULATED_SECTORS = new Set<SectorRegId>([
  'pena-alicante',
  'sherpa',
  'sherpita',
  'cafe-paraiso',
]);

/**
 * Excepciones / aperturas anticipadas registradas por año.
 * Por defecto, cada año de enero a junio se restringen los sectores del Barranco del Caldero.
 * Si en un año concreto se abre algún sector antes del 1 de julio, añádelo aquí.
 */
export const YEARLY_OVERRIDES: AnnualOverride[] = [
  {
    year: 2026,
    openedEarly: [
      {
        sectorId: 'sherpa',
        fromMonth: 5,
        fromDay: 1,
        note: 'Abierto anticipadamente en mayo 2026.',
      },
      {
        sectorId: 'cafe-paraiso',
        fromMonth: 5,
        fromDay: 1,
        note: 'Abierto anticipadamente en mayo 2026.',
      },
    ],
    generalNote: 'Mayo 2026: Queda abierto el Sherpa y Café Paraíso.',
  },
];

const SECTOR_NAMES: Record<Exclude<SectorRegId, 'sherpa-group'>, string> = {
  'pena-home': "Penya de l'Home",
  'pena-alicante': 'Peña Alicante',
  sherpa: 'Sherpa',
  sherpita: 'Sherpita',
  'cafe-paraiso': 'Café Paraíso',
  esquenall: "Esquenall de l'Home",
};

export function getEffectiveDate(): Date {
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('fecha');
    if (param && /^\d{4}-\d{2}-\d{2}$/.test(param)) {
      const [y, m, d] = param.split('-').map(Number);
      const parsed = new Date(y, m - 1, d, 12, 0, 0);
      if (
        parsed.getFullYear() === y &&
        parsed.getMonth() === m - 1 &&
        parsed.getDate() === d
      ) {
        return parsed;
      }
    }
  }
  return new Date();
}

export function isNestingSeason(date: Date): boolean {
  const month = date.getMonth() + 1;
  return month >= ANNUAL_NESTING_WINDOW.startMonth && month <= ANNUAL_NESTING_WINDOW.endMonth;
}

function getEarlyOpening(
  id: Exclude<SectorRegId, 'sherpa-group'>,
  date: Date,
): EarlyOpeningEntry | undefined {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const ov = YEARLY_OVERRIDES.find((o) => o.year === year);
  if (!ov) return undefined;
  return ov.openedEarly.find((entry) => {
    if (entry.sectorId !== id) return false;
    const fromDay = entry.fromDay ?? 1;
    return month > entry.fromMonth || (month === entry.fromMonth && day >= fromDay);
  });
}

export function getSectorRegulation(id: SectorRegId, date: Date = new Date()): SectorRegState {
  const year = date.getFullYear();
  const inSeason = isNestingSeason(date);

  if (id === 'sherpa-group') {
    const s = getSectorRegulation('sherpa', date);
    const sp = getSectorRegulation('sherpita', date);
    if (s.status === 'open' && sp.status === 'open') {
      return {
        status: 'open',
        label: inSeason ? s.label : 'ABIERTO',
        shortLabel: 'ABIERTO',
        note: inSeason
          ? `Sherpa y Sherpita abiertos en ${year}.`
          : `Fuera de época de nidificación (restringido Ene–Jun cada año).`,
        inSeason,
        year,
      };
    }
    if (s.status === 'restricted' && sp.status === 'restricted') {
      return {
        status: 'restricted',
        label: `RESTRINGIDO ENE–JUN ${year}`,
        shortLabel: 'RESTR.',
        note: `Sherpa y Sherpita restringidos de enero a junio (${year}) por nidificación del ${ANNUAL_NESTING_WINDOW.species} en el ${ANNUAL_NESTING_WINDOW.area}.`,
        inSeason,
        year,
      };
    }
    if (s.status === 'open' && sp.status === 'restricted') {
      return {
        status: 'partial',
        label: 'SHERPA ABIERTO · SHERPITA RESTR.',
        shortLabel: 'PARCIAL',
        note: `${s.note} Atención: Sherpita sigue bajo restricción Ene–Jun ${year} (${ANNUAL_NESTING_WINDOW.area}).`,
        inSeason,
        year,
      };
    }
    return {
      status: 'partial',
      label: 'APERTURA PARCIAL',
      shortLabel: 'PARCIAL',
      note: `${s.note} ${sp.note}`,
      inSeason,
      year,
    };
  }

  if (!REGULATED_SECTORS.has(id)) {
    return {
      status: 'open',
      label: 'ABIERTO',
      shortLabel: 'ABIERTO',
      note: 'Sin restricción anual por nidificación.',
      inSeason,
      year,
    };
  }

  if (!inSeason) {
    return {
      status: 'open',
      label: 'ABIERTO',
      shortLabel: 'ABIERTO',
      note: `Fuera de época de nidificación. Restricción anual de enero a junio (próxima: Ene ${year + 1}).`,
      inSeason,
      year,
    };
  }

  const early = getEarlyOpening(id, date);
  if (early) {
    const mName = MONTH_UPPER[early.fromMonth - 1] ?? 'MES';
    return {
      status: 'open',
      label: `ABIERTO (${mName} ${year})`,
      shortLabel: 'ABIERTO',
      note: early.note,
      inSeason,
      year,
    };
  }

  return {
    status: 'restricted',
    label: `RESTRINGIDO ENE–JUN ${year}`,
    shortLabel: 'RESTR.',
    note: `Prohibida la escalada de enero a junio (${year}) por nidificación del ${ANNUAL_NESTING_WINDOW.species} en el ${ANNUAL_NESTING_WINDOW.area}.`,
    inSeason,
    year,
  };
}

export function getGlobalBannerState(date: Date = new Date()): BannerState {
  const year = date.getFullYear();
  const inSeason = isNestingSeason(date);

  const allIds: Exclude<SectorRegId, 'sherpa-group'>[] = [
    'pena-home',
    'esquenall',
    'sherpa',
    'cafe-paraiso',
    'pena-alicante',
    'sherpita',
  ];

  if (!inSeason) {
    return {
      variant: 'open',
      badgeText: '● TODOS ABIERTOS',
      headline: `Fuera de época de nidificación · Regulación anual Ene–Jun (próxima: Ene ${year + 1})`,
      body: `Cada año, entre enero y junio, queda temporalmente prohibida la escalada por nidificación del ${ANNUAL_NESTING_WINDOW.species} en los sectores del ${ANNUAL_NESTING_WINDOW.area} (Peña Alicante, Torre del Ojal, Cresta de las Jotas, Sherpa, Sherpita y Café Paraíso), salvo apertura anticipada confirmada ese año. Ahora mismo estamos fuera de ese periodo.`,
      restrictedList: [],
      openList: [...allIds.map((i) => SECTOR_NAMES[i]), ...ANNUAL_NESTING_WINDOW.extraWalls],
    };
  }

  const restrictedList: string[] = [];
  const openList: string[] = [];
  const earlyOpenedNames: string[] = [];

  for (const id of allIds) {
    const st = getSectorRegulation(id, date);
    if (st.status === 'restricted') {
      restrictedList.push(SECTOR_NAMES[id]);
    } else {
      openList.push(SECTOR_NAMES[id]);
      if (REGULATED_SECTORS.has(id)) {
        earlyOpenedNames.push(SECTOR_NAMES[id]);
      }
    }
  }
  restrictedList.push(...ANNUAL_NESTING_WINDOW.extraWalls);

  const ov = YEARLY_OVERRIDES.find((o) => o.year === year);
  const updateNote =
    earlyOpenedNames.length > 0
      ? ov?.generalNote ?? `Apertura anticipada en ${year}: ${earlyOpenedNames.join(', ')}.`
      : undefined;

  const headline =
    earlyOpenedNames.length > 0
      ? `${ANNUAL_NESTING_WINDOW.area} restringido Ene–Jun ${year} · Abiertos anticipadamente: ${earlyOpenedNames.join(' y ')}`
      : `${ANNUAL_NESTING_WINDOW.area} restringido Ene–Jun ${year} · Penya de l'Home y Esquenall abiertos`;

  return {
    variant: 'restricted',
    badgeText: `▲ REGULACIÓN ${year}`,
    headline,
    body: `De enero a junio de cada año queda temporalmente prohibida la escalada por nidificación del ${ANNUAL_NESTING_WINDOW.species} en el ${ANNUAL_NESTING_WINDOW.area}, salvo apertura anticipada específica en el año en curso.`,
    updateNote,
    restrictedList,
    openList,
  };
}

export function getSectorBannerState(sectorId: SectorRegId, date: Date = new Date()): BannerState {
  const st = getSectorRegulation(sectorId, date);
  const year = date.getFullYear();
  const displayName =
    sectorId === 'sherpa-group'
      ? 'SHERPA Y SHERPITA'
      : SECTOR_NAMES[sectorId].toUpperCase();

  if (st.status === 'open') {
    const badgeText = st.inSeason ? `● ${st.label}` : '● ABIERTO HOY';
    const headline = st.inSeason
      ? `${displayName} · ${st.label}`
      : `${displayName} · Fuera de época de nidificación (próxima restricción: Ene ${year + 1})`;
    return {
      variant: 'open',
      badgeText,
      headline,
      body: st.note,
      restrictedList: [],
      openList: [],
    };
  }

  if (st.status === 'partial') {
    return {
      variant: 'open',
      badgeText: `● ${st.label}`,
      headline: `${displayName} · Sherpa abierto, Sherpita restringida Ene–Jun ${year}`,
      body: st.note,
      restrictedList: [],
      openList: [],
    };
  }

  return {
    variant: 'restricted',
    badgeText: `▲ RESTRINGIDO ${year}`,
    headline: `RESTRICCIÓN ENE–JUN ${year} · ${displayName} (${ANNUAL_NESTING_WINDOW.area})`,
    body: st.note,
    restrictedList: [],
    openList: [],
  };
}
