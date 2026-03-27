import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

const API_TOKEN = process.env.SPORTMONKS_API_TOKEN || "";
const BASE_URL = "https://api.sportmonks.com/v3/football";

async function run() {
  const url = `${BASE_URL}/leagues/325?api_token=${API_TOKEN}&include=currentSeason`;
  const res = await fetch(url);
  const d = await res.json();
  console.log("Busca 325:", d.data ? { id: d.data.id, name: d.data.name, season: d.data.currentseason?.id } : d);
}

run();
