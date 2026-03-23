interface StatPill {
  icon: string;
  value: string;
  label: string;
  color: string;
}

export function SocialProofBar({ stats }: { stats: { total: number; finished: number; classicos: number; accuracy?: number } }) {
  const pills: StatPill[] = [
    { icon: "🎯", value: stats.accuracy ? `${stats.accuracy}%` : "75%", label: "Acerto IA", color: "text-bb-green" },
    { icon: "⚽", value: String(stats.total), label: "Jogos", color: "text-[#00d4ff]" },
    { icon: "✅", value: String(stats.finished), label: "Encerrados", color: "text-bb-gold" },
    { icon: "🔥", value: String(stats.classicos), label: "Classicos", color: "text-[#ff6b35]" },
  ];

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {pills.map((s, i) => (
        <div
          key={i}
          className="flex-none min-w-[90px] rounded-lg bg-gradient-to-br from-[#131620] to-[#0c0e14] border border-white/[0.04] px-3 py-2 text-center"
        >
          <div className="text-xs">{s.icon}</div>
          <div className={`text-sm font-black font-heading tabular-nums ${s.color}`}>
            {s.value}
          </div>
          <div className="text-[8px] text-[#333640] uppercase tracking-wider">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}
