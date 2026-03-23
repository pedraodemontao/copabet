const BASE_URL =
  process.env.API_FOOTBALL_BASE_URL || "https://v3.football.api-sports.io";
const API_KEY = process.env.API_FOOTBALL_KEY || "";

// League IDs from API-Football
export const LEAGUE_IDS = {
  SERIE_A: 71,
  SERIE_B: 72,
  COPA_DO_BRASIL: 73,
  LIBERTADORES: 13,
  COPA_DO_MUNDO: 1,
} as const;

export const ACTIVE_LEAGUES = [
  LEAGUE_IDS.SERIE_A,
  LEAGUE_IDS.SERIE_B,
  LEAGUE_IDS.COPA_DO_BRASIL,
  LEAGUE_IDS.LIBERTADORES,
];

const CURRENT_SEASON = 2025;

// --- Types matching API-Football v3 response ---

interface ApiResponse<T> {
  get: string;
  parameters: Record<string, string>;
  errors: Record<string, string> | string[];
  results: number;
  paging: { current: number; total: number };
  response: T[];
}

export interface ApiFixture {
  fixture: {
    id: number;
    referee: string | null;
    timezone: string;
    date: string;
    timestamp: number;
    periods: { first: number | null; second: number | null };
    venue: { id: number | null; name: string | null; city: string | null };
    status: {
      long: string;
      short: string; // NS, 1H, HT, 2H, ET, P, FT, AET, PEN, BT, SUSP, INT, PST, CANC, ABD, AWD, WO, LIVE
      elapsed: number | null;
    };
  };
  league: {
    id: number;
    name: string;
    country: string;
    logo: string;
    flag: string | null;
    season: number;
    round: string;
  };
  teams: {
    home: { id: number; name: string; logo: string; winner: boolean | null };
    away: { id: number; name: string; logo: string; winner: boolean | null };
  };
  goals: { home: number | null; away: number | null };
  score: {
    halftime: { home: number | null; away: number | null };
    fulltime: { home: number | null; away: number | null };
    extratime: { home: number | null; away: number | null };
    penalty: { home: number | null; away: number | null };
  };
}

export interface ApiFixtureStats {
  team: { id: number; name: string; logo: string };
  statistics: Array<{ type: string; value: number | string | null }>;
}

export interface ApiOdds {
  league: { id: number; name: string };
  fixture: { id: number };
  update: string;
  bookmakers: Array<{
    id: number;
    name: string;
    bets: Array<{
      id: number;
      name: string;
      values: Array<{ value: string; odd: string }>;
    }>;
  }>;
}

export interface ApiEvent {
  time: { elapsed: number; extra: number | null };
  team: { id: number; name: string; logo: string };
  player: { id: number; name: string };
  assist: { id: number | null; name: string | null };
  type: string;
  detail: string;
  comments: string | null;
}

export interface ApiH2H {
  fixture: ApiFixture["fixture"];
  league: ApiFixture["league"];
  teams: ApiFixture["teams"];
  goals: ApiFixture["goals"];
}

// --- API client ---

async function apiFetch<T>(
  endpoint: string,
  params: Record<string, string | number>
): Promise<ApiResponse<T>> {
  const url = new URL(endpoint, BASE_URL);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value));
  }

  const res = await fetch(url.toString(), {
    headers: {
      "x-apisports-key": API_KEY,
    },
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    throw new Error(`API-Football error: ${res.status} ${res.statusText}`);
  }

  const data: ApiResponse<T> = await res.json();

  const errors = data.errors;
  if (errors && (Array.isArray(errors) ? errors.length > 0 : Object.keys(errors).length > 0)) {
    throw new Error(`API-Football error: ${JSON.stringify(errors)}`);
  }

  return data;
}

// --- Public methods ---

export async function getFixturesByLeague(leagueId: number, season = CURRENT_SEASON) {
  return apiFetch<ApiFixture>("/fixtures", {
    league: leagueId,
    season,
    timezone: "America/Sao_Paulo",
  });
}

export async function getFixturesByDate(date: string) {
  // date format: YYYY-MM-DD
  return apiFetch<ApiFixture>("/fixtures", {
    date,
    timezone: "America/Sao_Paulo",
  });
}

export async function getLiveFixtures() {
  return apiFetch<ApiFixture>("/fixtures", {
    live: "all",
    timezone: "America/Sao_Paulo",
  });
}

export async function getFixtureStats(fixtureId: number) {
  return apiFetch<ApiFixtureStats>("/fixtures/statistics", {
    fixture: fixtureId,
  });
}

