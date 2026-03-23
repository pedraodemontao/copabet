"use client";

import { cn } from "@/lib/utils";

export function ConfidenceBar({ value = 3, color = "bg-bb-green" }: { value?: number; color?: string }) {
  return (
    <span className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={cn(
            "w-[5px] h-3.5 rounded-sm",
            i <= value ? color : "bg-white/5"
          )}
        />
      ))}
    </span>
  );
}
