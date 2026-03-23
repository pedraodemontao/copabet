import Image from "next/image";
import Link from "next/link";

interface LiveMatch {
  id: string;
  team_a: string;
  team_a_code: string;
  team_a_logo: string | null;
  team_b: string;
  team_b_code: string;
  team_b_logo: string | null;
  score_a: number | null;
  score_b: number | null;
  minute: number | null;
  round: number;
  is_classico: boolean;
}

export function LiveCarousel({ matches, basePath = "/dashboard" }: { matches: LiveMatch[]; basePath?: string }) {
  if (matches.length === 0) return null;

  return (
    <div className="mb-4">
      <div className="flex items-center gap-1.5 mb-2.5">
        <span className="bb-live-dot" />
        <span className="text-[10px] font-bold uppercase tracking-[2px] text-bb-green">
          Ao vivo agora
        </span>
      </div>
      <div className="flex gap-2.5 overflow-x-auto pb-1">
        {matches.map((m) => (
          <Link
            href={`${basePath}/match/${m.id}`}
            key={m.id}
            className="flex-none min-w-[240px] rounded-xl bg-gradient-to-br from-[#131620] to-[#0c0e14] border border-bb-green/[0.15] p-3.5 cursor-pointer relative overflow-hidden transition-all hover:shadow-[0_10px_30px_rgba(34,197,94,0.1)] hover:-translate-y-1 block"
          >
            {/* Top accent */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-bb-green to-[#00d4ff]" />

            {/* Status */}
            <div className="flex justify-between mb-2">
              <span className="flex items-center gap-1 text-[9px] text-bb-green font-bold">
                <span className="bb-live-dot" />
                {m.minute ? `${m.minute}'` : "AO VIVO"}
              </span>
              <span className="text-[9px] text-[#333640]">R{m.round}</span>
            </div>

            {/* Teams + Score */}
            <div className="flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                {m.team_a_logo ? (
                  <Image src={m.team_a_logo} alt={m.team_a_code} width={28} height={28} />
                ) : (
                  <span className="text-xl">⚽</span>
                )}
                <span className="text-[13px] font-bold text-[#e0e0e0]">{m.team_a_code}</span>
              </div>

              <div className="text-xl font-black font-heading tabular-nums tracking-wider text-white">
                {m.score_a ?? 0}
                <span className="text-[#1a1d25] mx-0.5">:</span>
                {m.score_b ?? 0}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[13px] font-bold text-[#e0e0e0]">{m.team_b_code}</span>
                {m.team_b_logo ? (
                  <Image src={m.team_b_logo} alt={m.team_b_code} width={28} height={28} />
                ) : (
                  <span className="text-xl">⚽</span>
                )}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-2.5 text-center">
              <span className="text-[9px] text-bb-green font-semibold uppercase tracking-[1.5px]">
                Entrar →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
