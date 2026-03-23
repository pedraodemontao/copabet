"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface MatchCardProps {
  match: {
    id: string;
    team_a: string;
    team_a_code: string;
    team_a_logo: string | null;
    team_b: string;
    team_b_code: string;
    team_b_logo: string | null;
    score_a: number | null;
    score_b: number | null;
    status: string;
    minute: number | null;
    date: string;
    round: number;
    venue: string | null;
    is_classico: boolean;
    odds_json?: { home?: number; draw?: number; away?: number } | null;
    leagues?: { name: string; logo: string | null } | null;
  };
  basePath?: string;
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}

function formatTime(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

export function MatchCard({ match, basePath = "/dashboard" }: MatchCardProps) {
  const isLive = match.status === "LIVE" || match.status === "HALFTIME";
  const isFinished = match.status === "FINISHED";
  const isScheduled = match.status === "SCHEDULED";
  const odds = match.odds_json;

  return (
    <Link
      href={`${basePath}/match/${match.id}`}
      className={cn(
        "group relative block rounded-xl border bg-gradient-to-br from-[#131620] to-[#0c0e14] p-3.5 cursor-pointer transition-all duration-300",
        "hover:-translate-y-1 hover:scale-[1.02]",
        isLive
          ? "border-bb-green/20 hover:shadow-[0_10px_30px_rgba(34,197,94,0.1)]"
          : "border-white/[0.04] hover:shadow-[0_8px_24px_rgba(0,0,0,0.35)]",
        match.is_classico && "border-bb-gold/20"
      )}
    >
      {/* Live top accent bar */}
      {isLive && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-bb-green to-[#00d4ff] rounded-t-xl" />
      )}

      {/* Header: status + date */}
      <div className="flex justify-between items-center mb-3">
        {isLive ? (
          <span className="flex items-center gap-1.5 text-bb-green text-[9px] font-bold uppercase tracking-[1.5px]">
            <span className="bb-live-dot" />
            Ao vivo · {match.minute ? `${match.minute}'` : ""}
          </span>
        ) : (
          <span className="text-[10px] text-[#333640]">
            {formatDate(match.date)} · {formatTime(match.date)}
          </span>
        )}
        <div className="flex items-center gap-1.5">
          {match.is_classico && (
            <span className="text-[8px] font-bold uppercase tracking-wider text-bb-gold bg-bb-gold/10 px-2 py-0.5 rounded-full">
              Classico
            </span>
          )}
          <span className="text-[9px] text-[#333640]">R{match.round}</span>
        </div>
      </div>

      {/* Teams + Score */}
      <div className="flex items-center justify-between mb-3">
        {/* Team A */}
        <div className="flex-1 text-center">
          <div className="flex items-center justify-center h-[42px] mb-1.5">
            {match.team_a_logo ? (
              <Image
                src={match.team_a_logo}
                alt={match.team_a_code}
                width={42}
                height={42}
                className="object-contain"
              />
            ) : (
              <span className="text-3xl">⚽</span>
            )}
          </div>
          <div className="text-[11px] font-bold text-[#ddd]">{match.team_a_code}</div>
          <div className="text-[8px] text-[#333640] truncate px-1">{match.team_a}</div>
        </div>

        {/* Score */}
        {isLive || isFinished ? (
          <div className="min-w-[56px] text-center">
            <div
              className={cn(
                "text-2xl font-black font-heading tabular-nums tracking-wider",
                isLive ? "text-white" : "text-[#8a8f98]"
              )}
            >
              {match.score_a ?? 0}
              <span className="text-[#181b22] mx-0.5">:</span>
              {match.score_b ?? 0}
            </div>
            {isFinished && (
              <div className="text-[8px] text-[#333640] uppercase tracking-wider mt-0.5">
                Encerrado
              </div>
            )}
          </div>
        ) : (
          <div className="min-w-[36px] text-center">
            <div className="text-[11px] text-[#181b22] font-black">VS</div>
          </div>
        )}

        {/* Team B */}
        <div className="flex-1 text-center">
          <div className="flex items-center justify-center h-[42px] mb-1.5">
            {match.team_b_logo ? (
              <Image
                src={match.team_b_logo}
                alt={match.team_b_code}
                width={42}
                height={42}
                className="object-contain"
              />
            ) : (
              <span className="text-3xl">⚽</span>
            )}
          </div>
          <div className="text-[11px] font-bold text-[#ddd]">{match.team_b_code}</div>
          <div className="text-[8px] text-[#333640] truncate px-1">{match.team_b}</div>
        </div>
      </div>

      {/* Odds row */}
      {odds && (odds.home || odds.draw || odds.away) && (
        <div className="grid grid-cols-3 gap-1.5 mb-3">
          <OddPill label="1" value={odds.home} />
          <OddPill label="X" value={odds.draw} />
          <OddPill label="2" value={odds.away} />
        </div>
      )}

      {/* CTA */}
      <div className="text-center">
        <span
          className={cn(
            "inline-block text-[9px] font-semibold uppercase tracking-[1.5px] px-3.5 py-1.5 rounded-full transition-colors",
            isLive
              ? "bg-bb-green/[0.07] text-bb-green"
              : isFinished
                ? "bg-white/[0.02] text-[#333640]"
                : "bg-white/[0.02] text-[#333640] group-hover:text-primary group-hover:bg-primary/5"
          )}
        >
          {isLive
            ? "Entrar →"
            : isFinished
              ? "Ver resultado"
              : "Gerar aposta IA →"}
        </span>
      </div>
    </Link>
  );
}

function OddPill({ label, value }: { label: string; value?: number }) {
  if (!value) return null;
  return (
    <div className="flex items-center justify-between bg-white/[0.02] border border-white/[0.04] rounded-md px-2.5 py-1.5 hover:border-primary/30 hover:bg-primary/5 transition-all">
      <span className="text-[10px] text-[#5a5f6b] font-medium">{label}</span>
      <span className="text-xs font-heading font-bold tabular-nums text-[#e0e0e0]">
        {value.toFixed(2)}
      </span>
    </div>
  );
}
