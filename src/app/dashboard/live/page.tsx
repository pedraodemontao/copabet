import { supabaseAdmin } from "@/lib/supabase/admin";
import { Tv, Zap, Clock, TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";

async function getLiveMatches() {
  const { data, error } = await supabaseAdmin
    .from("matches")
    .select("*")
    .eq("status", "LIVE")
    .order("date", { ascending: true });

  if (error) {
    console.error("Error fetching live matches:", error);
    return [];
  }

  return data;
}

export default async function LiveGamesPage() {
  const liveMatches = await getLiveMatches();

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary kinetic-glow-primary">
              <Tv size={24} />
            </div>
            <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">Live Arena</span>
          </div>
          <h1 className="font-display text-5xl font-black uppercase tracking-tighter">EM TEMPO REAL</h1>
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-2">
             Partidas em andamento com análise preditiva instantânea
          </p>
        </div>

        <div className="px-6 py-4 rounded-3xl kinetic-glass border border-white/5 flex items-center gap-4">
           <span className="bb-live-dot h-3 w-3 bg-red-500 rounded-full animate-pulse" />
           <span className="text-sm font-black uppercase tracking-widest">{liveMatches.length} JOGOS AO VIVO</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {liveMatches.length > 0 ? (
          liveMatches.map((match) => (
            <div key={match.id} className="group relative rounded-[2.5rem] kinetic-glass border border-white/5 overflow-hidden transition-all duration-700 hover:border-primary/40">
              <div className="p-8 space-y-8">
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-500 text-[10px] font-black uppercase tracking-widest transition-all group-hover:bg-red-500 group-hover:text-white">
                      <Clock size={12} /> {match.minute}'
                   </div>
                   <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors">
                      {match.venue || "Estádio Nacional"}
                   </div>
                </div>

                <div className="flex items-center justify-between gap-6">
                   <div className="flex-1 flex flex-col items-center gap-4 text-center">
                      <div className="h-20 w-20 relative group-hover:scale-110 transition-transform duration-700">
                         <img src={match.team_a_logo} alt={match.team_a} className="h-full object-contain" />
                      </div>
                      <span className="text-xl font-black uppercase tracking-tight">{match.team_a}</span>
                   </div>

                   <div className="flex flex-col items-center gap-4">
                      <div className="flex items-center gap-6 px-8 py-5 rounded-[2rem] bg-white/5 border border-white/10 group-hover:border-primary/20 transition-all">
                         <span className="text-5xl font-black text-white">{match.score_a}</span>
                         <span className="h-8 w-px bg-white/10" />
                         <span className="text-5xl font-black text-white">{match.score_b}</span>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">SCORE</span>
                   </div>

                   <div className="flex-1 flex flex-col items-center gap-4 text-center">
                      <div className="h-20 w-20 relative group-hover:scale-110 transition-transform duration-700">
                         <img src={match.team_b_logo} alt={match.team_b} className="h-full object-contain" />
                      </div>
                      <span className="text-xl font-black uppercase tracking-tight">{match.team_b}</span>
                   </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <Zap size={16} className="text-primary kinetic-glow-primary" />
                      <div className="flex flex-col">
                         <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">IA Live Predict</span>
                         <span className="text-sm font-black text-white uppercase tracking-tight">Probabilidade Principal</span>
                      </div>
                   </div>
                   <Link 
                    href={`/dashboard/match/${match.id}`}
                    className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-primary group-hover:text-primary-foreground group-hover:kinetic-glow-primary transition-all font-black uppercase tracking-widest text-xs"
                  >
                    Analisar <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full p-20 rounded-[3rem] border border-white/5 bg-sidebar/50 text-center flex flex-col items-center gap-6 animate-pulse">
             <div className="h-24 w-24 rounded-3xl bg-white/5 flex items-center justify-center text-muted-foreground/30">
                <Tv size={48} />
             </div>
             <p className="text-muted-foreground italic uppercase tracking-widest font-black text-sm">Não há confrontos em andamento no momento.</p>
             <Link href="/dashboard" className="text-primary font-black uppercase tracking-widest text-xs hover:underline underline-offset-8">
                Explorar Próximos Jogos
             </Link>
          </div>
        )}
      </div>

      {liveMatches.length > 0 && (
         <div className="p-10 rounded-[3rem] kinetic-glass border border-primary/20 bg-primary/5 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground kinetic-glow-primary flex-shrink-0">
               <TrendingUp size={32} />
            </div>
            <div className="flex-1">
               <h4 className="text-2xl font-black uppercase tracking-tighter">Arena Dinâmica</h4>
               <p className="text-sm text-muted-foreground mt-1 max-w-2xl leading-relaxed font-bold uppercase tracking-wide">
                   Os sinais e estatísticas dos jogos ao vivo são atualizados a cada 30 segundos usando latência ultra-baixa.
               </p>
            </div>
         </div>
      )}
    </div>
  );
}
