"use client";

import { HelpCircle } from "lucide-react";

export default function SupportPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-700">
      <div className="flex items-center gap-6">
        <div className="h-16 w-16 rounded-2xl kinetic-glass flex items-center justify-center text-primary kinetic-glow-primary">
          <HelpCircle size={32} />
        </div>
        <div>
          <h1 className="font-display text-4xl font-black uppercase tracking-tighter">SUPORTE & FAQ</h1>
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-1">Estamos aqui para ajudar você a dominar a arena</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-[2rem] kinetic-glass p-8 border border-white/5 flex flex-col justify-between">
           <h4 className="font-bold">Como funciona a precisão da IA?</h4>
           <p className="text-sm text-muted-foreground mt-2">Nossa IA utiliza modelos de deep learning treinados com mais de 10 anos de dados históricos.</p>
        </div>
        <div className="rounded-[2rem] kinetic-glass p-8 border border-white/5 flex flex-col justify-between">
           <h4 className="font-bold">O que é o Ranking de Elite?</h4>
           <p className="text-sm text-muted-foreground mt-2">É o nosso ecossistema competitivo onde os melhores apostadores ganham prêmios reais semanais.</p>
        </div>
      </div>
    </div>
  );
}
