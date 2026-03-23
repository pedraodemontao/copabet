"use client";

import { Check, Flame } from "lucide-react";
import { cn } from "@/lib/utils";

interface StreakBarProps {
  currentStreak: number;
  maxStreak?: number;
}

export function StreakBar({ currentStreak, maxStreak = 5 }: StreakBarProps) {
  // Normalize current streak to max
  const displayStreak = Math.min(currentStreak, maxStreak);

  return (
    <div className="rounded-[2rem] kinetic-glass border border-white/5 p-6 flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden relative group">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl -z-10" />

      <div className="flex items-center gap-4">
        <div className={cn(
          "h-12 w-12 rounded-2xl flex items-center justify-center transition-all duration-700",
          currentStreak > 0 ? "bg-primary text-primary-foreground kinetic-glow-primary scale-110" : "bg-white/5 text-muted-foreground"
        )}>
          <Flame size={24} fill={currentStreak > 0 ? "currentColor" : "none"} />
        </div>
        <div>
          <h4 className="text-sm font-black uppercase tracking-widest leading-none">Streak Bonus</h4>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">
            {currentStreak >= maxStreak ? "Bônus Desbloqueado: +R$ 100" : `${maxStreak - currentStreak} greens para o bônus`}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {Array.from({ length: maxStreak }).map((_, i) => (
          <div 
            key={i} 
            className={cn(
              "h-10 w-10 rounded-xl border flex items-center justify-center transition-all duration-500",
              i < displayStreak 
                ? "bg-primary/20 border-primary/40 text-primary kinetic-glow-primary shadow-[0_0_15px_rgba(156,255,147,0.3)]" 
                : "bg-white/5 border-white/5 text-muted-foreground/20"
            )}
          >
            {i < displayStreak ? <Check size={18} strokeWidth={4} /> : <span className="text-[10px] font-black">{i + 1}</span>}
          </div>
        ))}
        {currentStreak >= maxStreak && (
          <div className="flex items-center gap-2 ml-2 px-4 py-2 rounded-xl bg-secondary text-secondary-foreground font-black text-[10px] uppercase tracking-widest animate-bounce kinetic-glow-secondary">
             +R$ 100
          </div>
        )}
      </div>
    </div>
  );
}
