const BASE_URL = "https://api.sportmonks.com/v3/football";
const API_TOKEN = process.env.SPORTMONKS_API_TOKEN || "";

// -------------------------------------------------------
// League IDs (SportMonks)
// -------------------------------------------------------
export const LEAGUE_IDS = {
  COPA_DO_BRASIL: 654,
  LIBERTADORES: 1122,
  BRASILIENSE: 1293,
} as const;

export const ACTIVE_LEAGUES = [
  LEAGUE_IDS.COPA_DO_BRASIL,
  LEAGUE_IDS.LIBERTADORES,
  LEAGUE_IDS.BRASILIENSE,
];

// Current seasons (2026)
export const CURRENT_SEASONS: Record<number, number> = {
  654: 27151,   // Copa do Brasil 2026
  1122: 26784,  // Libertadores 2026
  1293: 26691,  // Brasiliense 2026
};

// Brazil country_id in SportMonks
export const BRAZIL_COUNTRY_ID = 5;

// -------------------------------------------------------
// Stat Type IDs (fixture statistics)
// -------------------------------------------------------
export const STAT_TYPES = {
  BALL_POSSESSION: 45,
  SHOTS_TOTAL: 42,
  SHOTS_ON_TARGET: 86,
  SHOTS_OFF_TARGET: 41,
  CORNERS: 34,
  FOULS: 56,
  OFFSIDES: 51,
  YELLOW_CARDS: 84,
  RED_CARDS: 83,
  SAVES: 57,
  ATTACKS: 43,
  DANGEROUS_ATTACKS: 44,
  PASSES: 80,
  SUCCESSFUL_PASSES: 81,
  GOALS: 52,
  FREE_KICKS: 55,
} as const;

// Event Type IDs
export const EVENT_TYPES = {
  GOAL: 14,
  OWN_GOAL: 15,
  PENALTY: 16,
  MISSED_PENALTY: 17,
  SUBSTITUTION: 18,
  YELLOW_CARD: 19,
  RED_CARD: 20,
  YELLOW_RED_CARD: 21,
  PEN_SHOOTOUT_MISS: 22,
  PEN_SHOOTOUT_GOAL: 23,
  VAR: 10,
} as const;

// -------------------------------------------------------
// State ID mapping (SportMonks fixture states)
// -------------------------------------------------------
export const STATE_MAP: Record<number, string> = {
  1: "NS",           // Not Started
  2: "INPLAY_1ST",   // 1st Half
  3: "HT",           // Half Time
  4: "BREAK",        // Break
  5: "FT",           // Full Time
  6: "INPLAY_ET",    // Extra Time
  7: "AET",          // After Extra Time
  8: "FT_PEN",       // After Penalties
  9: "INPLAY_PEN",   // Penalties in progress
  10: "POSTPONED",   // Postponed
  11: "SUSP",        // Suspended
  12: "INT",         // Interrupted
  13: "ABAN",        // Abandoned
  14: "CANC",        // Cancelled
  15: "AWD",         // Awarded
  16: "WO",          // Walkover
  17: "TBA",         // To Be Announced
  18: "DEL",         // Deleted
  19: "AU",          // Awaiting Updates
  22: "AP",          // After Penalties (another variant)
};

// -------------------------------------------------------
// Types
// -------------------------------------------------------

export interface SmFixture {
  id: number;
  sport_id: number;
  league_id: number;
  season_id: number;
  stage_id: number;
  group_id: number | null;
  aggregate_id: number | null;
  round_id: number | null;
  state_id: number;
  venue_id: number | null;
  name: string | null;
  starting_at: string | null;
  result_info: string | null;
  leg: string;
  details: string | null;
  length: number | null;
  placeholder: boolean;
  has_odds: boolean;
  starting_at_timestamp: number;
  // Included relations
  participants?: SmParticipant[];
  scores?: SmScore[];
  statistics?: SmStatistic[];
  events?: SmEvent[];
  venue?: SmVenue;
  league?: SmLeague;
  round?: SmRound;
  odds?: SmOdd[];
  state?: SmState;
  periods?: SmPeriod[];
}

