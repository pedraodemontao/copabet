import { supabaseAdmin } from "./supabase/admin";

/**
 * Resolves all pending bets for a match once it is finished.
 * Calculates profit based on market rules and updates user rankings.
 */
export async function resolveBetsForMatch(matchId: string, scoreA: number, scoreB: number) {
  // 1. Fetch pending bets associated with this match
  const { data: bets, error: fetchError } = await supabaseAdmin
    .from("bets")
    .select("*")
    .eq("match_id", matchId)
    .eq("status", "PENDING");

  if (fetchError) {
    console.error(`[ResolveBets] Error fetching bets for match ${matchId}:`, fetchError);
    return;
  }
  
  if (!bets || bets.length === 0) return;

  console.log(`[ResolveBets] Found ${bets.length} pending bets for match ${matchId}. Score: ${scoreA}-${scoreB}`);

  for (const bet of bets) {
    try {
      let result: "GREEN" | "RED" | "VOID" | "PENDING" = "PENDING";
      const market = bet.market.toUpperCase();
      const pick = bet.pick.toUpperCase();

      // --- Market Evaluation Logic ---

      // 1. Match Winner (1X2)
      if (market.includes("VENCEDOR") || market.includes("RESULTADO") || market === "1X2") {
        if (pick.includes("CASA") || pick.includes("HOME") || pick === "1" || pick === "VITORIA CASA") {
          result = scoreA > scoreB ? "GREEN" : "RED";
        } else if (pick.includes("FORA") || pick.includes("AWAY") || pick === "2" || pick === "VITORIA FORA") {
          result = scoreB > scoreA ? "GREEN" : "RED";
        } else if (pick.includes("EMPATE") || pick.includes("DRAW") || pick === "X") {
          result = scoreA === scoreB ? "GREEN" : "RED";
        }
      }
      
      // 2. Over/Under Goals (e.g., "Over 2.5", "Mais de 1.5")
      else if (market.includes("GOLS") || market.includes("TOTAL") || market.includes("OVER") || market.includes("UNDER")) {
        const thresholdMatch = pick.match(/(\d+(\.\d+)?)/);
        if (thresholdMatch) {
          const threshold = parseFloat(thresholdMatch[1]);
          const totalGoals = scoreA + scoreB;
          if (pick.includes("OVER") || pick.includes("ACIMA") || pick.includes("MAIS")) {
            result = totalGoals > threshold ? "GREEN" : "RED";
          } else if (pick.includes("UNDER") || pick.includes("ABAIXO") || pick.includes("MENOS")) {
            result = totalGoals < threshold ? "GREEN" : "RED";
          }
        }
      }
      
      // 3. Both Teams to Score (BTTS)
      else if (market.includes("AMBAS") || market.includes("BTTS")) {
        if (pick.includes("SIM") || pick.includes("YES")) {
          result = (scoreA > 0 && scoreB > 0) ? "GREEN" : "RED";
        } else if (pick.includes("NÃO") || pick.includes("NAO") || pick.includes("NO")) {
          result = (scoreA === 0 || scoreB === 0) ? "GREEN" : "RED";
        }
      }

      // --- Resolution & Updates ---

      if (result !== "PENDING") {
        const isGreen = result === "GREEN";
        const stake = Number(bet.stake);
        const odds = Number(bet.odds);
        
        // Profit calculation: 
        // If Green, profit = stake * (odds - 1)
        // If Red, profit = -stake
        const profit = isGreen ? stake * (odds - 1) : -stake;

        // Update the bet record
        const { error: updateBetError } = await supabaseAdmin
          .from("bets")
          .update({
            status: result,
            profit: profit,
            resolved_at: new Date().toISOString()
          })
          .eq("id", bet.id);

        if (updateBetError) throw updateBetError;

        // Update user ranking statistics
        await updateRanking(bet.user_id, profit, isGreen);
        
        console.log(`[ResolveBets] Bet ${bet.id} resolved as ${result}. Profit: ${profit}`);
      }
    } catch (err) {
      console.error(`[ResolveBets] Error processing bet ${bet.id}:`, err);
    }
  }

  // After all bets are resolved, trigger a global rank recalculation (optional but recommended)
  await recalculateRanks();
}

/**
 * Updates individual ranking stats for a user (profit, count of greens/reds).
 */
async function updateRanking(userId: string, profit: number, isGreen: boolean) {
  const { data: rank, error: fetchRankError } = await supabaseAdmin
    .from("rankings")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (fetchRankError && fetchRankError.code !== 'PGRST116') { // PGRST116 is "No rows found"
    throw fetchRankError;
  }

  if (rank) {
    const { error: updateError } = await supabaseAdmin
      .from("rankings")
      .update({
        weekly_profit: Number(rank.weekly_profit) + profit,
        total_profit: Number(rank.total_profit) + profit,
        weekly_greens: rank.weekly_greens + (isGreen ? 1 : 0),
        weekly_reds: rank.weekly_reds + (isGreen ? 0 : 1),
        total_greens: rank.total_greens + (isGreen ? 1 : 0),
        total_reds: rank.total_reds + (isGreen ? 0 : 1),
        updated_at: new Date().toISOString()
      })
      .eq("user_id", userId);
      
    if (updateError) throw updateError;
  } else {
    // Create new ranking entry for the user
    const { error: insertError } = await supabaseAdmin
      .from("rankings")
      .insert({
        user_id: userId,
        weekly_profit: profit,
        total_profit: profit,
        weekly_greens: isGreen ? 1 : 0,
        weekly_reds: isGreen ? 0 : 1,
        total_greens: isGreen ? 1 : 0,
        total_reds: isGreen ? 0 : 1,
        updated_at: new Date().toISOString()
      });
      
    if (insertError) throw insertError;
  }
}

/**
 * Updates the 'weekly_rank' and 'global_rank' columns for all users based on profit.
 * This can be computationally expensive if there are many users, but for a MVP it's simple.
 */
async function recalculateRanks() {
  // 1. Weekly Rank
  const { data: weeklyRankings } = await supabaseAdmin
    .from("rankings")
    .select("id, weekly_profit")
    .order("weekly_profit", { ascending: false });

  if (weeklyRankings) {
    for (let i = 0; i < weeklyRankings.length; i++) {
      await supabaseAdmin
        .from("rankings")
        .update({ weekly_rank: i + 1 })
        .eq("id", weeklyRankings[i].id);
    }
  }

  // 2. Global Rank
  const { data: globalRankings } = await supabaseAdmin
    .from("rankings")
    .select("id, total_profit")
    .order("total_profit", { ascending: false });

  if (globalRankings) {
    for (let i = 0; i < globalRankings.length; i++) {
        await supabaseAdmin
            .from("rankings")
            .update({ global_rank: i + 1 })
            .eq("id", globalRankings[i].id);
    }
  }
}
