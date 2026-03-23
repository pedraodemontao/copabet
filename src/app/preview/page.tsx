import { supabaseAdmin } from "@/lib/supabase/admin";
import { MatchCard } from "@/components/matches/match-card";
import { LiveCarousel } from "@/components/matches/live-carousel";
import { SocialProofBar } from "@/components/matches/social-proof-bar";
import { Badge } from "@/components/ui/badge";

async function getMatches() {
  const { data } = await supabaseAdmin
    .from("matches")
    .select("*, leagues(name, logo)")
    .order("date", { ascending: true })
    .limit(20);

  return data || [];
}

async function getLiveMatches() {
  const { data } = await supabaseAdmin
    .from("matches")
    .select("*, leagues(name, logo)")
    .in("status", ["LIVE", "HALFTIME"])
    .order("date", { ascending: true });

  return data || [];
}

async function getStats() {
  const { count: total } = await supabaseAdmin
    .from("matches")
    .select("*", { count: "exact", head: true });

  const { count: classicos } = await supabaseAdmin
    .from("matches")
    .select("*", { count: "exact", head: true })
    .eq("is_classico", true);

  const { count: finished } = await supabaseAdmin
    .from("matches")
    .select("*", { count: "exact", head: true })
    .eq("status", "FINISHED");

  return {
    total: total || 0,
    classicos: classicos || 0,
    finished: finished || 0,
  };
}

export default async function PreviewPage() {
  const [matches, liveMatches, stats] = await Promise.all([
    getMatches(),
    getLiveMatches(),
    getStats(),
  ]);

  // Group by round
  const grouped = matches.reduce<Record<number, typeof matches>>((acc, match) => {
    const round = match.round;
    if (!acc[round]) acc[round] = [];
    acc[round].push(match);
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-lg p-4 space-y-4">
      {/* Hero */}
      <div className="pt-2">
        <div className="flex justify-between items-center mb-4">
          <div>
            <div className="text-[11px] text-[#4a4f5b] uppercase tracking-[2px] font-semibold">
              Brasileirao 2024
            </div>
            <div className="text-xl font-black mt-0.5">
              <span className="bb-gradient bg-clip-text text-transparent">BrasilBet</span>{" "}
              <span className="text-foreground">AI</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[9px] text-[#333640] uppercase tracking-wider">
              Preview
            </div>
            <div className="text-xs text-[#5a5f6b] mt-0.5">
              {stats.total} jogos
            </div>
          </div>
        </div>

        <SocialProofBar stats={stats} />
      </div>

      {/* Live carousel */}
      <LiveCarousel matches={liveMatches} basePath="/preview" />

      {/* Matches grid */}
      <div className="space-y-5">
        {Object.entries(grouped).map(([round, roundMatches]) => (
          <div key={round}>
            <div className="flex items-center gap-2 mb-2.5">
              <Badge
                variant="secondary"
                className="text-[10px] bg-white/[0.03] border-white/[0.04] text-[#5a5f6b]"
              >
                Rodada {round}
              </Badge>
              <div className="flex-1 h-px bg-white/[0.03]" />
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {roundMatches.map((match) => (
                <MatchCard key={match.id} match={match} basePath="/preview" />
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-[10px] text-[#333640] pt-4">
        Preview temporario — remover antes do deploy
      </p>
    </div>
  );
}
