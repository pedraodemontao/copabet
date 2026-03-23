import { supabaseAdmin } from "@/lib/supabase/admin";
import { RankingContent } from "@/app/dashboard/ranking/ranking-content";

async function getRankings() {
  const { data } = await supabaseAdmin
    .from("rankings")
    .select("*, user:users(name, avatar_url)")
    .order("weekly_profit", { ascending: false })
    .limit(100);
    
  return data || [];
}

export default async function Page() {
  const rankings = await getRankings();

  return <RankingContent initialRankings={rankings as any[]} />;
}
