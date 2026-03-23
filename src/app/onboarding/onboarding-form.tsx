"use client";

import { useState } from "react";
import { User, Trophy, Shield, Zap, Sparkles, ChevronRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { completeOnboarding } from "./actions";

type Step = 1 | 2 | 3;

export function OnboardingForm({ initialEmail }: { initialEmail: string }) {
  const [step, setStep] = useState<Step>(1);
  const [name, setName] = useState("");
  const [favoriteTeam, setFavoriteTeam] = useState("");
  const [experience, setExperience] = useState("BEGINNER");
  const [risk, setRisk] = useState("MODERATE");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleComplete = async () => {
    if (!name) return;
    setIsSubmitting(true);
    try {
      const result = await completeOnboarding({
        name,
        favoriteTeam,
        experienceLevel: experience,
        riskProfile: risk,
      });
      if (result?.success) {
        router.push("/dashboard");
      } else {
        alert(result?.error || "Erro ao salvar perfil");
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error(error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 sm:p-12 overflow-hidden relative">
      {/* Background Cinematic FX */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?q=80&w=2000')] bg-cover bg-center opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/90 to-primary/5" />
      
      <div className="relative z-10 w-full max-w-2xl animate-in fade-in zoom-in duration-1000">
        <div className="p-10 lg:p-14 rounded-[3.5rem] bg-[#0a0a0b]/80 backdrop-blur-3xl border border-white/5 shadow-3xl space-y-12">
          
          {/* Header & Steps Indicator */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary kinetic-glow-primary">
                KINETIC ONBOARDING
              </span>
              <div className="flex gap-2">
                {[1, 2, 3].map((s) => (
                  <div 
                    key={s} 
                    className={cn(
                      "h-1.5 w-6 rounded-full transition-all duration-500",
                      step === s ? "bg-primary w-12" : "bg-white/10"
                    )}
                  />
                ))}
              </div>
            </div>
            
            <h1 className="font-display text-4xl lg:text-5xl font-black uppercase italic tracking-tighter leading-none">
              {step === 1 ? "BEM-VINDO À ARENA" : step === 2 ? "SEU ESTILO" : "GESTÃO DE BANCA"}
            </h1>
          </div>

          <div className="min-h-[300px] flex items-center">
            {step === 1 && (
              <div className="w-full space-y-8 animate-in slide-in-from-right-8 duration-500">
                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Como devemos te chamar?</Label>
                  <div className="relative">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                    <Input 
                      placeholder="NOME COMPLETO" 
                      className="h-16 pl-14 pr-6 rounded-2xl bg-white/5 border-white/10 font-bold focus:border-primary/50 transition-all text-white"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Para qual time você torce?</Label>
                  <div className="relative">
                    <Trophy className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                    <Input 
                      placeholder="TIME DO CORAÇÃO" 
                      className="h-16 pl-14 pr-6 rounded-2xl bg-white/5 border-white/10 font-bold focus:border-primary/50 transition-all text-white"
                      value={favoriteTeam}
                      onChange={(e) => setFavoriteTeam(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="w-full space-y-6 animate-in slide-in-from-right-8 duration-500">
                <p className="text-xs font-bold text-white/50 uppercase tracking-widest leading-relaxed mb-4">
                  Selecione seu nível de experiência com análise esportiva para personalizarmos sua IA.
                </p>
                <div className="grid grid-cols-1 gap-4">
                  <OptionCard 
                    active={experience === 'BEGINNER'} 
                    onClick={() => setExperience('BEGINNER')}
                    title="INICIANTE" 
                    desc="Estou começando agora nas análises." 
                    icon={Zap}
                  />
                  <OptionCard 
                    active={experience === 'INTERMEDIATE'} 
                    onClick={() => setExperience('INTERMEDIATE')}
                    title="INTERMEDIÁRIO" 
                    desc="Já tenho conhecimento do mercado." 
                    icon={Shield}
                  />
                  <OptionCard 
                    active={experience === 'ADVANCED'} 
                    onClick={() => setExperience('ADVANCED')}
                    title="AVANÇADO" 
                    desc="Sou profissional em dados esportivos." 
                    icon={Sparkles}
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="w-full space-y-6 animate-in slide-in-from-right-8 duration-500">
                <p className="text-xs font-bold text-white/50 uppercase tracking-widest leading-relaxed mb-4">
                  Como você lida com os sinais da IA? Isso influenciará as notificações.
                </p>
                <div className="grid grid-cols-1 gap-4">
                  <OptionCard 
                    active={risk === 'CONSERVATIVE'} 
                    onClick={() => setRisk('CONSERVATIVE')}
                    title="CONSERVADOR" 
                    desc="Prefiro odds menores com maior segurança." 
                    icon={Shield}
                  />
                  <OptionCard 
                    active={risk === 'MODERATE'} 
                    onClick={() => setRisk('MODERATE')}
                    title="MODERADO" 
                    desc="Equilíbrio entre lucro e probabilidade." 
                    icon={Zap}
                  />
                  <OptionCard 
                    active={risk === 'AGGRESSIVE'} 
                    onClick={() => setRisk('AGGRESSIVE')}
                    title="AGRESSIVO" 
                    desc="Focado em zebras e multiplicadores altos." 
                    icon={Trophy}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="pt-8 flex justify-between items-center gap-6">
            {step > 1 ? (
              <button 
                onClick={() => setStep((s) => (s - 1) as Step)}
                className="text-[10px] font-black uppercase tracking-widest text-white/20 hover:text-white transition-colors"
                disabled={isSubmitting}
              >
                Voltar
              </button>
            ) : <div />}
            
            <Button 
              disabled={isSubmitting || (step === 1 && !name)}
              className="h-16 px-10 rounded-2xl bg-primary text-primary-foreground font-black uppercase tracking-widest kinetic-glow-primary shadow-2xl flex items-center gap-3 active:scale-95 transition-all"
              onClick={() => {
                if (step < 3) setStep((s) => (s + 1) as Step);
                else handleComplete();
              }}
            >
              {isSubmitting ? "FINALIZANDO..." : step === 3 ? "CONSTRUIR PERFIL" : "CONTINUAR"}
              {step < 3 && <ChevronRight size={18} />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function OptionCard({ title, desc, icon: Icon, active, onClick }: { title: string, desc: string, icon: any, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "p-6 rounded-2xl border flex items-center gap-5 transition-all duration-300 text-left group",
        active ? "bg-primary/20 border-primary/40 ring-1 ring-primary/20" : "bg-white/5 border-white/5 hover:border-white/10"
      )}
    >
      <div className={cn(
        "h-12 w-12 rounded-xl flex items-center justify-center transition-all",
        active ? "bg-primary text-primary-foreground kinetic-glow-primary" : "bg-white/5 text-muted-foreground group-hover:bg-white/10"
      )}>
        <Icon size={20} />
      </div>
      <div className="flex-1">
        <h4 className={cn("text-xs font-black uppercase tracking-widest", active ? "text-primary" : "text-white")}>{title}</h4>
        <p className="text-[10px] font-bold text-white/30 uppercase tracking-tight line-clamp-1">{desc}</p>
      </div>
      {active && <Check size={20} className="text-primary animate-in zoom-in" />}
    </button>
  );
}
