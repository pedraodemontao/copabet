"use client";

import { Ticket, Calendar, TrendingUp, TrendingDown, Clock, ShieldCheck, Zap, ArrowRight, Award } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { BetDialog } from "./bet-dialog";

export function BetsContent({ initialBets }: { initialBets: any[] }) {
  const bets = initialBets || [];
  const totalBets = bets.length;
  const greens = bets.filter(b => b.status === 'GREEN').length;
  const totalProfit = bets.reduce((acc, b) => acc + (Number(b.profit) || 0), 0);
  const winRate = totalBets > 0 ? (greens / totalBets) * 100 : 0;

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      
      {/* Performance Dashboard Hero */}
      <div className="relative p-10 lg:p-14 rounded-[3.5rem] bg-[#0a0a0b] border border-white/5 overflow-hidden group shadow-2xl">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] -mr-40 -mt-20 group-hover:bg-primary/10 transition-all duration-1000" />
         
         <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="space-y-6 text-center lg:text-left">
               <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/5 border border-white/10">
                  <Award size={16} className="text-primary shadow-[0_0_10px_rgba(34,197,94,0.3)]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">Performance de Elite</span>
               </div>
               <h1 className="font-display text-5xl lg:text-7xl font-black italic uppercase tracking-tighter leading-[0.85] drop-shadow-2xl">
                  MINHAS <br/>
                  <span className="text-primary italic kinetic-glow-primary">APOSTAS</span>
               </h1>
               
               <div className="pt-4 drop-shadow-xl">
                  <BetDialog />
               </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full lg:w-auto">
               <BigStat label="LUCRO TOTAL" value={`R$ ${totalProfit.toFixed(2)}`} sub={`${totalProfit >= 0 ? '+' : ''}${((totalProfit/1000)*100).toFixed(1)}%`} color={totalProfit >= 0 ? "text-primary" : "text-red-500"} />
               <BigStat label="ESTRELA" value={`${winRate.toFixed(1)}%`} sub={`${greens} ACERTOS`} color="text-secondary" />
               <BigStat label="TOTAL ENTRADAS" value={totalBets} sub="RASTEADAS" color="text-white" />
            </div>
         </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between px-4">
           <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Histórico de Batalhas</h3>
           <div className="flex items-center gap-4 text-[10px] font-bold text-white/20 uppercase tracking-widest">
              <span>{totalBets} Registros</span>
              <div className="h-4 w-px bg-white/5" />
              <span>Sincronizado via IA</span>
           </div>
        </div>

        {bets.length > 0 ? (
          bets.map((bet) => (
            <div key={bet.id} className="group relative rounded-[2.5rem] bg-[#111] border border-white/5 hover:border-primary/20 transition-all duration-700 overflow-hidden shadow-xl">
              <div className="p-10 flex flex-col xl:flex-row xl:items-center gap-10">
                
                {/* Match Identity */}
                <div className="flex-1 flex items-center gap-8">
                   <div className="flex -space-x-4">
                      <div className="h-16 w-16 rounded-2xl bg-white/5 border border-white/10 p-3 hover:scale-110 transition-transform"><img src={bet.match?.team_a_logo} className="h-full w-full object-contain" /></div>
                      <div className="h-16 w-16 rounded-2xl bg-white/5 border border-white/10 p-3 hover:scale-110 transition-transform"><img src={bet.match?.team_b_logo} className="h-full w-full object-contain" /></div>
                   </div>
                   <div className="space-y-1">
                      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30">{bet.match?.date ? format(new Date(bet.match.date), "dd MMM • HH:mm", { locale: ptBR }) : 'DATA INDISPONÍVEL'}</p>
                      <h3 className="text-2xl font-black uppercase italic tracking-tighter group-hover:text-primary transition-colors">{bet.match?.team_a || 'TEAM A'} VS {bet.match?.team_b || 'TEAM B'}</h3>
                   </div>
                </div>

                <div className="h-12 w-px bg-white/5 hidden xl:block" />

                {/* Bet Details */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 xl:gap-12">
                   <div>
                      <p className="text-[8px] font-black uppercase tracking-[0.2em] text-white/30 mb-2">MERCADO</p>
                      <p className="text-sm font-black text-white uppercase">{bet.market}</p>
                   </div>
                   <div>
                      <p className="text-[8px] font-black uppercase tracking-[0.2em] text-white/30 mb-2">ESCOLHA</p>
                      <Badge className="bg-white/5 text-white border-none text-[10px] font-black tracking-widest">{bet.pick}</Badge>
                   </div>
                    <div>
                       <p className="text-[8px] font-black uppercase tracking-[0.2em] text-white/30 mb-2">PROBABILIDADE</p>
                       <p className="text-xl font-black text-white">{Number(bet.odds).toFixed(2)}</p>
                    </div>
                    <div>
                       <p className="text-[8px] font-black uppercase tracking-[0.2em] text-white/30 mb-2">VALOR (R$)</p>
                       <p className="text-xl font-black text-white/50">{Number(bet.stake).toFixed(2)}</p>
                    </div>
                </div>

                <div className="h-12 w-px bg-white/5 hidden xl:block" />

                {/* Status & Profit */}
                <div className="xl:min-w-[180px] flex flex-row xl:flex-col items-center xl:items-end justify-between gap-4">
                   <div className={cn(
                      "px-6 py-2.5 rounded-full font-black text-[10px] tracking-[0.2em] border shadow-2xl transition-all uppercase",
                      bet.status === 'GREEN' ? "bg-primary/20 text-primary border-primary/20 kinetic-glow-primary" : 
                      bet.status === 'RED' ? "bg-red-500/20 text-red-500 border-red-500/20" : 
                      "bg-white/5 text-white/40 border-white/10"
                   )}>
                      {bet.status === 'PENDING' ? 'AGENDADO' : bet.status}
                   </div>
                   {(bet.status === 'GREEN' || bet.status === 'RED') && (
                      <p className={cn(
                        "text-2xl font-black italic tracking-tighter",
                        bet.status === 'GREEN' ? "text-primary kinetic-glow-primary" : "text-red-500"
                      )}>
                        {bet.status === 'GREEN' ? '+' : ''} R$ {Number(bet.profit).toFixed(2)}
                      </p>
                   )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-20 rounded-[3rem] bg-[#0a0a0b] border border-white/5 text-center flex flex-col items-center gap-8 shadow-2xl">
             <div className="h-24 w-24 rounded-3xl bg-white/5 flex items-center justify-center text-white/10 group hover:text-primary/50 transition-all duration-700">
                <Ticket size={48} className="group-hover:rotate-12 transition-transform" />
             </div>
             <div className="space-y-4">
                <h3 className="text-3xl font-black uppercase italic tracking-tighter">SEM ATIVIDADE NA ARENA</h3>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30 max-w-sm mx-auto leading-relaxed">Seus movimentos ainda não foram registrados. Comece agora para subir no ranking valendo PIX.</p>
             </div>
             <div className="pt-4">
                <BetDialog />
             </div>
          </div>
        )}
      </div>
    </div>
  );
}

function BigStat({ label, value, sub, color }: { label: string, value: string | number, sub: string, color: string }) {
   return (
      <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 flex flex-col items-center text-center min-w-[200px] hover:bg-white/[0.05] transition-all border-b-4 border-b-transparent hover:border-b-primary/50">
         <span className="text-[8px] font-black uppercase tracking-[0.3em] text-white/30 mb-3">{label}</span>
         <span className={cn("text-3xl font-black italic tracking-tighter mb-1", color)}>{value}</span>
         <span className="text-[9px] font-black text-white/20 uppercase tracking-widest leading-none">{sub}</span>
      </div>
   );
}
