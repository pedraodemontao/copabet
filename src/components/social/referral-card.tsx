"use client";

import { Users, Copy, Check, Gift } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

interface ReferralCardProps {
  referralCode: string;
  friendsJoined: number;
  targetFriends?: number;
}

export function ReferralCard({ referralCode, friendsJoined, targetFriends = 3 }: ReferralCardProps) {
  const [copied, setCopied] = useState(false);
  const progress = (friendsJoined / targetFriends) * 100;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-[2.5rem] kinetic-glass border border-primary/20 p-10 relative overflow-hidden group">
      {/* Visual Accent */}
      <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform duration-700">
         <Gift size={80} className="text-primary" />
      </div>

      <div className="relative z-10 space-y-8">
        <div className="space-y-2">
           <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-[10px] font-black uppercase tracking-widest w-fit">
              Ganhe 7 Dias PRO
           </div>
           <h3 className="text-3xl font-black uppercase tracking-tighter">Convide seus Amigos</h3>
           <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest max-w-sm">
              A cada {targetFriends} amigos que se registrarem com seu código, você ganha 1 semana de acesso total grátis.
           </p>
        </div>

        {/* Progress Section */}
        <div className="space-y-4">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                 <Users size={16} className="text-primary" />
                 <span className="text-xs font-black uppercase tracking-widest">{friendsJoined} de {targetFriends} amigos</span>
              </div>
              <span className="text-xs font-black text-primary">{Math.round(progress)}%</span>
           </div>
           <Progress value={progress} className="h-3" />
        </div>

        {/* Copy Code Section */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
           <div className="flex-1 w-full p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between group/code">
              <div>
                 <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mb-1">Seu Código</p>
                 <p className="text-xl font-black tracking-widest text-white selection:bg-primary selection:text-primary-foreground">{referralCode}</p>
              </div>
              <button 
                onClick={copyToClipboard}
                className={cn(
                  "h-10 w-10 rounded-xl flex items-center justify-center transition-all",
                  copied ? "bg-primary text-primary-foreground" : "bg-white/10 text-white hover:bg-white/20"
                )}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
           </div>
           
           <button className="w-full sm:w-auto px-8 py-5 rounded-2xl bg-primary text-primary-foreground font-black uppercase tracking-widest text-xs kinetic-glow-primary hover:scale-105 active:scale-95 transition-all">
              Compartilhar Agora
           </button>
        </div>
      </div>
    </div>
  );
}