export async function getFixtureOdds(fixtureId: number) {
  return apiFetch<ApiOdds>("/odds", {
    fixture: fixtureId,
  });
}

export async function getFixtureEvents(fixtureId: number) {
  return apiFetch<ApiEvent>("/fixtures/events", {
    fixture: fixtureId,
  });
}

export async function getH2H(teamId1: number, teamId2: number, last = 10) {
  return apiFetch<ApiH2H>("/fixtures/headtohead", {
    h2h: `${teamId1}-${teamId2}`,
    last,
  });
}

// --- Helpers ---

export function mapApiStatus(
  short: string
): "SCHEDULED" | "LIVE" | "HALFTIME" | "FINISHED" | "POSTPONED" | "CANCELLED" {
  switch (short) {
    case "1H":
    case "2H":
    case "ET":
    case "P":
    case "LIVE":
      return "LIVE";
    case "HT":
      return "HALFTIME";
    case "FT":
    case "AET":
    case "PEN":
    case "AWD":
    case "WO":
      return "FINISHED";
    case "PST":
      return "POSTPONED";
    case "CANC":
    case "ABD":
      return "CANCELLED";
    case "NS":
    case "TBD":
    default:
      return "SCHEDULED";
  }
}

export function parseRound(round: string): number {
  // "Regular Season - 1" -> 1, "Group Stage - 3" -> 3
  const match = round.match(/(\d+)$/);
  return match ? parseInt(match[1], 10) : 0;
}

// Brazilian classic derbies
const CLASSICOS: [string, string][] = [
  ["Flamengo", "Vasco"],
  ["Flamengo", "Fluminense"],
  ["Flamengo", "Botafogo"],
  ["Vasco", "Botafogo"],
  ["Vasco", "Fluminense"],
  ["Botafogo", "Fluminense"],
  ["Corinthians", "Palmeiras"],
  ["Corinthians", "São Paulo"],
  ["Corinthians", "Santos"],
  ["Palmeiras", "São Paulo"],
  ["Palmeiras", "Santos"],
  ["São Paulo", "Santos"],
  ["Grêmio", "Internacional"],
  ["Atlético Mineiro", "Cruzeiro"],
  ["Bahia", "Vitória"],
  ["Sport", "Náutico"],
  ["Sport", "Santa Cruz"],
  ["Ceará", "Fortaleza"],
  ["Goiás", "Atlético Goianiense"],
  ["Remo", "Paysandu"],
];

export function isClassico(teamA: string, teamB: string): boolean {
  const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const a = normalize(teamA);
  const b = normalize(teamB);
  return CLASSICOS.some(([t1, t2]) => {
    const n1 = normalize(t1);
    const n2 = normalize(t2);
    return (a.includes(n1) && b.includes(n2)) || (a.includes(n2) && b.includes(n1));
  });
}

export function teamCode(name: string): string {
  // Common short codes for Brazilian teams
  const CODES: Record<string, string> = {
    flamengo: "FLA",
    vasco: "VAS",
    fluminense: "FLU",
    botafogo: "BOT",
    corinthians: "COR",
    palmeiras: "PAL",
    "são paulo": "SAO",
    "sao paulo": "SAO",
    santos: "SAN",
    grêmio: "GRE",
    gremio: "GRE",
    internacional: "INT",
    "atlético mineiro": "CAM",
    "atletico mineiro": "CAM",
    cruzeiro: "CRU",
    bahia: "BAH",
    fortaleza: "FOR",
    ceará: "CEA",
    ceara: "CEA",
    athletico: "CAP",
    cuiabá: "CUI",
    cuiaba: "CUI",
    goiás: "GOI",
    goias: "GOI",
    "atlético goianiense": "ACG",
    "atletico goianiense": "ACG",
    bragantino: "RBB",
    juventude: "JUV",
    coritiba: "CFC",
    vitória: "VIT",
    vitoria: "VIT",
    sport: "SPT",
    mirassol: "MIR",
    "nova iguaçu": "NIG",
    "nova iguacu": "NIG",
    criciúma: "CRI",
    criciuma: "CRI",
    chapecoense: "CHA",
    guarani: "GUA",
    operário: "OPE",
    operario: "OPE",
    ponte: "PON",
    avaí: "AVA",
    avai: "AVA",
    paysandu: "PAY",
    remo: "REM",
    "América Mineiro": "AME",
    "america mineiro": "AME",
  };
  const key = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  for (const [teamKey, code] of Object.entries(CODES)) {
    if (key.includes(teamKey)) return code;
  }
  return name.substring(0, 3).toUpperCase();
}
