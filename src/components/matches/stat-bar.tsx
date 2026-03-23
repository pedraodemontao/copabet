import { cn } from "@/lib/utils";

interface StatBarProps {
  label: string;
  valueA: number;
  valueB: number;
  unit?: string;
}

export function StatBar({ label, valueA, valueB, unit = "" }: StatBarProps) {
  const total = valueA + valueB || 1;
  const pctA = (valueA / total) * 100;

  return (
    <div className="mb-2.5">
      <div className="flex justify-between text-[11px] mb-1">
        <span className="font-bold text-bb-green tabular-nums">
          {valueA}{unit}
        </span>
        <span className="text-[9px] uppercase tracking-wider text-[#5a5f6b]">
          {label}
        </span>
        <span className="font-bold text-[#e0e0e0] tabular-nums">
          {valueB}{unit}
        </span>
      </div>
      <div className="flex h-[3px] gap-0.5 rounded overflow-hidden">
        <div
          className="bg-bb-green rounded transition-all duration-700"
          style={{ width: `${pctA}%` }}
        />
        <div
          className="bg-[#2a2d35] rounded transition-all duration-700"
          style={{ width: `${100 - pctA}%` }}
        />
      </div>
    </div>
  );
}
