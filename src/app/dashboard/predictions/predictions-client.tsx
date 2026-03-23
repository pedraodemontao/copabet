"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp, Zap, Target, ArrowRight, Lock, CheckCircle2, History, ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";

export function PredictionsPage({ user, predictions }: { user: any, predictions: any[] }) {
  const [activeTab, setActiveTab] = useState<'picks' | 'multiples'>('picks');

  if (!user) return null;
  const isPro = user.plan !== 'FREE';

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      
      {/* Header Section - Glassmorphism Kinetic */}
      <div className="relative p-10 lg:p-16 rounded-[3rem] bg-[#0a0a0b] border border-white/5 overflow-hidden group shadow-2xl">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -mr-40 -mt-20 group-hover:bg-primary/10 transition-all duration-1000" />
         
         <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-12">
            <div className="space-y-6">
               <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/5 border border-white/10">
                  <Sparkles size={16} className="text-secondary animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Rede Neural Kinetic V3.2</span>
               </div>
               <h1 className="font-display text-6xl lg:text-8xl font-black italic uppercase tracking-tighter leading-[0.85] drop-shadow-2xl">
                  SINAIS IA <br/>
                  <span className="text-primary italic">ELITE PICKS</span>
               </h1>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 bg-white/5 p-3 rounded-[2rem] border border-white/10 backdrop-blur-md">
               <button 
                  onClick={() => setActiveTab('picks')}
                  className={cn(
                    "h-14 px-10 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest transition-all",
                    activeTab === 'picks' ? "bg-primary text-primary-foreground kinetic-glow-primary shadow-xl" : "text-white/40 hover:text-white"
                   )}
               >
                  ANÁLISES IA
               </button>
               <button 
                  onClick={() => setActiveTab('multiples')}
                  className={cn(
                    "h-14 px-10 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest transition-all",
                    activeTab === 'multiples' ? "bg-[#8b5cf6] text-white shadow-[0_0_20px_rgba(139,92,246,0.3)]" : "text-white/40 hover:text-white"
                   )}
               >
                  COMBINADAS IA
               </button>
            </div>
         </div>
      </div>

      {activeTab === 'picks' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {predictions?.map((analysis, index) => {
            const isLocked = !isPro && index > 0;
            const confidence = 85 + (index * 2) % 12; // Mock confidence logic
            
            return (
              <div 
                key={analysis.id} 
                className={cn(
                  "group relative rounded-[2.5rem] bg-[#111] border transition-all duration-700 overflow-hidden",
                  isLocked ? "border-white/5 opacity-40 grayscale" : "border-white/5 hover:border-primary/20 hover:shadow-[0_0_50px_rgba(34,197,94,0.05)] hover:-translate-y-2"
                )}
              >
                {/* Confidence Gauge SVG */}
                <div className="absolute top-8 right-8 z-10 scale-75 lg:scale-100">
                    <ConfidenceGauge value={confidence} color={isLocked ? "#333" : "#22c55e"} />
                </div>

                <div className={cn("p-10 space-y-8", isLocked && "blur-xl select-none")}>
                  {/* Match Info */}
                  <div className="space-y-2">
                     <span className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em]">{analysis.match?.leagues?.name}</span>
                     <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                           <div className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 p-2"><img src={analysis.match?.team_a_logo} className="h-full w-full object-contain" /></div>
                           <div className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 p-2"><img src={analysis.match?.team_b_logo} className="h-full w-full object-contain" /></div>
                        </div>
                        <h3 className="text-xl font-black uppercase italic tracking-tighter line-clamp-1">{analysis.match?.team_a} vs {analysis.match?.team_b}</h3>
                     </div>
                  </div>

                  {/* Prediction Card */}
                  <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/5 space-y-4">
                     <div>
                        <p className="text-[8px] font-black uppercase tracking-[0.2em] text-white/30 mb-1">Sinal Analítico</p>
                        <p className="text-xl font-black text-primary uppercase italic tracking-tight">{analysis.pick_summary}</p>
                     </div>
                     <div className="flex items-center justify-between">
                        <div>
                           <p className="text-[8px] font-black uppercase tracking-[0.2em] text-white/30 mb-1">Mercado</p>
                           <p className="text-xs font-bold text-white uppercase">Resultado Final</p>
                        </div>
                        <div className="text-right">
                           <p className="text-[8px] font-black uppercase tracking-[0.2em] text-white/30 mb-1">Previsor</p>
                           <p className="text-xl font-black text-white">{analysis.odds}</p>
                        </div>
                     </div>
                  </div>

                  <Link href={`/dashboard/match/${analysis.match?.id}`} className="block">
                     <button className="w-full h-14 rounded-2xl bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-[0.2em] hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                        ANÁLISE DETALHADA
                     </button>
                  </Link>
                </div>

                {isLocked && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-12 text-center space-y-6">
                    <div className="h-20 w-20 rounded-3xl bg-white border border-white/20 flex items-center justify-center text-black shadow-2xl kinetic-glow-white">
                      <Lock size={32} />
                    </div>
                    <div className="space-y-2">
                       <h4 className="text-2xl font-black uppercase italic tracking-tighter text-white">CONTEÚDO PRO</h4>
                       <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest leading-relaxed">Assine o plano Pro para liberar 10+ picks diários com Win Rate de 87%.</p>
                    </div>
                    <Link href="/dashboard/settings" className="w-full">
                       <button className="w-full h-14 rounded-2xl bg-white text-black font-black text-[10px] uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">
                          UPGRADE PARA PRO
                       </button>
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* Multiples IA Tab Content */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
           <MultipleCard type="CONSERVADORA" odd="2.45" risk="BAIXO" items={2} />
           <MultipleCard type="AGRESSIVA" odd="5.80" risk="ALTA" items={3} />
        </div>
      )}
    </div>
  );
}

function ConfidenceGauge({ value, color }: { value: number, color: string }) {
   const radius = 20;
   const circumference = 2 * Math.PI * radius;
   const offset = circumference - (value / 100) * circumference;

   return (
      <div className="relative h-12 w-12 flex items-center justify-center">
         <svg className="h-full w-full rotate-[-90deg]">
            <circle cx="24" cy="24" r={radius} stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/5" />
            <circle cx="24" cy="24" r={radius} stroke={color} strokeWidth="4" fill="transparent" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" className="transition-all duration-1000" />
         </svg>
         <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[10px] font-black text-white">{value}%</span>
         </div>
      </div>
   );
}

function MultipleCard({ type, odd, risk, items }: { type: string, odd: string, risk: string, items: number }) {
   return (
      <div className="group relative p-10 rounded-[3rem] bg-[#111] border border-[#8b5cf6]/20 transition-all hover:bg-[#1a1228] hover:shadow-[0_0_50px_rgba(139,92,246,0.1)] overflow-hidden">
         <div className="absolute top-0 right-0 p-8">
            <Sparkles size={32} className="text-[#8b5cf6] opacity-10 group-hover:opacity-40 transition-opacity" />
         </div>
         <div className="space-y-8">
            <div className="space-y-1">
               <Badge className="bg-[#8b5cf6]/20 text-[#8b5cf6] border-none text-[8px] font-black tracking-widest rounded-full px-3">MÚLTIPLA IA</Badge>
               <h3 className="text-4xl font-black italic uppercase tracking-tighter text-white">{type}</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               <div className="p-4 rounded-2xl bg-white/5 space-y-1 border border-white/5">
                  <p className="text-[8px] font-black text-white/30 uppercase">Multiplicador</p>
                  <p className="text-2xl font-black text-white">{odd}</p>
               </div>
               <div className="p-4 rounded-2xl bg-white/5 space-y-1 border border-white/5">
                  <p className="text-[8px] font-black text-white/30 uppercase">Risco</p>
                  <p className={cn("text-2xl font-black uppercase italic tracking-tighter", risk === 'BAIXO' ? "text-primary" : "text-amber-500")}>{risk}</p>
               </div>
            </div>

            <div className="space-y-4">
               {[...Array(items)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4 py-3 border-b border-white/5 opacity-60">
                     <div className="h-2 w-2 rounded-full bg-primary" />
                     <div className="flex-1 text-[10px] font-black text-white/70 uppercase">Evento IA #{i+1} • 85% Precisão</div>
                     <CheckCircle2 size={14} className="text-primary" />
                  </div>
               ))}
            </div>

            <button className="w-full h-14 rounded-2xl bg-[#8b5cf6] text-white font-black text-[10px] uppercase tracking-widest shadow-lg hover:scale-[1.03] transition-all">
               DESBLOQUEAR MÚLTIPLA
            </button>
         </div>
      </div>
   );
}
