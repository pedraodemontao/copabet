"use client";

import { useState } from "react";
import Link from "next/link";
import { login, signInWithGoogle, signInWithApple } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Zap, ShieldCheck, Mail, Lock } from "lucide-react";

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await login(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="rounded-[2.5rem] kinetic-glass p-8 md:p-12 border border-white/5 shadow-2xl">
      <div className="space-y-8 text-center mb-10">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary kinetic-glow-primary">
            <Zap size={32} fill="currentColor" />
          </div>
        </div>
        <div>
          <h1 className="font-display text-4xl font-black uppercase tracking-tighter">
            SaaS <span className="text-primary kinetic-glow-primary">COPA</span>
          </h1>
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-2">
            Plataforma de Elite para Apostadores
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <form action={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">E-mail</Label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="exemplo@email.com"
                required
                className="h-14 pl-12 rounded-2xl bg-white/5 border-white/5 focus:border-primary/50 focus:ring-primary/20 transition-all font-bold"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Senha</Label>
              <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-primary hover:opacity-80">Esqueceu?</Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="********"
                required
                className="h-14 pl-12 rounded-2xl bg-white/5 border-white/5 focus:border-primary/50 focus:ring-primary/20 transition-all font-bold"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 flex items-center gap-2 text-destructive text-xs font-bold animate-in slide-in-from-top-2">
              <ShieldCheck size={16} /> {error}
            </div>
          )}

          <Button type="submit" className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-black uppercase tracking-widest shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all kinetic-glow-primary" disabled={loading}>
            {loading ? "Processando..." : "Entrar na Arena"}
          </Button>
        </form>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <Separator className="w-full bg-white/5" />
          </div>
          <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
            <span className="bg-[#111112] px-4 text-muted-foreground">Ou Conecte-se com</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <form action={signInWithGoogle}>
            <Button type="submit" variant="outline" className="w-full h-14 rounded-2xl bg-white/5 border-white/5 hover:bg-white/10 transition-all font-bold text-xs uppercase tracking-widest">
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="currentColor" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="currentColor" opacity="0.8" />
              </svg>
              Google
            </Button>
          </form>

          <form action={signInWithApple}>
            <Button type="submit" variant="outline" className="w-full h-14 rounded-2xl bg-white/5 border-white/5 hover:bg-white/10 transition-all font-bold text-xs uppercase tracking-widest">
              <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              Apple
            </Button>
          </form>
        </div>

        <div className="pt-8 text-center">
          <p className="text-sm font-bold text-muted-foreground">
            Novo na plataforma?{" "}
            <Link href="/signup" className="text-primary kinetic-glow-primary hover:underline underline-offset-4">
              Crie sua Conta de Elite
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
