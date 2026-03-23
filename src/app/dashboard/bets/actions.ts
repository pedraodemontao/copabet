"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function registerBet(data: {
  matchId: string;
  market: string;
  pick: string;
  odds: number;
  stake: number;
}) {
  const supabase = await createClient();
  const { data: { user: authUser } } = await supabase.auth.getUser();

  if (!authUser) {
    return { error: "Não autorizado. Por favor, faça login." };
  }

  // Get user profile to get the internal DB ID (distinct from Auth ID)
  const { data: userProfile } = await supabase
    .from("users")
    .select("id")
    .eq("supabase_id", authUser.id)
    .single();

  if (!userProfile) {
    return { error: "Perfil de usuário não encontrado no sistema." };
  }

  const { error } = await supabase.from("bets").insert({
    user_id: userProfile.id,
    match_id: data.matchId,
    market: data.market,
    pick: data.pick,
    odds: data.odds,
    stake: data.stake,
    confidence: 100, // Manual bets are 100% user choice
    source: "MANUAL",
    status: "PENDING",
    created_at: new Date().toISOString()
  });

  if (error) {
    console.error("[Actions] Error registering bet:", error);
    return { error: "Falha ao registrar aposta no banco de dados." };
  }

  revalidatePath("/dashboard/bets");
  revalidatePath("/dashboard/ranking");
  
  return { success: true };
}

export async function getUpcomingMatches() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("matches")
    .select("id, team_a, team_b, date, team_a_logo, team_b_logo, status")
    .neq("status", "FINISHED")
    .order("date", { ascending: true })
    .limit(50);
    
  return data || [];
}
