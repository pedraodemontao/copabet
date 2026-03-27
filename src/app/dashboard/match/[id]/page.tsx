"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Zap, Trophy, MapPin, Calendar, Clock, ChevronLeft, Info, TrendingUp, Users, Play, Radio, Volume2, Maximize2, Settings, Target, Sparkles, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { LiveAIChat } from "@/components/chat/live-ai-chat";

export default function MatchDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [match, setMatch] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMatch() {
      try {
        const res = await fetch(`/api/football/match/${params.id}?refresh=true`);
        const data = await res.json();
        setMatch(data.match);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchMatch();
  }, [params.id]);

  if (loading) return (
    <div className="flex h-[60vh] items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  );
  
  if (!match) return <div>Match not found</div>;

  const isLive = match.status === "LIVE" || match.status === "HALFTIME";

  // SportMonks stat type IDs
  const ST = {
    BALL_POSSESSION: 45, SHOTS_TOTAL: 42, SHOTS_ON_TARGET: 86,
    SHOTS_OFF_TARGET: 41, CORNERS: 34, FOULS: 56, OFFSIDES: 51,
    YELLOW_CARDS: 84, RED_CARDS: 83, SAVES: 57, ATTACKS: 43,
    DANGEROUS_ATTACKS: 44, PASSES: 80, SUCCESSFUL_PASSES_PCT: 82,
  };

  // Get stat by location ("home"|"away") and type_id
  const getStat = (location: "home" | "away", typeId: number): number => {
    if (!match.stats_json || !Array.isArray(match.stats_json)) return 0;
    const stat = match.stats_json.find(
      (s: any) => s.type_id === typeId && s.location === location
    );
    if (!stat || !stat.data || stat.data.value === null) return 0;
    const val = stat.data.value;
    return typeof val === "number" ? val : parseFloat(String(val)) || 0;
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      
      {/* Top Navigation & Status Bar */}
      <div className="flex items-center justify-between px-4">
         <button onClick={() => router.back()} className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-white/40 hover:text-white transition-all">
            <ChevronLeft size={18} /> VOLTAR PARA ARENA
         </button>
         <div className="flex items-center gap-4">
            <Badge className="bg-primary/20 text-primary border-none font-black text-[10px] tracking-widest px-4 py-1.5 rounded-full animate-pulse">
               ASSASSIN IA CONECTADO
            </Badge>
            <div className="flex items-center gap-2 text-white/20">
               <Radio size={14} />
               <span className="text-[10px] font-black uppercase tracking-widest">STREAM V3.4</span>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
         
         {/* LEFT COLUMN: Main Broadcast & AI Strategy */}
         <div className="xl:col-span-8 space-y-10">
            
            {/* Cinematic Player Container */}
            <div className="relative aspect-video rounded-[3rem] bg-black border border-white/5 overflow-hidden group shadow-[0_0_100px_rgba(34,197,94,0.05)]">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=2000')] bg-cover bg-center brightness-[0.3]" />
               
               {/* Player Controls Overlay */}
               <div className="absolute inset-0 z-10 flex flex-col justify-between p-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black via-transparent to-black/60">
                  <div className="flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <Badge className="bg-red-600 text-white border-none rounded-md px-3 py-1 font-black text-[10px]">LIVE</Badge>
                        <span className="text-sm font-black text-white italic tracking-tighter uppercase">{match.team_a} vs {match.team_b}</span>
                     </div>
                     <div className="flex items-center gap-6 text-white/70">
                        <Volume2 size={20} className="hover:text-white cursor-pointer" />
                        <Settings size={20} className="hover:text-white cursor-pointer" />
                     </div>
                  </div>

                  <div className="flex items-center justify-center">
                     <div className="h-24 w-24 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 flex items-center justify-center text-primary kinetic-glow-primary hover:scale-110 transition-transform cursor-pointer">
                        <Play size={40} fill="currentColor" />
                     </div>
                  </div>

                  <div className="flex items-center justify-between">
                     <div className="flex items-center gap-6">
                        <div className="h-1.5 w-[300px] bg-white/20 rounded-full overflow-hidden">
                           <div className="h-full w-[85%] bg-primary rounded-full" />
                        </div>
                        <span className="text-[10px] font-black text-white/50">{match.minute}' AO VIVO</span>
                     </div>
                     <Maximize2 size={20} className="text-white/70 hover:text-white cursor-pointer" />
                  </div>
               </div>

               {/* Scoreboard Miniature */}
               <div className="absolute top-10 left-1/2 -translate-x-1/2 z-20 flex items-center bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl px-8 py-3 gap-6 group-hover:opacity-0 transition-opacity">
                  <div className="flex items-center gap-3">
                     <img src={match.team_a_logo} className="h-6 w-6" />
                     <span className="text-xl font-black">{match.score_a ?? 0}</span>
                  </div>
                  <div className="h-4 w-px bg-white/20" />
                  <div className="flex items-center gap-3">
                     <span className="text-xl font-black">{match.score_b ?? 0}</span>
                     <img src={match.team_b_logo} className="h-6 w-6" />
                  </div>
               </div>
            </div>

             {/* AI Strategic Narrative breakdown */}
            <div className="p-12 rounded-[3.5rem] bg-[#0a0a0b] border border-primary/10 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                  <Sparkles size={120} className="text-primary" />
               </div>
               
               <div className="relative space-y-10">
                  <div className="flex items-center gap-6">
                     <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary kinetic-glow-primary">
                        <Target size={32} />
                     </div>
                     <div>
                        <h3 className="text-3xl font-black uppercase italic tracking-tighter">ESTRATÉGIA KINETIC</h3>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">Processamento Neuronal em Tempo Real</p>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-bold text-white/50 text-xs leading-relaxed uppercase tracking-[0.1em]">
                     <div className="space-y-4">
                        <p>
                           <span className="text-primary font-black">ANÁLISE DE CAMPO:</span> {
                              getStat("home", ST.BALL_POSSESSION) > 60
                              ? `Domínio absoluto de ${match.team_a}. Com ${getStat("home", ST.BALL_POSSESSION)}% de posse, o time controla o ritmo e empurra ${match.team_b} para o campo de defesa.`
                              : getStat("home", ST.SHOTS_TOTAL) > 10
                              ? `Volume ofensivo intenso de ${match.team_a}. Já são ${getStat("home", ST.SHOTS_TOTAL)} finalizações, indicando uma probabilidade iminente de mudança no placar.`
                              : `Batalha tática no meio de campo. Ambas as equipes buscam brechas na transição defensiva, com foco em posse de bola e passes curtos.`
                           }
                        </p>
                     </div>
                     <div className="space-y-4">
                        <p>
                           <span className="text-secondary font-black">PADRÃO DETECTADO:</span> {
                              (getStat("home", ST.CORNERS) + getStat("away", ST.CORNERS)) > 8
                              ? `Padrão alto de escanteios detectado (${getStat("home", ST.CORNERS) + getStat("away", ST.CORNERS)}). O jogo está explorando muito as alas, ideal para estratégias de cantos.`
                              : getStat("home", ST.DANGEROUS_ATTACKS) > getStat("away", ST.DANGEROUS_ATTACKS) * 1.5
                              ? `Desequilíbrio em ataques perigosos. ${match.team_a} produz volume superior de perigo real, sugerindo uma pressão sustentada.`
                              : `O jogo apresenta uma tendência de equilíbrio defensivo. A IA sugere cautela em entradas de Over, focando em padrões de contra-ataque.`
                           }
                        </p>
                     </div>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                     <MiniMetric label="CHANCE GOL" val={`${Math.min(95, 50 + getStat("home", ST.SHOTS_ON_TARGET) * 5)}%`} color="text-primary" />
                     <MiniMetric label="INTENSIDADE" val={getStat("home", ST.DANGEROUS_ATTACKS) > 40 ? "EXTREMA" : "ALTA"} color="text-secondary" />
                     <MiniMetric label="POSSE REAL" val={`${getStat("home", ST.BALL_POSSESSION)}%`} color="text-white" />
                     <MiniMetric label="SCORE IA" val={(6.5 + (getStat("home", ST.SHOTS_ON_TARGET) * 0.5)).toFixed(1)} color="text-primary" />
                  </div>
               </div>
            </div>

         </div>

         {/* RIGHT COLUMN: Live Stats Sidebar */}
         <div className="xl:col-span-4 space-y-8">
            
            {/* Real-time Stats Sidebar */}
            <div className="p-10 rounded-[3rem] bg-[#0a0a0b] border border-white/5 space-y-10 shadow-2xl">
               <div className="flex items-center justify-between">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">ESTATÍSTICAS VIVO</h4>
                  <div className="h-2 w-2 rounded-full bg-secondary animate-ping" />
               </div>

               <div className="space-y-10">
                  <StatProgress label="ATAQUES PERIGOSOS" valA={getStat("home", ST.DANGEROUS_ATTACKS)} valB={getStat("away", ST.DANGEROUS_ATTACKS)} />
                  <StatProgress label="POSSE POSITIVA" valA={getStat("home", ST.BALL_POSSESSION)} valB={getStat("away", ST.BALL_POSSESSION)} unit="%" />
                  <StatProgress label="RELAÇÃO CHUTES" valA={getStat("home", ST.SHOTS_TOTAL)} valB={getStat("away", ST.SHOTS_TOTAL)} />
                  <StatProgress label="ESCANTEIOS" valA={getStat("home", ST.CORNERS)} valB={getStat("away", ST.CORNERS)} />
                  <StatProgress label="RELAÇÃO CARTÕES" valA={getStat("home", ST.YELLOW_CARDS) + getStat("home", ST.RED_CARDS)} valB={getStat("away", ST.YELLOW_CARDS) + getStat("away", ST.RED_CARDS)} />
                  <StatProgress label="PRECISÃO PASSES" valA={getStat("home", ST.SUCCESSFUL_PASSES_PCT)} valB={getStat("away", ST.SUCCESSFUL_PASSES_PCT)} unit="%" />
               </div>

               <div className="pt-10 border-t border-white/5">
                  <p className="text-[8px] font-black uppercase tracking-[0.2em] text-white/20 mb-6 text-center">TENDÊNCIA DA PARTIDA</p>
                  <div className="flex h-12 w-full bg-white/5 rounded-2xl overflow-hidden p-1">
                     <div className="h-full bg-primary rounded-xl flex items-center justify-center text-[10px] font-black text-black" style={{ width: `${getStat("home", ST.BALL_POSSESSION)}%` }}>{getStat("home", ST.BALL_POSSESSION)}% {match.team_a_code}</div>
                     <div className="flex-1 flex items-center justify-center text-[10px] font-black text-white/40">{getStat("away", ST.BALL_POSSESSION)}% {match.team_b_code}</div>
                  </div>
               </div>
            </div>

            {/* Mini Chat Experience integrated */}
            <div className="rounded-[3rem] bg-white text-black p-10 space-y-6 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-6 opacity-10">
                  <Zap size={64} fill="currentColor" />
               </div>
               <Badge className="bg-black text-white border-none text-[8px] font-black px-3 rounded-full uppercase tracking-widest">ASSISTENTE IA</Badge>
               <h4 className="text-2xl font-black uppercase italic tracking-tighter leading-tight">PERGUNTE AO <br/>ELITE BOT</h4>
               <p className="text-[10px] font-black uppercase tracking-[0.1em] text-black/40 leading-relaxed">Dúvida sobre a estratégia? Pergunte ao robô em tempo real.</p>
               <button className="w-full h-14 rounded-2xl bg-black text-white font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all">
                  ABRIR CHAT IA
               </button>
            </div>

         </div>
      </div>
      <LiveAIChat matchName={`${match.team_a} vs ${match.team_b}`} />
    </div>
  );
}

function MiniMetric({ label, val, color }: { label: string, val: string | number, color: string }) {
   return (
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/5 text-center">
         <p className="text-[8px] font-black uppercase tracking-widest text-white/30 mb-2">{label}</p>
         <p className={cn("text-xl font-black italic tracking-tighter", color)}>{val}</p>
      </div>
   );
}


function StatProgress({ label, valA, valB, unit = "" }: { label: string, valA: number, valB: number, unit?: string }) {
   const total = valA + valB || 1;
   const percA = (valA / total) * 100;

   return (
      <div className="space-y-3">
         <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
            <span className="text-primary">{valA}{unit}</span>
            <span className="text-white/40">{label}</span>
            <span className="text-white/60">{valB}{unit}</span>
         </div>
         <div className="h-1.5 w-full bg-white/5 rounded-full flex gap-1">
            <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${percA}%` }} />
            <div className="flex-1 bg-white/10 rounded-full" />
         </div>
      </div>
   );
}
