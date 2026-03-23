import { supabaseAdmin } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { Zap, TrendingUp, Users, Calendar, Flame, Check, ChevronRight } from "lucide-react";
import Link from "next/link";
import { StreakBar } from "@/components/gamification/streak-bar";
import { cn } from "@/lib/utils";
import { EventHero } from "./event-hero";
import { BetDialog } from "./bets/bet-dialog";

async function getUser() {
  const supabase = await createClient();
  const { data: { user: authUser } } = await supabase.auth.getUser();
  if (!authUser) return null;

  const { data: userData } = await supabase
    .from("users")
    .select("*")
    .eq("supabase_id", authUser.id)
    .single();
  return userData;
}

async function getMatches() {
  const { data } = await supabaseAdmin
    .from("matches")
    .select("*, leagues(name, logo, slug)")
    .order("date", { ascending: true })
    .limit(10);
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

export default async function DashboardPage() {
  const [user, matches, liveMatches] = await Promise.all([
    getUser(),
    getMatches(),
    getLiveMatches(),
  ]);

  if (!user) return null;

  const featuredMatch = liveMatches[0] || matches[0];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Stats & Streak Header */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          <div className="xl:col-span-3">
             <StreakBar currentStreak={user.streak_count || 0} />
          </div>
          <div className="grid grid-cols-2 gap-4">
             <MiniStat icon={Zap} label="Win Rate IA" value="87%" />
             <MiniStat icon={Users} label="Líderes" value="2.3k" />
          </div>
      </div>

      {/* Championship Sub-Navigation */}
      <div className="flex items-center gap-4 overflow-x-auto pb-4 no-scrollbar">
        {["CAMPEONATO BRASILEIRO", "COPA DO BRASIL", "LIBERTADORES", "COPA DO MUNDO"].map((league) => (
          <button 
            key={league}
            className="whitespace-nowrap px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-[0.2em] text-white/40 hover:text-primary hover:border-primary/30 transition-all"
          >
            {league}
          </button>
        ))}
      </div>

      <EventHero />

      {/* Grid Header */}
      <div className="flex items-center justify-between">
         <div className="space-y-1">
            <h3 className="font-display text-4xl font-black uppercase tracking-tighter italic">AO VIVO AGORA</h3>
            <div className="h-1 w-20 bg-primary rounded-full blur-[1px]" />
         </div>
         <Link href="/dashboard/live" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
            Ver Todos <ChevronRight size={14} />
         </Link>
      </div>

      {/* Live / Upcoming Match Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {matches.map((match, idx) => (
          <div key={match.id} className="group relative rounded-[2.5rem] bg-[#111] border border-white/5 transition-all hover:border-primary/20 hover:shadow-[0_0_40px_rgba(34,197,94,0.05)] overflow-hidden">
            {/* Play Image Overlay - Video Preview Feel */}
            <div className="relative h-48 overflow-hidden">
               <img 
                  src={idx % 2 === 0 ? 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=1000' : 'https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=1000'} 
                  className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                  alt="match preview"
               />
               <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <div className="h-14 w-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-all duration-500">
                     <Flame size={24} className="animate-pulse" />
                  </div>
               </div>
               <Badge className="absolute top-4 left-4 bg-black/60 backdrop-blur-md border-none text-[8px] font-black px-3 py-1">
                  MATCH ID: {match.id.slice(0, 4)}
               </Badge>
               {match.status === "LIVE" && (
                  <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground border-none text-[8px] font-black px-3 py-1 animate-pulse kinetic-glow-primary">
                     LIVE
                  </Badge>
               )}
            </div>

            <div className="p-8 space-y-8">
               <div className="flex items-center justify-between text-[8px] font-black uppercase tracking-[0.3em] text-muted-foreground">
                  <span>{match.leagues?.name || "Premier League"}</span>
                  <span>{new Date(match.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
               </div>

               <div className="flex items-center justify-between gap-6">
                  <div className="flex flex-col items-center flex-1 gap-4">
                     <div className="h-16 w-16 rounded-2xl bg-white/[0.03] p-3 flex items-center justify-center border border-white/5 group-hover:border-white/10 transition-colors">
                        <img src={match.team_a_logo} className="h-full w-full object-contain" alt={match.team_a} />
                     </div>
                     <span className="text-[11px] font-black uppercase italic tracking-tighter text-center line-clamp-1">{match.team_a}</span>
                  </div>
                  <div className="text-2xl font-black text-white/5 italic select-none">VS</div>
                  <div className="flex flex-col items-center flex-1 gap-4">
                     <div className="h-16 w-16 rounded-2xl bg-white/[0.03] p-3 flex items-center justify-center border border-white/5 group-hover:border-white/10 transition-colors">
                        <img src={match.team_b_logo} className="h-full w-full object-contain" alt={match.team_b} />
                     </div>
                     <span className="text-[11px] font-black uppercase italic tracking-tighter text-center line-clamp-1">{match.team_b}</span>
                  </div>
               </div>


               <Link href={`/dashboard/match/${match.id}`} className="block">
                  <button className="w-full h-14 rounded-2xl bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:border-primary group-hover:shadow-[0_0_20px_rgba(34,197,94,0.2)]">
                     VER DETALHES
                  </button>
               </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


function MiniStat({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string }) {
   return (
      <div className="p-4 rounded-[1.5rem] kinetic-glass border border-white/5 flex flex-col items-center justify-center gap-1">
         <Icon size={16} className="text-primary mb-1" />
         <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground text-center line-height-1">{label}</p>
         <p className="text-lg font-black uppercase tracking-tighter">{value}</p>
      </div>
   );
}
