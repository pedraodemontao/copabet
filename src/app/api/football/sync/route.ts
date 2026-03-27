import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import {
  getFixturesByLeague,
  ACTIVE_LEAGUES,
  CURRENT_SEASONS,
  mapStateToStatus,
  extractCurrentScore,
  extractTeams,
  parseRound,
  isClassico,
  teamCode,
  type SmFixture,
} from "@/lib/sportmonks";
import { resolveBetsForMatch } from "@/lib/resolve-bets";

// Sync all fixtures for active leagues
// Uses paginated requests per league
export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.SPORTMONKS_API_TOKEN}`) {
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

      const seasonId = CURRENT_SEASONS[leagueId];
      if (!seasonId) {
        errors.push(`No season configured for league ${leagueId}`);
        results.push({ league: leagueId, synced: 0, errors });
        continue;
      }

      const fixtures = await getFixturesByLeague(leagueId, seasonId);

      for (const fixture of fixtures) {
        try {
          await upsertMatch(fixture, league.id);
          synced++;
        } catch (e) {
          errors.push(
            `Fixture ${fixture.id}: ${e instanceof Error ? e.message : "unknown"}`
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

async function upsertMatch(fixture: SmFixture, leagueId: string) {
  const { home, away } = extractTeams(fixture.participants);
  const score = extractCurrentScore(fixture.scores);
  const status = mapStateToStatus(fixture.state_id);

  if (!home || !away) {
    throw new Error("Missing home or away participant");
  }

  const roundName = fixture.round?.name;

  const data = {
    api_football_id: fixture.id,
    league_id: leagueId,
    round: parseRound(roundName),
    season: fixture.season_id,
    team_a: home.name,
    team_a_code: home.short_code || teamCode(home.name),
    team_a_logo: home.image_path,
    team_b: away.name,
    team_b_code: away.short_code || teamCode(away.name),
    team_b_logo: away.image_path,
    date: fixture.starting_at
      ? new Date(fixture.starting_at + "Z").toISOString()
      : new Date().toISOString(),
    venue: fixture.venue?.name || null,
    status,
    minute: null as number | null,
    score_a: score.home,
    score_b: score.away,
    is_classico: isClassico(home.name, away.name),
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
