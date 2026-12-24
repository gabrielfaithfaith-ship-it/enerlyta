import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";
import type { BySourceItem } from "./types";

interface Props {
  items: BySourceItem[];
  showCost?: boolean;
  compact?: boolean;
}

export function SourceBreakdown({ items, showCost = true, compact = false }: Props) {
  if (items.length === 0) {
    return <p className="text-[13px] text-[var(--ink-muted)]">No source data for the selected filters.</p>;
  }

  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      <div
        className="flex h-2.5 w-full overflow-hidden rounded-[2px] bg-[var(--surface-alt)]"
        role="img"
        aria-label={`Source mix: ${items.map((i) => `${i.label} ${formatPercent(i.share)}`).join(", ")}`}
      >
        {items.map((item) => (
          <div
            key={item.id}
            style={{ width: `${item.share}%`, background: item.color }}
            title={`${item.label}: ${formatPercent(item.share)}`}
          />
        ))}
      </div>
      <ul className="divide-y divide-[var(--line)]">
        {items.map((item) => (
          <li key={item.id} className="flex items-center justify-between gap-4 py-2.5 text-[13px]">
            <span className="flex min-w-0 items-center gap-2.5">
              <span
                aria-hidden="true"
                className="size-2.5 shrink-0 rounded-[2px]"
                style={{ background: item.color }}
              />
              <span className="truncate text-[var(--ink)]">{item.label}</span>
            </span>
            <span className="flex shrink-0 items-center gap-4 font-mono tabular-nums">
              <span className="text-[var(--ink)]">{formatNumber(item.consumptionKwh)} kWh</span>
              <span className="hidden w-12 text-right text-[var(--ink-soft)] sm:inline">
                {formatPercent(item.share)}
              </span>
              {showCost && (
                <span className="w-20 text-right text-[var(--ink-muted)]">
                  {formatCurrency(item.costUsd)}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
