"use client";

import { useState } from "react";
import { MessageSquare, Send, Sparkles, X, Minimize2, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function LiveAIChat({ matchName }: { matchName: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: `Olá! Sou o seu analista de elite para ${matchName}. O que você quer saber sobre as estatísticas ao vivo desse jogo? 🤔` }
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg: Message = { role: 'user', content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");

    // Simulate AI response
    setTimeout(() => {
      const aiMsg: Message = { 
        role: 'assistant', 
        content: "Analisando os dados em tempo real... O volume de ataques perigosos subiu 15% nos últimos 5 min. Recomendo ficar de olho no mercado de escanteios! 🚀" 
      };
      setMessages([...newMessages, aiMsg]);
    }, 1000);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-2xl kinetic-glow-primary hover:scale-110 active:scale-95 transition-all z-50 group"
      >
        <MessageSquare size={28} />
        <div className="absolute -top-1 -right-1 h-5 w-5 bg-secondary rounded-full border-2 border-background animate-bounce" />
      </button>
    );
  }

  return (
    <div className={cn(
      "fixed bottom-8 right-8 w-80 sm:w-96 rounded-[2rem] kinetic-glass border border-primary/20 shadow-2xl z-50 overflow-hidden flex flex-col transition-all duration-500",
      isMinimized ? "h-20" : "h-[500px]"
    )}>
      {/* Header */}
      <div className="p-5 border-b border-white/5 bg-primary/10 flex items-center justify-between">
         <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground">
               <Sparkles size={20} />
            </div>
            <div>
               <h4 className="text-sm font-black uppercase tracking-widest leading-none">IA Live Chat</h4>
               <p className="text-[8px] font-bold text-primary uppercase tracking-[0.2em] mt-1">Status: Analisando {matchName}</p>
            </div>
         </div>
         <div className="flex items-center gap-2">
            <button onClick={() => setIsMinimized(!isMinimized)} className="p-2 hover:bg-white/5 rounded-lg text-muted-foreground">
               {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
            </button>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/5 rounded-lg text-red-400">
               <X size={16} />
            </button>
         </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={cn(
                "max-w-[80%] p-4 rounded-2xl text-xs font-bold leading-relaxed",
                msg.role === 'user' 
                  ? "bg-white/5 ml-auto text-white border border-white/5" 
                  : "bg-primary/10 mr-auto text-primary border border-primary/20"
              )}>
                {msg.content}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-5 border-t border-white/5 bg-white/5">
            <div className="relative">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Pergunte sobre escanteios, gols..."
                className="w-full h-12 bg-background/50 border border-white/5 rounded-xl px-4 pr-12 text-xs font-bold focus:outline-none focus:border-primary/50 transition-all"
              />
              <button 
                onClick={handleSend}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg"
              >
                <Send size={14} />
              </button>
            </div>
            <p className="text-[8px] text-center text-muted-foreground mt-3 uppercase tracking-widest font-black">Respostas geradas por IA em tempo real</p>
          </div>
        </>
      )}
    </div>
  );
}
