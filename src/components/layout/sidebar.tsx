"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  Tv, 
  Ticket, 
  Zap, 
  Trophy, 
  Search,
  Settings, 
  HelpCircle,
  Menu,
  X,
  Sparkles,
  LayoutGrid
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: Home, label: "INÍCIO", href: "/dashboard" },
  { icon: Tv, label: "AO VIVO", href: "/dashboard/live" },
  { icon: Ticket, label: "MINHAS APOSTAS", href: "/dashboard/bets" },
  { icon: Zap, label: "BET IA", href: "/dashboard/predictions" },
  { icon: Trophy, label: "RANKING PIX", href: "/dashboard/ranking" },
  { icon: LayoutGrid, label: "DESAFIOS", href: "/dashboard/challenges" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[0_0_30px_rgba(34,197,94,0.3)] lg:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Container */}
      <aside className={cn(
        "fixed left-0 top-0 z-40 h-screen w-72 border-r border-white/[0.03] bg-[#0a0a0b] transition-transform duration-500 ease-in-out lg:translate-x-0",
        !isOpen && "-translate-x-full"
      )}>
        <div className="flex h-full flex-col px-6 py-10">
          
          {/* Logo KINETIC */}
          <div className="mb-12 px-2">
            <h1 className="font-display text-4xl font-black italic tracking-tighter text-white">
              KINETIC<span className="text-primary">.</span>
            </h1>
          </div>

          {/* User Status Card - PRO */}
          <div className="mb-10 p-4 rounded-3xl bg-white/[0.03] border border-white/[0.05] flex items-center gap-4 group hover:bg-white/[0.05] transition-all cursor-pointer">
             <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                <LayoutGrid className="text-white" size={20} />
             </div>
             <div className="flex-1 overflow-hidden">
                <p className="text-[10px] font-black uppercase tracking-widest text-white">Conta Pro</p>
                <p className="text-[9px] font-bold text-muted-foreground truncate uppercase opacity-50">Curador Nível 42</p>
             </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-3 overflow-y-auto pr-2 custom-scrollbar">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-4 rounded-2xl px-5 py-4 text-[10px] font-black tracking-[0.2em] uppercase transition-all duration-300 group",
                    isActive 
                      ? "bg-primary/10 text-primary kinetic-glow-primary border border-primary/20" 
                      : "text-muted-foreground hover:text-white hover:bg-white/[0.03]"
                  )}
                >
                  <item.icon size={18} className={cn("transition-transform group-hover:scale-110", isActive ? "text-primary" : "text-muted-foreground")} />
                  {item.label}
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-full blur-[2px]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Gerador IA - Purple Button */}
          <div className="mt-8 space-y-6 pt-6 border-t border-white/[0.05]">
            <button className="w-full h-14 rounded-2xl bg-[#8b5cf6] text-white flex items-center justify-center gap-3 font-black text-[10px] uppercase tracking-[0.15em] shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:scale-[1.03] active:scale-[0.98] transition-all group">
               <Sparkles size={16} className="animate-pulse" />
               Gerador de Sinais IA
            </button>

            {/* Bottom Nav */}
            <div className="space-y-1">
               <Link href="/dashboard/settings" className="flex items-center gap-4 px-5 py-3 text-[10px] font-black text-muted-foreground uppercase tracking-widest hover:text-white transition-colors group">
                  <Settings size={16} className="group-hover:rotate-45 transition-transform" />
                  CONFIGURAÇÕES
               </Link>
               <Link href="/dashboard/support" className="flex items-center gap-4 px-5 py-3 text-[10px] font-black text-muted-foreground uppercase tracking-widest hover:text-white transition-colors group">
                  <HelpCircle size={16} />
                  SUPORTE
               </Link>
            </div>
          </div>

        </div>
      </aside>
    </>
  );
}
