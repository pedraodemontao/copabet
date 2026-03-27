import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabaseAdmin = createClient(supabaseUrl, supabaseKey);

const LEAGUES_DATA = [
  {
    api_football_id: 1293,
    name: "Campeonato Brasiliense",
    slug: "brasiliense",
    country: "Brazil",
    logo: "https://cdn.sportmonks.com/images/soccer/leagues/13/1293.png",
    season: 2026,
    active: true,
    updated_at: new Date().toISOString()
  }
];

async function run() {
  console.log("Seeding Brasiliense...");
  const { data, error } = await supabaseAdmin
    .from("leagues")
    .upsert(LEAGUES_DATA, { onConflict: "api_football_id" })
    .select("id, name");

  if (error) {
    console.error("Erro no seeder:", error);
    return;
  }
  console.log("Inserida!", data);

  // Sync! We will call local sync endpoint via fetch. Wait, if app is not running locally, we can just do the fetch API.
  // Actually, we can fetch local if `npm run dev` is running, but let's just use the Next request.
}

run();
