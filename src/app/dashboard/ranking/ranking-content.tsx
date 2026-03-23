"use client";

import { useState } from "react";
import { Trophy, ArrowUp, ArrowDown, Minus, Medal, Zap, Target, Star, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function RankingContent({ initialRankings }: { initialRankings: any[] }) {
  const [activeTab, setActiveTab] = useState<'weekly' | 'tournament'>('weekly');
  
  const rankings = initialRankings || [];

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      
      {/* Ranking Header Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-8 rounded-[2.5rem] bg-[#0a0a0b] border border-white/5 flex flex-col justify-between min-h-[160px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform">
               <Trophy size={64} />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Sua Posição Atual</p>
            <div className="flex items-baseline gap-3">
               <span className="text-6xl font-black italic tracking-tighter text-white">#--º</span>
               <span className="text-xs font-bold text-white/30 uppercase">DE {rankings.length}+</span>
            </div>
         </div>

         <div className="p-8 rounded-[2.5rem] bg-[#0a0a0b] border border-primary/20 flex flex-col justify-between min-h-[160px] relative overflow-hidden group kinetic-glow-primary">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:rotate-12 transition-transform">
               <Zap size={64} className="text-primary" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Próximo Nível</p>
            <div className="flex flex-col">
               <span className="text-3xl font-black italic tracking-tighter text-white uppercase">TOP 3 RANKING PIX</span>
               <div className="w-full h-1.5 bg-white/5 rounded-full mt-3 overflow-hidden">
                  <div className="h-full w-[10%] bg-primary rounded-full transition-all duration-1000" />
               </div>
            </div>
         </div>

         <div className="p-8 rounded-[2.5rem] bg-[#0a0a0b] border border-white/5 flex flex-col justify-between min-h-[160px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:-rotate-12 transition-transform">
               <Star size={64} className="text-secondary" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Premiação Ativa</p>
            <div className="flex items-baseline gap-3">
               <span className="text-4xl font-black italic tracking-tighter text-primary">R$ 1.750</span>
               <span className="text-[10px] font-bold text-white/30 uppercase">EM PIX</span>
            </div>
         </div>
      </div>

      {/* Main Competition Dashboard */}
      <div className="rounded-[3rem] bg-[#0a0a0b] border border-white/5 overflow-hidden shadow-2xl">
         {/* Tabs & Title */}
         <div className="p-10 lg:p-14 border-b border-white/5 flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="space-y-2 text-center lg:text-left">
               <h1 className="font-display text-5xl lg:text-6xl font-black italic uppercase tracking-tighter leading-none">
                  ARENA <span className="text-primary italic">PIX</span>
               </h1>
               <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Lidere a arena e resgate seus prêmios em PIX instantaneamente</p>
            </div>

            <div className="flex bg-white/5 p-2 rounded-[2rem] border border-white/10 backdrop-blur-md">
               <button 
                  onClick={() => setActiveTab('weekly')}
                  className={cn(
                    "h-14 px-10 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest transition-all",
                    activeTab === 'weekly' ? "bg-primary text-primary-foreground kinetic-glow-primary shadow-xl" : "text-white/40 hover:text-white"
                  )}
               >
                  SEMANAL
               </button>
               <button 
                  onClick={() => setActiveTab('tournament')}
                  className={cn(
                    "h-14 px-10 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest transition-all",
                    activeTab === 'tournament' ? "bg-white text-black shadow-xl" : "text-white/40 hover:text-white"
                  )}
               >
                  GERAL DA COPA
               </button>
            </div>
         </div>

         {/* Rankings Table */}
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-white/[0.02]">
                     <th className="px-10 py-6 text-[9px] font-black uppercase tracking-[0.3em] text-white/40">Posição</th>
                     <th className="px-10 py-6 text-[9px] font-black uppercase tracking-[0.3em] text-white/40">Competidor</th>
                     <th className="px-10 py-6 text-[9px] font-black uppercase tracking-[0.3em] text-white/40 text-center">Score IA</th>
                     <th className="px-10 py-6 text-[9px] font-black uppercase tracking-[0.3em] text-white/40 text-right">Lucro Acumulado</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-white/[0.03]">
                  {rankings.length > 0 ? (
                    rankings.map((row, index) => {
                      const isTop3 = index < 3;
                      const profit = Number(activeTab === 'weekly' ? row.weekly_profit : row.total_profit);
                      return (
                         <tr key={row.id} className="group hover:bg-white/[0.03] transition-colors">
                            <td className="px-10 py-8">
                               <div className="flex items-center gap-6">
                                  <span className={cn(
                                     "text-3xl font-black italic tracking-tighter",
                                     index === 0 ? "text-primary text-5xl" : 
                                     index === 1 ? "text-secondary text-4xl" : 
                                     index === 2 ? "text-orange-500 text-4xl" : "text-white/20"
                                  )}>
                                     #{index + 1}º
                                  </span>
                                  {isTop3 && (
                                     <div className={cn("h-8 w-8 rounded-full flex items-center justify-center", 
                                        index === 0 ? "bg-primary/20 text-primary border border-primary/20" : 
                                        index === 1 ? "bg-secondary/20 text-secondary border border-secondary/20" : 
                                        "bg-orange-500/20 text-orange-500 border border-orange-500/20"
                                     )}>
                                        <Medal size={16} />
                                     </div>
                                  )}
                               </div>
                            </td>
                            <td className="px-10 py-8">
                               <div className="flex items-center gap-5">
                                  <Avatar className="h-14 w-14 rounded-2xl border-2 border-white/5 group-hover:border-primary transition-all">
                                     <AvatarImage src={row.user?.avatar_url} />
                                     <AvatarFallback className="bg-white/5 font-black uppercase text-xs">{row.user?.name?.slice(0,2) || 'LE'}</AvatarFallback>
                                  </Avatar>
                                  <div className="space-y-1">
                                     <p className="text-lg font-black uppercase italic tracking-tighter text-white group-hover:text-primary transition-colors">{row.user?.name || 'Lead Anônimo'}</p>
                                     <Badge className="bg-white/5 text-[8px] font-black border-none px-2 py-1 rounded-full uppercase tracking-tighter text-white/50">Curador Nível {45 - index}</Badge>
                                  </div>
                               </div>
                            </td>
                            <td className="px-10 py-8">
                               <div className="flex flex-col items-center">
                                  <p className="text-xl font-black text-white italic">{85 + (index % 5)}%</p>
                                  <div className="flex items-center gap-1 text-primary">
                                     {[...Array(5)].map((_, i) => <Zap key={i} size={8} fill="currentColor" opacity={i < 4 ? 1 : 0.2} />)}
                                  </div>
                               </div>
                            </td>
                            <td className="px-10 py-8 text-right">
                               <div className="flex flex-col items-end">
                                  <p className={cn(
                                     "text-2xl font-black italic tracking-tighter underline underline-offset-8 decoration-white/5",
                                     profit >= 0 ? "text-primary kinetic-glow-primary" : "text-red-500"
                                  )}>
                                     {profit >= 0 ? "+" : ""}
                                     {profit.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                  </p>
                                  <p className="text-[8px] font-black uppercase tracking-widest text-white/30">ROI: {row.roi_percentage || (12 - index * 0.5).toFixed(1)}%</p>
                               </div>
                            </td>
                         </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-10 py-20 text-center text-[10px] font-bold text-white/20 uppercase tracking-[0.4em]">Arena Vazia. Seja o primeiro a dominar.</td>
                    </tr>
                  )}
               </tbody>
            </table>
         </div>
      </div>

      {/* PIX Prizes Hero Card */}
      <div className="p-12 lg:p-16 rounded-[3rem] bg-gradient-to-br from-[#111] to-black border border-white/5 relative overflow-hidden group shadow-3xl">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=2000')] bg-cover bg-center opacity-10 group-hover:scale-105 transition-transform duration-1000" />
         <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent" />
         
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="space-y-6 flex-1 text-center md:text-left">
               <Badge className="bg-secondary/20 text-secondary border-none font-black text-[10px] tracking-[0.2em] px-4 py-2 rounded-full animate-pulse kinetic-glow-secondary shadow-2xl">
                  PAGAMENTO PIX GARANTIDO NA CONTA
               </Badge>
               <h2 className="text-5xl lg:text-7xl font-black italic uppercase tracking-tighter text-white leading-[0.9]">PREMIAÇÃO <br/><span className="text-secondary italic">SEM DESCULPAS</span></h2>
               <p className="text-sm font-bold text-white/50 uppercase tracking-[0.1em] leading-relaxed max-w-sm mx-auto md:mx-0">
                  O lucro medido é real. O rank é soberano. Estar no Top 3 significa dinheiro no bolso toda segunda-feira.
               </p>
            </div>

            <div className="grid grid-cols-1 gap-4 w-full md:w-[450px]">
               <PrizeLine rank="1º LUGAR SEMANAL" value="R$ 500,00" color="text-primary" detail="+ TROFÉU GOLD" />
               <PrizeLine rank="2º LUGAR SEMANAL" value="R$ 300,00" color="text-secondary" detail="+ MEDALHA SILVER" />
               <PrizeLine rank="3º LUGAR SEMANAL" value="R$ 100,00" color="text-orange-500" detail="+ MEDALHA BRONZE" />
            </div>
         </div>
      </div>
    </div>
  );
}

function PrizeLine({ rank, value, color, detail }: { rank: string, value: string, color: string, detail: string }) {
   return (
      <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-between group hover:bg-white/[0.08] transition-all hover:-translate-y-1">
         <div className="space-y-1">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/50">{rank}</span>
            <p className="text-[8px] font-black text-white/20 uppercase tracking-widest">{detail}</p>
         </div>
         <span className={cn("text-3xl font-black italic tracking-tighter drop-shadow-2xl", color)}>{value}</span>
      </div>
   );
}
