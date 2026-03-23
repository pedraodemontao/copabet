"use server";

import { createClient } from "@/lib/supabase/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

interface OnboardingData {
  name: string;
  favoriteTeam?: string;
  experienceLevel: string;
  riskProfile: string;
}

export async function completeOnboarding(data: OnboardingData) {
  const supabase = await createClient();
  const { data: { user: authUser } } = await supabase.auth.getUser();

  if (!authUser) {
    return { success: false, error: "Usuário não autenticado" };
  }

  try {
    // 1. Upsert user profile using admin to bypass RLS initially or ensure it works
    const { error: userError } = await supabaseAdmin
      .from("users")
      .upsert({
        supabase_id: authUser.id,
        email: authUser.email!,
        name: data.name,
        favorite_team: data.favoriteTeam,
        experience_level: data.experienceLevel,
        risk_profile: data.riskProfile,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'supabase_id' });

    if (userError) throw userError;

    // 2. Initial Ranking entry
    // Get the internal ID we just created/updated
    const { data: userData } = await supabaseAdmin
      .from("users")
      .select("id")
      .eq("supabase_id", authUser.id)
      .single();

    if (userData) {
      const { error: rankError } = await supabaseAdmin
        .from("rankings")
        .upsert({
          user_id: userData.id,
          weekly_profit: 0,
          total_profit: 0,
          weekly_greens: 0,
          weekly_reds: 0,
          total_greens: 0,
          total_reds: 0,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'user_id' });

      if (rankError) {
        console.error("Erro ao criar ranking:", rankError);
        // We don't block the whole onboarding for ranking creation failure
      }
    }

    revalidatePath("/dashboard");
    return { success: true };
  } catch (error: any) {
    console.error("Onboarding error:", error);
    return { success: false, error: error.message || "Erro desconhecido" };
  }
}
