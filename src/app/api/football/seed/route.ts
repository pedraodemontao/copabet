import { NextRequest } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

const LEAGUES_DATA = [
  { api_football_id: 71, name: "Brasileirão Série A", slug: "serie-a", country: "Brazil", logo: "https://media.api-sports.io/football/leagues/71.png", season: 2024 },
  { api_football_id: 72, name: "Brasileirão Série B", slug: "serie-b", country: "Brazil", logo: "https://media.api-sports.io/football/leagues/72.png", season: 2024 },
  { api_football_id: 73, name: "Copa do Brasil", slug: "copa-do-brasil", country: "Brazil", logo: "https://media.api-sports.io/football/leagues/73.png", season: 2024 },
  { api_football_id: 13, name: "Copa Libertadores", slug: "libertadores", country: "South America", logo: "https://media.api-sports.io/football/leagues/13.png", season: 2024 },
];

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.API_FOOTBALL_KEY}`) {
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
