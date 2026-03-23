"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Sparkles, Trophy, Target, Zap } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const events = [
  {
    id: "brasileirao",
    title: "CAMPEONATO",
    subtitle: "BRASILEIRO",
    tag: "CAMPEONATO EM DESTAQUE",
    info: "SÉRIE A • 2024",
    description: "A elite do futebol nacional com cobertura completa e análises IA em tempo real. Acompanhe cada rodada com insights exclusivos do nosso motor neuronal.",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2000",
    color: "text-primary",
  },
  {
    id: "copa-do-brasil",
    title: "COPA DO",
    subtitle: "BRASIL",
    tag: "O MATA-MATA MAIS DESEJADO",
    info: "EDIÇÃO 2024",
    description: "Emoção a cada jogo. Nossa IA rastreia cada zebra e oportunidade de valor neste torneio imprevisível e apaixonante.",
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=2000",
    color: "text-secondary",
  },
  {
    id: "libertadores",
    title: "GLÓRIA",
    subtitle: "ETERNA",
    tag: "LIBERTADORES",
    info: "FASE DE GRUPOS",
    description: "O continente em busca do topo. Análises táticas detalhadas das maiores rivalidades da América do Sul processadas por nossa rede neural.",
    image: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=2000",
    color: "text-white",
  },
  {
    id: "copa-do-mundo",
    title: "COPA DO",
    subtitle: "MUNDO",
    tag: "O MAIOR ESPETÁCULO",
    info: "FIFA WORLD CUP",
    description: "Estatísticas de performance e sinais de valor para os maiores confrontos entre seleções de todo o planeta.",
    image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=2000",
    color: "text-primary",
  }
];

export function EventHero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % events.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const event = events[current];

  return (
    <section className="relative overflow-hidden rounded-[3rem] bg-sidebar min-h-[500px] border border-white/5 shadow-2xl group">
      {/* Background Image with Overlay */}
      {events.map((ev, idx) => (
        <div 
           key={ev.id}
           className={cn(
             "absolute inset-0 bg-cover bg-center transition-all duration-1000",
             idx === current ? "opacity-100 scale-100" : "opacity-0 scale-105"
           )} 
           style={{ backgroundImage: `url('${ev.image}')` }} 
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
      
      <div className="relative z-10 h-full flex flex-col justify-center p-12 lg:px-20 space-y-8 max-w-2xl animate-in fade-in slide-in-from-left-8 duration-700">
        <div className="flex items-center gap-3">
           <Badge className="bg-primary text-primary-foreground font-black text-[10px] tracking-[0.2em] px-4 py-1.5 rounded-full kinetic-glow-primary border-none">
              {event.tag}
           </Badge>
           <span className="text-[10px] font-black text-white/50 uppercase tracking-widest">{event.info}</span>
        </div>

        <h2 className="font-display text-6xl lg:text-8xl font-black italic uppercase tracking-tighter leading-none text-white drop-shadow-2xl">
          {event.title} <br/>
          <span className={cn("italic", event.color)}>{event.subtitle}</span>
        </h2>

        <p className="text-sm font-bold text-white/70 leading-relaxed uppercase tracking-widest min-h-[60px]">
          {event.description}
        </p>

        <div className="flex flex-wrap items-center gap-6">
           <Link href="/dashboard/live">
              <button className="h-16 px-10 rounded-2xl bg-primary text-primary-foreground font-black uppercase tracking-[0.2em] text-[10px] hover:scale-110 active:scale-95 transition-all kinetic-glow-primary flex items-center gap-3">
                 Explorar Rodada <ChevronRight size={18} />
              </button>
           </Link>
           <Link href="/dashboard/predictions">
              <button className="h-16 px-10 rounded-2xl bg-white/5 border border-white/10 text-white font-black uppercase tracking-[0.2em] text-[10px] hover:bg-white/10 transition-all">
                 Ver Sinais IA
              </button>
           </Link>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-10 right-10 z-20 flex gap-3">
         {events.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrent(i)}
              className={cn(
                "h-1.5 rounded-full transition-all", 
                i === current ? "w-12 bg-primary kinetic-glow-primary" : "w-4 bg-white/20 hover:bg-white/40"
              )} 
            />
         ))}
      </div>
    </section>
  );
}
