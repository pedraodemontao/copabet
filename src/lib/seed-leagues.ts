import { prisma } from "@/lib/prisma";

const LEAGUES_DATA = [
  {
    apiFootballId: 71,
    name: "Brasileirão Série A",
    slug: "serie-a",
    country: "Brazil",
    logo: "https://media.api-sports.io/football/leagues/71.png",
    season: 2025,
  },
  {
    apiFootballId: 72,
    name: "Brasileirão Série B",
    slug: "serie-b",
    country: "Brazil",
    logo: "https://media.api-sports.io/football/leagues/72.png",
    season: 2025,
  },
  {
    apiFootballId: 73,
    name: "Copa do Brasil",
    slug: "copa-do-brasil",
    country: "Brazil",
    logo: "https://media.api-sports.io/football/leagues/73.png",
    season: 2025,
  },
  {
    apiFootballId: 13,
    name: "Copa Libertadores",
    slug: "libertadores",
    country: "South America",
    logo: "https://media.api-sports.io/football/leagues/13.png",
    season: 2025,
  },
];

export async function seedLeagues() {
  const results = [];
  for (const league of LEAGUES_DATA) {
    const result = await prisma.league.upsert({
      where: { apiFootballId: league.apiFootballId },
      update: {
        name: league.name,
        logo: league.logo,
        season: league.season,
      },
      create: league,
    });
    results.push(result);
  }
  return results;
}
