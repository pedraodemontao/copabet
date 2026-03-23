import { createClient } from "@/lib/supabase/server";
import { ShieldCheck, Target, Zap, TrendingUp, Trophy, Star, ChevronRight } from "lucide-react";
import { Progress } from "../../../components/ui/progress";

interface Challenge {
  id: string;
  user_id: string;
  title: string;
  description: string;
  target: number;
  progress: number;
  reward_amount: number;
  completed: boolean;
  challenge_type: string;
  created_at: string;
}

async function getChallenges() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return [];

  // Find internal user ID
  const { data: userData } = await supabase
    .from("users")
    .select("id")
    .eq("supabase_id", user.id)
    .single();

  if (!userData) return [];

  const { data, error } = await supabase
    .from("challenges")
    .select("*")
    .eq("user_id", userData.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching challenges:", error);
    return [];
  }

  return data;
}

export default async function ChallengesPage() {
  const challenges = await getChallenges() as any[];

  const completedCount = challenges.filter((c: any) => c.completed).length;
  const totalRewards = challenges.reduce((acc: number, c: any) => acc + (c.completed ? Number(c.reward_amount) : 0), 0);

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary kinetic-glow-primary">
              <ShieldCheck size={24} />
            </div>
            <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">Missões de Elite</span>
          </div>
          <h1 className="font-display text-5xl font-black uppercase tracking-tighter">DESAFIOS</h1>
          <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mt-2">
             Supere seus limites e ganhe recompensas exclusivas na plataforma
          </p>
        </div>

        <div className="flex gap-4">
           <div className="px-8 py-5 rounded-[2rem] kinetic-glass border border-white/5 text-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Completos</p>
              <p className="text-2xl font-black text-white">{completedCount} / {challenges.length}</p>
           </div>
           <div className="px-8 py-5 rounded-[2rem] kinetic-glass border border-white/5 text-center">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Total Recebido</p>
              <p className="text-2xl font-black text-secondary kinetic-glow-secondary">R$ {totalRewards.toFixed(2)}</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {challenges.length > 0 ? (
          challenges.map((challenge: Challenge) => (
            <div key={challenge.id} className={`group relative rounded-[2.5rem] kinetic-glass border transition-all duration-700 overflow-hidden ${
               challenge.completed ? "border-primary/40" : "border-white/5 hover:border-white/20"
            }`}>
               {/* Background Glow */}
               <div className={`absolute top-0 right-0 w-48 h-48 rounded-full blur-[80px] -mr-20 -mt-20 transition-all duration-700 opacity-20 ${
                  challenge.completed ? "bg-primary" : "bg-white/5 group-hover:bg-primary/20"
               }`} />

               <div className="p-10 space-y-8 relative z-10">
                  <div className="flex items-center justify-between">
                     <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                        challenge.completed ? "bg-primary/10 text-primary border-primary/20" : "bg-white/5 text-muted-foreground border-white/10"
                     }`}>
                        {challenge.challenge_type}
                     </div>
                     {challenge.completed && (
                        <div className="flex items-center gap-2 text-secondary kinetic-glow-secondary">
                           <Trophy size={16} />
                           <span className="text-[10px] font-black uppercase tracking-widest text-secondary">Reward Claimed</span>
                        </div>
                     )}
                  </div>

                  <div className="space-y-3">
                     <h3 className="text-2xl font-black uppercase tracking-tight leading-tight">{challenge.title}</h3>
                     <p className="text-sm text-muted-foreground leading-relaxed font-bold uppercase tracking-wide opacity-70">
                        {challenge.description}
                     </p>
                  </div>

                  <div className="space-y-4">
                     <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                        <span className="text-muted-foreground">Progresso</span>
                        <span className={challenge.completed ? "text-primary" : "text-white"}>
                           {challenge.progress} / {challenge.target}
                        </span>
                     </div>
                     <Progress value={(challenge.progress / challenge.target) * 100} className="h-2 rounded-full bg-white/5" />
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-white/5">
                     <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary kinetic-glow-secondary">
                           <Zap size={20} fill="currentColor" />
                        </div>
                        <div>
                           <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Recompensa</p>
                           <p className="text-lg font-black text-white">R$ {Number(challenge.reward_amount).toFixed(2)}</p>
                        </div>
                     </div>
                     
                     {!challenge.completed && (
                        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground group-hover:text-primary transition-colors cursor-default">
                           In Progress <ChevronRight size={14} />
                        </div>
                     )}
                  </div>
               </div>
            </div>
          ))
        ) : (
          <div className="col-span-full p-24 rounded-[3rem] border border-white/5 bg-sidebar/50 text-center flex flex-col items-center gap-8 group">
             <div className="h-24 w-24 rounded-[2rem] bg-white/5 flex items-center justify-center text-muted-foreground/30 relative overflow-hidden transition-all duration-700 group-hover:scale-110">
                <Target size={48} />
                <div className="absolute inset-0 bg-primary/5 blur-xl group-hover:opacity-100 opacity-0 transition-opacity" />
             </div>
             <div>
                <p className="text-muted-foreground italic uppercase tracking-widest font-black text-sm mb-2">Nenhum desafio ativo</p>
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest max-w-xs mx-auto">
                   Nossa IA está calculando novos marcos de performance para seu perfil. Volte em breve!
                </p>
             </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <ChallengeIntroCard icon={Star} title="Daily Quests" desc="Missões rápidas para manter sua consistência na arena." color="border-primary/20" />
         <ChallengeIntroCard icon={TrendingUp} title="Power Ups" desc="Aumente sua recompensa conforme sua taxa de acerto cresce." color="border-secondary/20" />
         <ChallengeIntroCard icon={Trophy} title="Hall of Fame" desc="Complete desafios lendários para entrar no ranking global." color="border-white/10" />
      </div>
    </div>
  );
}

function ChallengeIntroCard({ icon: Icon, title, desc, color }: { icon: React.ElementType, title: string, desc: string, color: string }) {
  return (
    <div className={`p-8 rounded-[2.5rem] kinetic-glass border ${color} space-y-4`}>
       <div className="h-12 w-12 rounded-2xl bg-white/5 flex items-center justify-center">
          <Icon size={24} className="text-muted-foreground" />
       </div>
       <h4 className="text-lg font-black uppercase tracking-tight">{title}</h4>
       <p className="text-xs text-muted-foreground leading-relaxed font-bold uppercase tracking-wide opacity-70">
          {desc}
       </p>
    </div>
  );
}