export interface SmParticipant {
  id: number;
  sport_id: number;
  country_id: number;
  venue_id: number | null;
  gender: string;
  name: string;
  short_code: string | null;
  image_path: string;
  founded: number | null;
  type: string;
  placeholder: boolean;
  last_played_at: string | null;
  meta: {
    location: "home" | "away";
    winner: boolean | null;
    position: number | null;
  };
}

export interface SmScore {
  id: number;
  fixture_id: number;
  type_id: number;
  participant_id: number;
  score: {
    goals: number;
    participant: "home" | "away";
  };
  description: string; // "1ST_HALF" | "2ND_HALF" | "CURRENT" | "PENALTIES" etc
}

export interface SmStatistic {
  id: number;
  fixture_id: number;
  type_id: number;
  participant_id: number;
  data: {
    value: number | string | null;
  };
  location: string;
}

export interface SmEvent {
  id: number;
  fixture_id: number;
  participant_id: number;
  type_id: number;
  type?: SmType;
  section: string;
  player_id: number | null;
  player_name: string | null;
  related_player_id: number | null;
  related_player_name: string | null;
  result: string | null;
  info: string | null;
  addition: string | null;
  minute: number;
  extra_minute: number | null;
  injured: boolean | null;
  on_bench: boolean | null;
  coach_id: number | null;
  sub_type_id: number | null;
}

export interface SmVenue {
  id: number;
  country_id: number;
  city_id: number | null;
  name: string;
  address: string | null;
  capacity: number | null;
  image_path: string | null;
}

export interface SmLeague {
  id: number;
  sport_id: number;
  country_id: number;
  name: string;
  active: number;
  short_code: string | null;
  image_path: string;
  type: string;
  sub_type: string;
  last_played_at: string;
  category: number;
}

export interface SmRound {
  id: number;
  sport_id: number;
  league_id: number;
  season_id: number;
  stage_id: number;
  name: string;
  finished: boolean;
  is_current: boolean;
  starting_at: string;
  ending_at: string;
}

export interface SmState {
  id: number;
  state: string;
  name: string;
  short_name: string;
  developer_name: string;
}

export interface SmPeriod {
  id: number;
  fixture_id: number;
  type_id: number;
  started: number | null;
  ended: number | null;
  counts_from: number;
  ticking: boolean;
  sort_order: number;
  description: string;
  time_added: number | null;
  period_length: number | null;
  minutes: number | null;
  has_timer: boolean;
}

export interface SmType {
  id: number;
  name: string;
  code: string;
  developer_name: string;
  model_type: string;
  stat_group: string | null;
}

export interface SmOdd {
  id: number;
  fixture_id: number;
  market_id: number;
  bookmaker_id: number;
  label: string;
  value: string;
  name: string | null;
  sort_order: number | null;
  market_description: string | null;
  probability: string | null;
  dp3: string | null;
  fractional: string | null;
  american: string | null;
  winning: boolean | null;
  stopped: boolean | null;
  total: string | null;
  handicap: string | null;
  participants: string | null;
  created_at: string | null;
  original_label: string | null;
  latest_bookmaker_update: string | null;
}

export interface SmSeason {
  id: number;
  sport_id: number;
  league_id: number;
  tie_breaker_rule_id: number;
  name: string;
  finished: boolean;
  pending: boolean;
  is_current: boolean;
  starting_at: string;
  ending_at: string;
}

interface SmPaginatedResponse<T> {
  data: T[];
  pagination?: {
    count: number;
    per_page: number;
    current_page: number;
    next_page: string | null;
    has_more: boolean;
  };
  subscription?: unknown[];
  rate_limit?: { seconds_before_reset: number; remaining: number; requested_entity: string };
}

interface SmSingleResponse<T> {
  data: T;
}

// -------------------------------------------------------
// API Client
// -------------------------------------------------------

async function smFetch<T>(
  endpoint: string,
  params: Record<string, string | number> = {},
  single = false
): Promise<T> {
  const url = new URL(endpoint, BASE_URL + "/");
  url.searchParams.set("api_token", API_TOKEN);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value));
  }

  const res = await fetch(url.toString(), {
    next: { revalidate: 0 },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`SportMonks error ${res.status}: ${body}`);
  }

  const json = await res.json();

  if (json.error) {
    throw new Error(`SportMonks API error: ${JSON.stringify(json.error)}`);
  }

  return json as T;
}

