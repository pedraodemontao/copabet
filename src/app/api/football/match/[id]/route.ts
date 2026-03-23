import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import {
  getFixtureStats,
  getFixtureOdds,
  getFixtureEvents,
} from "@/lib/api-football";

// Fetch detailed data for a specific match on-demand
// Uses 1-3 API requests depending on what's needed
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const { data: match, error } = await supabaseAdmin
    .from("matches")
    .select("*, leagues(*)")
    .eq("id", id)
    .single();

  if (error || !match) {
    return Response.json({ error: "Match not found" }, { status: 404 });
  }

  const { searchParams } = request.nextUrl;
  const refresh = searchParams.get("refresh") === "true";

  const shouldFetch =
    refresh ||
    match.status === "LIVE" ||
    match.status === "HALFTIME" ||
    (match.status === "SCHEDULED" && !match.odds_json);

  if (shouldFetch && match.api_football_id) {
    try {
      const updates: Record<string, unknown> = {};

      if (match.status === "LIVE" || match.status === "HALFTIME" || match.status === "FINISHED") {
        const statsData = await getFixtureStats(match.api_football_id);
        if (statsData.results > 0) {
          updates.stats_json = statsData.response;
        }
      }

      if (!match.odds_json || refresh) {
        try {
          const oddsData = await getFixtureOdds(match.api_football_id);
          if (oddsData.results > 0) {
            updates.odds_json = oddsData.response;
          }
        } catch {
          // Odds may not be available
        }
      }

      if (match.status !== "SCHEDULED") {
        const eventsData = await getFixtureEvents(match.api_football_id);
        if (eventsData.results > 0) {
          updates.events_json = eventsData.response;
        }
      }

      if (Object.keys(updates).length > 0) {
        updates.updated_at = new Date().toISOString();
        const { data: updated } = await supabaseAdmin
          .from("matches")
          .update(updates)
          .eq("id", id)
          .select("*, leagues(*)")
          .single();

        return Response.json({ match: updated, source: "api" });
      }
    } catch (e) {
      console.error("API-Football fetch failed:", e);
    }
  }

  return Response.json({ match, source: "cache" });
}
