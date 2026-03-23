"use client";

import { Search, Bell, User, Plus } from "lucide-react";
import { BetDialog } from "@/app/dashboard/bets/bet-dialog";

interface TopbarProps {
  user: {
    name: string;
    plan: string;
  };
}

export function Topbar({ user }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-white/5 bg-background/50 px-6 backdrop-blur-md">
      {/* Logo Placeholder / Title */}
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">COPABET • KINETIC V3</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <BetDialog />
        
        <button className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-muted-foreground transition-all hover:bg-white/10 hover:text-foreground">
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
        </button>

        <div className="flex items-center gap-3 pl-4">
          <div className="text-right">
            <p className="text-sm font-medium text-foreground">{user.name}</p>
            <p className="text-xs text-muted-foreground">{user.plan} Plan</p>
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/20 transition-all hover:bg-primary/20 kinetic-glow-primary">
            <User size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
