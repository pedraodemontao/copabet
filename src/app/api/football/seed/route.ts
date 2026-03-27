import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

const LEAGUES_DATA = [
  {
    api_football_id: 654,
    name: "Copa do Brasil",
    slug: "copa-do-brasil",
    country: "Brazil",
    logo: "https://cdn.sportmonks.com/images/soccer/leagues/14/654.png",
    season: 2026,
  },
  {
    api_football_id: 1122,
    name: "Copa Libertadores",
    slug: "libertadores",
    country: "South America",
    logo: "https://cdn.sportmonks.com/images/soccer/leagues/2/1122.png",
    season: 2026,
  },
  {
    api_football_id: 1293,
    name: "Campeonato Brasiliense",
    slug: "brasiliense",
    country: "Brazil",
    logo: "https://cdn.sportmonks.com/images/soccer/leagues/13/1293.png",
    season: 2026,
  },
];

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.SPORTMONKS_API_TOKEN}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data, error } = await supabaseAdmin
    .from("leagues")
    .upsert(
      LEAGUES_DATA.map((l) => ({
        ...l,
        active: true,
        updated_at: new Date().toISOString(),
      })),
      { onConflict: "api_football_id" }
    )
    .select("id, name, slug, api_football_id");

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  return Response.json({ ok: true, leagues: data });
}
