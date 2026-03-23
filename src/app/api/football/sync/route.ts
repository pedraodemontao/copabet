import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import {
  getFixturesByLeague,
  ACTIVE_LEAGUES,
  mapApiStatus,
  parseRound,
  isClassico,
  teamCode,
  type ApiFixture,
} from "@/lib/api-football";
import { resolveBetsForMatch } from "@/lib/resolve-bets";

// Sync all fixtures for active leagues
// Uses 1 request per league = 4 requests total
// Should be called once or twice per day max (100 req/day limit)
export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.API_FOOTBALL_KEY}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = request.nextUrl;
  const leagueParam = searchParams.get("league");
  const leagueIds = leagueParam
    ? [parseInt(leagueParam, 10)]
    : ACTIVE_LEAGUES;

  const results: { league: number; synced: number; errors: string[] }[] = [];

  for (const leagueId of leagueIds) {
    const errors: string[] = [];
    let synced = 0;

    try {
      const { data: league } = await supabaseAdmin
        .from("leagues")
        .select("id, season")
        .eq("api_football_id", leagueId)
        .single();

      if (!league) {
        errors.push(`League ${leagueId} not found in DB. Run seed first.`);
        results.push({ league: leagueId, synced: 0, errors });
        continue;
      }

      const data = await getFixturesByLeague(leagueId, league.season);

      for (const fixture of data.response) {
        try {
          await upsertMatch(fixture, league.id);
          synced++;
        } catch (e) {
          errors.push(
            `Fixture ${fixture.fixture.id}: ${e instanceof Error ? e.message : "unknown"}`
          );
        }
      }
    } catch (e) {
      errors.push(e instanceof Error ? e.message : "unknown");
    }

    results.push({ league: leagueId, synced, errors });
  }

  return Response.json({
    ok: true,
    timestamp: new Date().toISOString(),
    results,
  });
}

async function upsertMatch(fixture: ApiFixture, leagueId: string) {
  const { fixture: f, teams, goals, league: lg } = fixture;

  const data = {
    api_football_id: f.id,
    league_id: leagueId,
    round: parseRound(lg.round),
    season: lg.season,
    team_a: teams.home.name,
    team_a_code: teamCode(teams.home.name),
    team_a_logo: teams.home.logo,
    team_b: teams.away.name,
    team_b_code: teamCode(teams.away.name),
    team_b_logo: teams.away.logo,
    date: new Date(f.date).toISOString(),
    venue: f.venue.name,
    status: mapApiStatus(f.status.short),
    minute: f.status.elapsed,
    score_a: goals.home,
    score_b: goals.away,
    is_classico: isClassico(teams.home.name, teams.away.name),
    updated_at: new Date().toISOString(),
  };

  const { data: match, error } = await supabaseAdmin
    .from("matches")
    .upsert(data, { onConflict: "api_football_id" })
    .select("id")
    .single();

  if (error) throw new Error(error.message);

  // Trigger bet resolution if match is finished
  if (data.status === "FINISHED" && data.score_a !== null && data.score_b !== null) {
    try {
      await resolveBetsForMatch(match.id, data.score_a, data.score_b);
    } catch (err) {
      console.error(`[Sync] Error resolving bets for match ${match.id}:`, err);
    }
  }
}
