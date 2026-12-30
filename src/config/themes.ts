export type ThemeId =
  | 'default'
  | 'natal'
  | 'ano-novo'
  | 'carnaval'
  | 'semana-santa'
  | 'aniversario-palmas'
  | 'proclamacao-republica'
  | 'tocantins';

export type ThemePreference = 'auto' | ThemeId;

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  shortName: string;
  description: string;
  greeting: string;
  /** Preview swatches: [navy, accent, secondary] */
  swatches: [string, string, string];
  /** Static label for fixed holidays; dynamic labels are resolved via getThemeDateRangeLabel */
  periodLabel: string;
  accentHex: string;
  navyHex: string;
}

export const THEME_STORAGE_KEY = 'coop63_theme_preference';
export const OPEN_THEME_MODAL_EVENT = 'coop63_open_theme_modal';

/**
 * Calcula o Domingo de Páscoa usando o algoritmo gregoriano de Meeus/Jones/Butcher.
 */
export function getEasterDate(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31); // 3 = março, 4 = abril
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

function addDays(base: Date, days: number): Date {
  const result = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  result.setDate(result.getDate() + days);
  return result;
}

function toDayKey(date: Date): number {
  return date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
}

function formatShortPtBr(date: Date): string {
  const months = [
    'jan', 'fev', 'mar', 'abr', 'mai', 'jun',
    'jul', 'ago', 'set', 'out', 'nov', 'dez',
  ];
  return `${String(date.getDate()).padStart(2, '0')} ${months[date.getMonth()]}`;
}

export function getCarnavalWindow(year: number): { start: Date; end: Date } {
  const easter = getEasterDate(year);
  return {
    start: addDays(easter, -51), // Sexta-feira antes do Carnaval
    end: addDays(easter, -46),   // Quarta-feira de Cinzas
  };
}

export function getSemanaSantaWindow(year: number): { start: Date; end: Date } {
  const easter = getEasterDate(year);
  return {
    start: addDays(easter, -7), // Domingo de Ramos
    end: easter,                // Domingo de Páscoa
  };
}

export function getThemeDateRangeLabel(id: ThemeId, year: number, referenceDate?: Date): string {
  switch (id) {
    case 'natal':
      return '01 dez – 26 dez';
    case 'ano-novo':
      return '27 dez – 06 jan';
    case 'carnaval': {
      let targetYear = year;
      if (referenceDate) {
        const currentWindow = getCarnavalWindow(year);
        if (toDayKey(referenceDate) > toDayKey(currentWindow.end)) {
          targetYear = year + 1;
        }
      }
      const { start, end } = getCarnavalWindow(targetYear);
      return `${formatShortPtBr(start)} – ${formatShortPtBr(end)} (${targetYear})`;
    }
    case 'semana-santa': {
      let targetYear = year;
      if (referenceDate) {
        const currentWindow = getSemanaSantaWindow(year);
        if (toDayKey(referenceDate) > toDayKey(currentWindow.end)) {
          targetYear = year + 1;
        }
      }
      const { start, end } = getSemanaSantaWindow(targetYear);
      return `${formatShortPtBr(start)} – ${formatShortPtBr(end)} (${targetYear})`;
    }
    case 'aniversario-palmas':
      return '17 mai – 22 mai (20 mai)';
    case 'tocantins':
      return '01 out – 07 out (Data Magna: 05 out)';
    case 'proclamacao-republica':
      return '12 nov – 16 nov (15 nov)';
    default:
      return 'Demais datas do ano';
  }
}

export function resolveAutoTheme(date: Date = new Date()): ThemeId {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const key = toDayKey(date);

  // Natal: 1º a 26 de dezembro
  if (month === 12 && day >= 1 && day <= 26) {
    return 'natal';
  }

  // Confraternização Universal (Ano Novo): 27 de dezembro a 6 de janeiro
  if ((month === 12 && day >= 27) || (month === 1 && day <= 6)) {
    return 'ano-novo';
  }

  // Carnaval (data móvel)
  const carnaval = getCarnavalWindow(year);
  if (key >= toDayKey(carnaval.start) && key <= toDayKey(carnaval.end)) {
    return 'carnaval';
  }

  // Semana Santa / Paixão de Cristo (data móvel)
  const semanaSanta = getSemanaSantaWindow(year);
  if (key >= toDayKey(semanaSanta.start) && key <= toDayKey(semanaSanta.end)) {
    return 'semana-santa';
  }

  // Aniversário de Palmas: 17 a 22 de maio (20 de maio)
  if (month === 5 && day >= 17 && day <= 22) {
    return 'aniversario-palmas';
  }

  // Criação do Estado do Tocantins / Data Magna: 1º a 7 de outubro (5 de outubro)
  if (month === 10 && day >= 1 && day <= 7) {
    return 'tocantins';
  }

  // Proclamação da República: 12 a 16 de novembro (15 de novembro)
  if (month === 11 && day >= 12 && day <= 16) {
    return 'proclamacao-republica';
  }

  return 'default';
}