async function smFetchPaginated<T>(
  endpoint: string,
  params: Record<string, string | number> = {}
): Promise<T[]> {
  const allData: T[] = [];
  let page = 1;
  let hasMore = true;

  while (hasMore) {
    const result = await smFetch<SmPaginatedResponse<T>>(endpoint, {
      ...params,
      page,
      per_page: 50,
    });
    allData.push(...result.data);
    hasMore = result.pagination?.has_more ?? false;
    page++;
  }

  return allData;
}

// -------------------------------------------------------
// Public Methods
// -------------------------------------------------------

/** Get leagues for a country */
export async function getLeaguesByCountry(countryId: number) {
  return smFetch<SmPaginatedResponse<SmLeague>>(
    `${BASE_URL}/leagues/countries/${countryId}`,
    { include: "currentSeason" }
  );
}

/** Get all fixtures for a specific date */
export async function getFixturesByDate(date: string) {
  return smFetchPaginated<SmFixture>(
    `${BASE_URL}/fixtures/date/${date}`,
    { include: "participants;scores;league;round;venue;state" }
  );
}

/** Get fixtures by date filtered by leagues */
export async function getFixturesByDateAndLeagues(date: string, leagueIds: number[]) {
  return smFetchPaginated<SmFixture>(
    `${BASE_URL}/fixtures/date/${date}`,
    {
      include: "participants;scores;league;round;venue;state",
      filters: `fixtureLeagues:${leagueIds.join(",")}`,
    }
  );
}

/** Get all fixtures for a season (via schedules) */
export async function getScheduleBySeason(seasonId: number) {
  // Schedules endpoint returns stages > rounds > fixtures
  // No pagination, no nested includes
  const result = await smFetch<SmPaginatedResponse<{
    id: number;
    rounds: Array<{
      id: number;
      name: string;
      finished: boolean;
      fixtures: SmFixture[];
    }>;
  }>>(`${BASE_URL}/schedules/seasons/${seasonId}`, {});

  // Flatten all fixtures from all stages/rounds
  const fixtures: SmFixture[] = [];
  for (const stage of result.data) {
    for (const round of stage.rounds || []) {
      for (const fixture of round.fixtures || []) {
        fixtures.push(fixture);
      }
    }
  }
  return fixtures;
}

/** Get fixtures by season with includes (paginated) */
export async function getFixturesBySeason(seasonId: number) {
  return smFetchPaginated<SmFixture>(
    `${BASE_URL}/fixtures`,
    {
      include: "participants;scores;round;venue;state",
      filters: `fixtureSeasons:${seasonId}`,
    }
  );
}

/** Get fixtures by league and season (using filters) */
export async function getFixturesByLeague(leagueId: number, seasonId: number) {
  return smFetchPaginated<SmFixture>(
    `${BASE_URL}/fixtures`,
    {
      include: "participants;scores;round;venue;state",
      filters: `fixtureLeagues:${leagueId};fixtureSeasons:${seasonId}`,
    }
  );
}

/** Get inplay livescores */
export async function getLiveFixtures() {
  const result = await smFetch<SmPaginatedResponse<SmFixture>>(
    `${BASE_URL}/livescores/inplay`,
    { include: "participants;scores;league;state;periods" }
  );
  return result.data;
}

/** Get fixture by ID with full details */
export async function getFixtureById(fixtureId: number) {
  const result = await smFetch<SmSingleResponse<SmFixture>>(
    `${BASE_URL}/fixtures/${fixtureId}`,
    { include: "participants;scores;statistics;events;venue;league;round;state;periods" }
  );
  return result.data;
}

/** Get fixture with stats only */
export async function getFixtureStats(fixtureId: number) {
  const result = await smFetch<SmSingleResponse<SmFixture>>(
    `${BASE_URL}/fixtures/${fixtureId}`,
    { include: "statistics;participants" }
  );
  return result.data;
}

