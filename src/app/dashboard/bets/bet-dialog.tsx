"use client";

import { useState, useEffect } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Search, Target, TrendingUp, Wallet, Check, AlertCircle, Loader2 } from "lucide-react";
import { registerBet, getUpcomingMatches } from "./actions";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function BetDialog() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [matches, setMatches] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMatch, setSelectedMatch] = useState<any>(null);
  
  const [market, setMarket] = useState("");
  const [pick, setPick] = useState("");
  const [odds, setOdds] = useState("");
  const [stake, setStake] = useState("");
  
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (open) {
      loadMatches();
    } else {
      resetForm();
    }
  }, [open]);

  const loadMatches = async () => {
    const data = await getUpcomingMatches();
    setMatches(data);
  };

  const resetForm = () => {
    setSelectedMatch(null);
    setMarket("");
    setPick("");
    setOdds("");
    setStake("");
    setError(null);
    setSuccess(false);
  };

  const handleSubmit = async () => {
    if (!selectedMatch || !market || !pick || !odds || !stake) {
      setError("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    setLoading(true);
    setError(null);

    const result = await registerBet({
      matchId: selectedMatch.id,
      market,
      pick,
      odds: parseFloat(odds),
      stake: parseFloat(stake)
    });

    setLoading(false);

    if (result.error) {
      setError(result.error);
    } else {
      setSuccess(true);
      setTimeout(() => {
        setOpen(false);
      }, 1500);
    }
  };

  const filteredMatches = matches.filter(m => 
    `${m.team_a} ${m.team_b}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="h-14 px-8 rounded-2xl bg-primary text-primary-foreground font-black uppercase tracking-widest kinetic-glow-primary hover:scale-105 transition-all shadow-2xl flex items-center gap-3">
          <Plus size={20} />
          REGISTRAR APOSTA
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[500px] bg-[#0a0a0b] border-white/5 p-0 rounded-[2.5rem] overflow-hidden shadow-[0_0_50px_rgba(34,197,94,0.1)]">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none" />
        
        <DialogHeader className="p-8 border-b border-white/5 bg-white/[0.02]">
           <div className="flex items-center gap-4 mb-2">
              <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                 <Target size={20} />
              </div>
              <DialogTitle className="text-2xl font-black italic uppercase tracking-tighter text-white">NOVA ENTRADA</DialogTitle>
           </div>
           <DialogDescription className="text-[10px] font-bold uppercase tracking-widest text-white/30">Capture sua aposta para contabilização automática no ranking</DialogDescription>
        </DialogHeader>

        <div className="p-8 space-y-6 max-h-[60vh] overflow-y-auto no-scrollbar">
           {success ? (
              <div className="py-12 flex flex-col items-center text-center gap-6 animate-in zoom-in-95 duration-500">
                 <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center text-primary kinetic-glow-primary">
                    <Check size={40} strokeWidth={3} />
                 </div>
                 <div className="space-y-2">
                    <h3 className="text-2xl font-black uppercase italic tracking-tighter text-white">APOSTA REGISTRADA!</h3>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">O lucro será atualizado assim que o jogo terminar.</p>
                 </div>
              </div>
           ) : (
              <>
                 {!selectedMatch ? (
                    <div className="space-y-4">
                       <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40 ml-1">SELECIONE A PARTIDA</Label>
                       <div className="relative group">
                          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-primary transition-colors" size={16} />
                          <Input 
                             placeholder="Buscar time ou campeonato..." 
                             value={searchTerm}
                             onChange={(e) => setSearchTerm(e.target.value)}
                             className="h-14 bg-white/5 border-white/5 pl-12 rounded-2xl text-xs font-bold focus:border-primary/50 transition-all"
                          />
                       </div>
                       <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 no-scrollbar">
                          {filteredMatches.length > 0 ? (
                             filteredMatches.map(match => (
                                <button 
                                   key={match.id}
                                   onClick={() => setSelectedMatch(match)}
                                   className="w-full p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-primary/30 hover:bg-primary/5 transition-all text-left flex items-center justify-between group/item"
                                >
                                   <div className="flex items-center gap-4">
                                      <div className="flex -space-x-2">
                                         <img src={match.team_a_logo} className="h-8 w-8 object-contain rounded-lg bg-white/5 p-1" />
                                         <img src={match.team_b_logo} className="h-8 w-8 object-contain rounded-lg bg-white/5 p-1" />
                                      </div>
                                      <div>
                                         <p className="text-[11px] font-black uppercase italic text-white leading-tight">{match.team_a} VS {match.team_b}</p>
                                         <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest">{new Date(match.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })} • {match.status}</p>
                                      </div>
                                   </div>
                                   <Plus size={14} className="text-white/20 group-hover/item:text-primary group-hover/item:scale-125 transition-all" />
                                </button>
                             ))
                          ) : (
                             <p className="text-center py-8 text-[10px] font-bold text-white/20 uppercase tracking-widest">Nenhuma partida futura encontrada</p>
                          )}
                       </div>
                    </div>
                 ) : (
                    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
                       {/* Selected Match Card */}
                       <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 relative flex items-center justify-between">
                          <div className="flex items-center gap-4">
                             <div className="flex -space-x-2">
                                <img src={selectedMatch.team_a_logo} className="h-10 w-10 object-contain rounded-lg bg-white/10 p-1.5" />
                                <img src={selectedMatch.team_b_logo} className="h-10 w-10 object-contain rounded-lg bg-white/10 p-1.5" />
                             </div>
                             <div className="space-y-0.5">
                                <p className="text-[10px] font-black uppercase italic tracking-tighter text-white">{selectedMatch.team_a} VS {selectedMatch.team_b}</p>
                                <Badge className="bg-primary/20 text-primary text-[7px] font-black border-none h-4 px-1">{selectedMatch.status}</Badge>
                             </div>
                          </div>
                          <Button variant="ghost" size="sm" onClick={() => setSelectedMatch(null)} className="text-[8px] font-black text-white/30 hover:text-red-400">TROCAR</Button>
                       </div>

                       <div className="grid grid-cols-1 gap-5">
                          <div className="space-y-2">
                             <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40 ml-1">MERCADO</Label>
                             <div className="relative group">
                                <TrendingUp className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                                <Input 
                                   placeholder="Ex: Resultado Final, Over 2.5..." 
                                   value={market}
                                   onChange={(e) => setMarket(e.target.value)}
                                   className="h-14 bg-white/5 border-white/5 pl-12 rounded-2xl text-xs font-bold"
                                />
                             </div>
                          </div>

                          <div className="space-y-2">
                             <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40 ml-1">SUA ESCOLHA</Label>
                             <div className="relative group">
                                <Check className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                                <Input 
                                   placeholder="Ex: Casa, Over 2.5, Sim..." 
                                   value={pick}
                                   onChange={(e) => setPick(e.target.value)}
                                   className="h-14 bg-white/5 border-white/5 pl-12 rounded-2xl text-xs font-bold"
                                />
                             </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2">
                                <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40 ml-1">ODDS</Label>
                                <div className="relative">
                                   <Target className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                                   <Input 
                                      type="number" 
                                      step="0.01" 
                                      placeholder="1.95" 
                                      value={odds}
                                      onChange={(e) => setOdds(e.target.value)}
                                      className="h-14 bg-white/5 border-white/5 pl-12 rounded-2xl text-xs font-bold"
                                   />
                                </div>
                             </div>
                             <div className="space-y-2">
                                <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40 ml-1">STAKE (R$)</Label>
                                <div className="relative">
                                   <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                                   <Input 
                                      type="number" 
                                      placeholder="100.00" 
                                      value={stake}
                                      onChange={(e) => setStake(e.target.value)}
                                      className="h-14 bg-white/5 border-white/5 pl-12 rounded-2xl text-xs font-bold text-primary"
                                   />
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                 )}

                 {error && (
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-500 text-[10px] font-bold animate-in shake-1 duration-300">
                       <AlertCircle size={14} />
                       {error}
                    </div>
                 )}
              </>
           )}
        </div>

        {!success && (
          <DialogFooter className="p-8 border-t border-white/5 bg-white/[0.02]">
             <Button 
                variant="ghost" 
                onClick={() => setOpen(false)}
                className="text-[10px] font-black uppercase tracking-widest text-white/40"
             >
                CANCELAR
             </Button>
             <Button 
                onClick={handleSubmit}
                disabled={loading || !selectedMatch}
                className="h-14 px-10 rounded-2xl bg-primary text-primary-foreground font-black uppercase tracking-widest kinetic-glow-primary shadow-xl min-w-[180px]"
             >
                {loading ? <Loader2 className="animate-spin" size={20} /> : "CONFIRMAR ENTRADA"}
             </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
