interface MatchEvent {
  time: { elapsed: number; extra: number | null };
  team: { id: number; name: string; logo: string };
  player: { id: number; name: string };
  assist: { id: number | null; name: string | null };
  type: string;
  detail: string;
  comments: string | null;
}

const EVENT_ICONS: Record<string, string> = {
  Goal: "⚽",
  "Own Goal": "⚽",
  "Penalty": "⚽",
  "Missed Penalty": "❌",
  Card: "🟨",
  subst: "🔄",
  Var: "📺",
};

function getIcon(type: string, detail: string) {
  if (type === "Card" && detail === "Red Card") return "🟥";
  if (type === "Card" && detail === "Yellow Card") return "🟨";
  if (detail === "Penalty") return "⚽ (P)";
  return EVENT_ICONS[type] || "•";
}

export function MatchEvents({
  events,
  teamAName,
}: {
  events: MatchEvent[];
  teamAName: string;
}) {
  if (!events || events.length === 0) {
    return (
      <div className="text-center text-[11px] text-[#333640] py-6">
        Nenhum evento registrado.
      </div>
    );
  }

  // Filter to meaningful events only
  const filtered = events.filter(
    (e) => e.type === "Goal" || e.type === "Card" || e.type === "subst" || e.type === "Var"
  );

  return (
    <div className="space-y-1">
      {filtered.map((event, i) => {
        const isHome = event.team.name.toLowerCase().includes(teamAName.substring(0, 4).toLowerCase());
        const icon = getIcon(event.type, event.detail);
        const minute = event.time.extra
          ? `${event.time.elapsed}+${event.time.extra}'`
          : `${event.time.elapsed}'`;

        return (
          <div
            key={i}
            className={`flex items-center gap-2 py-1.5 text-[11px] ${
              isHome ? "flex-row" : "flex-row-reverse"
            }`}
          >
            <div className={`flex-1 ${isHome ? "text-left" : "text-right"}`}>
              <span className="text-[#e0e0e0] font-medium">
                {event.player.name}
              </span>
              {event.type === "subst" && event.assist.name && (
                <span className="text-[#333640] text-[10px]">
                  {" "}← {event.assist.name}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 px-2 shrink-0">
              <span className="text-xs">{icon}</span>
              <span className="text-[10px] font-bold text-[#5a5f6b] tabular-nums font-heading">
                {minute}
              </span>
            </div>
            <div className="flex-1" />
          </div>
        );
      })}
    </div>
  );
}