/** Get fixture events */
export async function getFixtureEvents(fixtureId: number) {
  const result = await smFetch<SmSingleResponse<SmFixture>>(
    `${BASE_URL}/fixtures/${fixtureId}`,
    { include: "events;participants" }
  );
  return result.data;
}

/** Get pre-match odds for fixture */
export async function getFixtureOdds(fixtureId: number) {
  const result = await smFetch<SmSingleResponse<SmFixture>>(
    `${BASE_URL}/fixtures/${fixtureId}`,
    { include: "odds" }
  );
  return result.data;
}

/** Get H2H fixtures between two teams */
export async function getH2H(teamId1: number, teamId2: number) {
  return smFetchPaginated<SmFixture>(
    `${BASE_URL}/fixtures/head-to-head/${teamId1}/${teamId2}`,
    { include: "participants;scores" }
  );
}

/** Get all seasons for a league */
export async function getSeasonsByLeague(leagueId: number) {
  return smFetchPaginated<SmSeason>(
    `${BASE_URL}/seasons`,
    { filters: `seasonLeagues:${leagueId}` }
  );
}

/** Discover types (for stat type IDs) */
export async function getTypes() {
  return smFetchPaginated<SmType>(
    `https://api.sportmonks.com/v3/core/types`,
    {}
  );
}

// -------------------------------------------------------
// Helpers
// -------------------------------------------------------

export function mapStateToStatus(
  stateId: number
): "SCHEDULED" | "LIVE" | "HALFTIME" | "FINISHED" | "POSTPONED" | "CANCELLED" {
  switch (stateId) {
    case 2:  // 1st half
    case 4:  // break
    case 6:  // extra time
    case 9:  // penalties
      return "LIVE";
    case 3:  // half time
      return "HALFTIME";
    case 5:  // full time
    case 7:  // after extra time
    case 8:  // after penalties
    case 15: // awarded
    case 16: // walkover
    case 22: // after penalties variant
      return "FINISHED";
    case 10: // postponed
      return "POSTPONED";
    case 11: // suspended
    case 12: // interrupted
    case 13: // abandoned
    case 14: // cancelled
    case 18: // deleted
      return "CANCELLED";
    case 1:  // not started
    case 17: // TBA
    case 19: // awaiting updates
    default:
      return "SCHEDULED";
  }
}

/** Extract current score from scores array */
export function extractCurrentScore(
  scores: SmScore[] | undefined
): { home: number | null; away: number | null } {
  if (!scores || scores.length === 0) return { home: null, away: null };

  const currentHome = scores.find(
    (s) => s.description === "CURRENT" && s.score.participant === "home"
  );
  const currentAway = scores.find(
    (s) => s.description === "CURRENT" && s.score.participant === "away"
  );

  return {
    home: currentHome?.score.goals ?? null,
    away: currentAway?.score.goals ?? null,
  };
}

/** Extract home and away participants */
export function extractTeams(participants: SmParticipant[] | undefined) {
  const home = participants?.find((p) => p.meta.location === "home");
  const away = participants?.find((p) => p.meta.location === "away");
  return { home, away };
}

/** Parse round name to number */
export function parseRound(roundName: string | undefined): number {
  if (!roundName) return 0;
  const match = roundName.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

/** Get current minute from periods */
export function getCurrentMinute(periods: SmPeriod[] | undefined, stateId: number): number | null {
  if (!periods || periods.length === 0) return null;
  const active = periods.find((p) => p.ticking);
  if (active && active.minutes !== null) return active.minutes;
  // If no active period, check state
  if (stateId === 3) return 45; // HT
  return null;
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
  const normalize = (s: string) =>
    s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const a = normalize(teamA);
  const b = normalize(teamB);
  return CLASSICOS.some(([t1, t2]) => {
    const n1 = normalize(t1);
    const n2 = normalize(t2);
    return (a.includes(n1) && b.includes(n2)) || (a.includes(n2) && b.includes(n1));
  });
}

export function teamCode(name: string): string {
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
    "américa mineiro": "AME",
    "america mineiro": "AME",
  };
  const key = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  for (const [teamKey, code] of Object.entries(CODES)) {
    if (key.includes(teamKey)) return code;
  }
  return name.substring(0, 3).toUpperCase();
}