export const THEME_DEFINITIONS: ThemeDefinition[] = [
  {
    id: 'default',
    name: 'Padrão Coop63',
    shortName: 'Padrão',
    description: 'Identidade oficial verde-lima e azul-noite da cooperativa.',
    greeting: '',
    swatches: ['#0A0D14', '#6EF000', '#141A24'],
    periodLabel: 'Demais datas do ano',
    accentHex: '#6EF000',
    navyHex: '#0A0D14',
  },
  {
    id: 'natal',
    name: 'Natal',
    shortName: 'Natal',
    description: 'Luzes natalinas piscantes, neve e brilhos dourados em movimento.',
    greeting: 'Feliz Natal! Que sua jornada seja repleta de paz, saúde e boas viagens.',
    swatches: ['#081C15', '#F5C542', '#C81E1E'],
    periodLabel: '01 dez – 26 dez',
    accentHex: '#F5C542',
    navyHex: '#081C15',
  },
  {
    id: 'ano-novo',
    name: 'Confraternização Universal',
    shortName: 'Ano Novo',
    description: 'Fogos de artifício animados e brilhos dourados champanhe.',
    greeting: 'Feliz Ano Novo! Desejamos um ano próspero, seguro e de muitas conquistas.',
    swatches: ['#0D0F18', '#F2D06B', '#CBD5E1'],
    periodLabel: '27 dez – 06 jan',
    accentHex: '#F2D06B',
    navyHex: '#0D0F18',
  },
  {
    id: 'carnaval',
    name: 'Carnaval',
    shortName: 'Carnaval',
    description: 'Confetes e serpentinas coloridas dançando em clima de festa.',
    greeting: 'Bom Carnaval! Curta a folia com segurança — conte com a Coop63 para ir e voltar.',
    swatches: ['#1C0B3B', '#FFD12E', '#EC4899'],
    periodLabel: '05 fev – 10 fev (2027)',
    accentHex: '#FFD12E',
    navyHex: '#1C0B3B',
  },
  {
    id: 'semana-santa',
    name: 'Semana Santa / Paixão de Cristo',
    shortName: 'Semana Santa',
    description: 'Luz dourada serena e partículas suaves em clima de reflexão.',
    greeting: 'Desejamos uma Semana Santa de paz, reflexão e união junto à família.',
    swatches: ['#1D1528', '#E5C878', '#8B5CF6'],
    periodLabel: '21 mar – 28 mar (2027)',
    accentHex: '#E5C878',
    navyHex: '#1D1528',
  },
  {
    id: 'aniversario-palmas',
    name: 'Aniversário de Palmas',
    shortName: 'Palmas',
    description: 'Bandeira de Palmas flamejante ao vento e raios solares da capital.',
    greeting: 'Parabéns, Palmas! 20 de Maio — orgulho de mover a capital do Tocantins.',
    swatches: ['#0A2E6E', '#FFC700', '#0EA5E9'],
    periodLabel: '17 mai – 22 mai',
    accentHex: '#FFC700',
    navyHex: '#0A2E6E',
  },
  {
    id: 'tocantins',
    name: 'Criação do Estado do Tocantins',
    shortName: 'Data Magna TO',
    description: 'Bandeira do Tocantins flamejante e brilho do sol de 24 pontas.',
    greeting: 'Viva o Tocantins! Orgulho de conectar Palmas e todo o nosso estado.',
    swatches: ['#0A2558', '#FFC700', '#38BDF8'],
    periodLabel: '01 out – 07 out',
    accentHex: '#FFC700',
    navyHex: '#0A2558',
  },
  {
    id: 'proclamacao-republica',
    name: 'Proclamação da República',
    shortName: 'República',
    description: 'Bandeira do Brasil flamejante e faíscas cívicas em verde e ouro.',
    greeting: '15 de Novembro — Dia da Proclamação da República.',
    swatches: ['#0B1F4D', '#FEDF00', '#009C3B'],
    periodLabel: '12 nov – 16 nov',
    accentHex: '#FEDF00',
    navyHex: '#0B1F4D',
  },
];

export const THEME_MAP: Record<ThemeId, ThemeDefinition> = THEME_DEFINITIONS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ThemeId, ThemeDefinition>
);

export function isValidThemePreference(value: string | null): value is ThemePreference {
  if (!value) return false;
  return value === 'auto' || value in THEME_MAP;
}

export function getStoredThemePreference(): ThemePreference {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isValidThemePreference(saved)) {
      return saved;
    }
  } catch {
    // Ignora caso localStorage esteja bloqueado
  }
  return 'auto';
}

export function saveThemePreference(preference: ThemePreference): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // Ignora erro de escrita no localStorage
  }
}
