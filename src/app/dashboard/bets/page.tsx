import { createClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { BetsContent } from "@/app/dashboard/bets/bets-content";

async function getBets() {
  const supabase = await createClient();
  const { data: { user: authUser } } = await supabase.auth.getUser();
  if (!authUser) return [];

  // Get user profile internal ID
  const { data: userProfile } = await supabase
    .from("users")
    .select("id")
    .eq("supabase_id", authUser.id)
    .single();

  if (!userProfile) return [];

  const { data } = await supabaseAdmin
    .from("bets")
    .select("*, match:matches(*)")
    .eq("user_id", userProfile.id)
    .order("created_at", { ascending: false });

  return data || [];
}

export default async function Page() {
  const bets = await getBets();

  return <BetsContent initialBets={bets as any[]} />;
}
