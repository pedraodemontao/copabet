import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

const API_TOKEN = process.env.SPORTMONKS_API_TOKEN || "";
const BASE_URL = "https://api.sportmonks.com/v3/football";

async function run() {
  const url = `${BASE_URL}/leagues/countries/5?api_token=${API_TOKEN}&include=currentSeason`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.data) {
    console.log("Ligas BR encontradas:", data.data.map((l:any) => ({ id: l.id, name: l.name, season: l.currentseason?.id })));
  } else {
    console.log("Erro:", data);
  }
}

run();
