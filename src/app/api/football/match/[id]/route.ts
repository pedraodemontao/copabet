import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getFixtureById } from "@/lib/sportmonks";

// Fetch detailed data for a specific match on-demand
// Uses 1 API request with includes (stats+events+odds+participants all in one)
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
      // SportMonks: single request with all includes
      const fixture = await getFixtureById(match.api_football_id);

      const updates: Record<string, unknown> = {};

      if (fixture.statistics && fixture.statistics.length > 0) {
        updates.stats_json = fixture.statistics;
      }

      if (fixture.odds && fixture.odds.length > 0) {
        updates.odds_json = fixture.odds;
      }

      if (fixture.events && fixture.events.length > 0) {
        updates.events_json = fixture.events;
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
      console.error("SportMonks fetch failed:", e);
    }
  }

  return Response.json({ match, source: "cache" });
}
