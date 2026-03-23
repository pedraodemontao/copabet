import { createClient } from "@/lib/supabase/server";
import { PredictionsPage } from "./predictions-client";

export default async function PredictionsPageWrapper() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  // Fetch AI Predictions/Analysis from Supabase
  const { data: predictions } = await supabase
    .from("ai_analysis")
    .select(`
      *,
      match:matches(*)
    `)
    .eq("analysis_type", "PREDICTION")
    .order("created_at", { ascending: false });

  // Get user profile for plan check
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return <PredictionsPage user={profile || { plan: 'FREE' }} predictions={predictions || []} />;
}
