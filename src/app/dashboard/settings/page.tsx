import { createClient } from "@/lib/supabase/server";
import { Settings as SettingsIcon, User, Shield, CreditCard, Bell, Sparkles, UserRound, Mail, Calendar, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { logout } from "@/app/(auth)/actions";
import { ReferralCard } from "@/components/social/referral-card";

async function getUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: userData } = await supabase
    .from("users")
    .select("*")
    .eq("supabase_id", user.id)
    .single();

  return userData;
}

export default async function SettingsPage() {
  const user = await getUser();

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="h-16 w-16 rounded-[1.5rem] kinetic-glass flex items-center justify-center text-muted-foreground">
            <SettingsIcon size={32} />
          </div>
          <div>
            <h1 className="font-display text-4xl font-black uppercase tracking-tighter">CONFIGURAÇÕES</h1>
            <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-1">Gerencie seu perfil de elite e preferências</p>
          </div>
        </div>
        
        <form action={logout}>
          <Button variant="outline" className="h-14 px-8 rounded-2xl border-white/5 bg-white/5 hover:bg-white/10 font-black uppercase tracking-widest text-xs transition-all">
            <LogOut size={16} className="mr-2" /> Sair da Arena
          </Button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Sidebar Settings Navigation */}
        <div className="space-y-2">
           <SettingsNavButton icon={User} label="Perfil Público" active />
           <SettingsNavButton icon={Shield} label="Segurança" />
           <SettingsNavButton icon={CreditCard} label="Assinatura" />
           <SettingsNavButton icon={Bell} label="Notificações" />
        </div>

        {/* Settings Content */}
        <div className="md:col-span-2 space-y-8">
           <div className="rounded-[2.5rem] kinetic-glass p-10 border border-white/5 space-y-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-10 opacity-5">
                 <Sparkles size={120} />
              </div>

              {/* User Identity Section */}
              <div className="relative z-10 flex flex-col items-center sm:flex-row sm:items-start gap-8">
                 <Avatar className="h-32 w-32 border-4 border-white/5 kinetic-glow-primary">
                    <AvatarImage src={user.avatar_url} />
                    <AvatarFallback className="bg-white/10 font-black text-2xl">
                       {user.name?.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                 </Avatar>
                 <div className="flex-1 text-center sm:text-left space-y-2">
                    <h3 className="text-3xl font-black uppercase tracking-tighter">{user.name}</h3>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-4">
                       <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20">
                          Plano: {user.plan}
                       </span>
                       <span className="px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-widest border border-secondary/20">
                          Streak: {user.streak_count} dias
                       </span>
                    </div>
                 </div>
              </div>

              <div className="w-full h-px bg-white/5" />

              {/* Form Fields Simulation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                 <SettingField label="Nome Completo" value={user.name} icon={UserRound} />
                 <SettingField label="E-mail de Cadastro" value={user.email} icon={Mail} />
                 <SettingField label="Perfil de Risco" value={user.risk_profile} icon={Sparkles} />
                 <SettingField label="Início da Jornada" value={new Date(user.created_at).toLocaleDateString()} icon={Calendar} />
              </div>

              <div className="pt-4 flex justify-end">
                 <Button className="h-14 px-10 rounded-2xl bg-primary text-primary-foreground font-black uppercase tracking-widest shadow-lg hover:scale(105) active:scale(95) transition-all kinetic-glow-primary">
                    Salvar Alterações
                 </Button>
              </div>
           </div>

            {/* Referral System - Key for viral growth */}
            <ReferralCard 
               referralCode={user.referral_code || `COPA${user.id.slice(0, 4).toUpperCase()}`} 
               friendsJoined={user.friends_joined || 0} 
               targetFriends={3}
            />

            {/* Pro Plan CTA for Free Users */}
            {user.plan === 'FREE' && (
               <div className="rounded-[2rem] bg-secondary/10 border border-secondary/20 p-8 flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                     <div className="h-12 w-12 rounded-2xl bg-secondary flex items-center justify-center text-secondary-foreground kinetic-glow-secondary flex-shrink-0">
                        <Sparkles size={24} />
                     </div>
                     <div>
                        <h4 className="text-sm font-black uppercase tracking-tighter">Upgrade para PRO</h4>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Acesso total a todos os palpites</p>
                     </div>
                  </div>
                  <Button className="h-10 px-6 rounded-xl border-secondary text-secondary text-[10px] font-black uppercase tracking-widest hover:bg-secondary hover:text-secondary-foreground transition-all">
                     Assinar
                  </Button>
               </div>
            )}
        </div>
      </div>
    </div>
  );
}

function SettingsNavButton({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
  return (
    <button className={`w-full h-16 flex items-center gap-4 px-6 rounded-2xl transition-all font-black uppercase tracking-widest text-[11px] ${
       active ? "bg-white/10 text-primary kinetic-glow-primary" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
    }`}>
       <Icon size={20} />
       {label}
    </button>
  );
}

function SettingField({ label, value, icon: Icon }: { label: string, value: string, icon: any }) {
  return (
    <div className="space-y-2 group">
       <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1 group-hover:text-primary transition-colors">
          {label}
       </label>
       <div className="h-14 relative">
          <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <div className="h-full w-full flex items-center pl-12 pr-4 rounded-2xl bg-white/5 border border-white/5 font-bold text-sm">
             {value}
          </div>
       </div>
    </div>
  );
}
