import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config({ path: ".env" });

const API_TOKEN = process.env.SPORTMONKS_API_TOKEN || "";
const BASE_URL = "https://api.sportmonks.com/v3/football";

async function checkSeasons(leagueId: number) {
  const url = `${BASE_URL}/seasons?api_token=${API_TOKEN}&filters=seasonLeagues:${leagueId}`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.data) {
    const active = data.data.filter((s: any) => s.is_current || !s.finished);
    console.log(`Ligas ativas/atuais para ${leagueId}:`, active.map((s:any) => ({ id: s.id, name: s.name, is_current: s.is_current })));
  } else {
    console.log("Erro:", data);
  }
}

async function run() {
  console.log("Checando Copa do Brasil (654):");
  await checkSeasons(654);
  console.log("Checando Libertadores (1122):");
  await checkSeasons(1122);
}

run();
