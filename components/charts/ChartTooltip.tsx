"use client";

import { formatCurrency, formatNumber } from "@/lib/utils";

interface TooltipEntry {
  name?: string;
  value?: number | string;
  color?: string;
  dataKey?: string | number;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string;
  mode: "energy" | "cost" | "both";
}

export function ChartTooltip({ active, payload, label, mode }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="min-w-[168px] rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-2.5 shadow-[var(--shadow)]">
      {label && (
        <p className="mb-2 font-mono text-[11px] text-[var(--ink-muted)]">{label}</p>
      )}
      <div className="space-y-1.5">
        {payload
          .filter((entry) => typeof entry.value === "number" && !Number.isNaN(entry.value))
          .map((entry, index) => {
            const key = String(entry.dataKey ?? entry.name ?? index);
            const isCost = mode === "cost" || (mode === "both" && key.toLowerCase().includes("usd"));
            const formatted = isCost
              ? formatCurrency(Number(entry.value))
              : `${formatNumber(Number(entry.value))} kWh`;
            return (
              <div key={key} className="flex items-center justify-between gap-4 text-[12px]">
                <span className="flex items-center gap-2 text-[var(--ink-muted)]">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full"
                    style={{ background: entry.color }}
                  />
                  {entry.name}
                </span>
                <span className="font-mono tabular-nums text-[var(--ink)]">{formatted}</span>
              </div>
            );
          })}
      </div>
    </div>
  );
}
