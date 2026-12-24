"use client";

import { useState } from "react";
import { facilities, getPeriod, sources } from "@/data/demo/organisation";
import { useDemo, useDemoData } from "@/components/demo/DemoContext";
import { Panel, SourceFilter } from "@/components/demo/Primitives";
import { SourceBreakdown } from "@/components/charts/SourceBreakdown";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { EnergySource } from "@/data/demo/types";

export default function SourcesPage() {
  const { periodId, source } = useDemo();
  const data = useDemoData();
  const [selectedSource, setSelectedSource] = useState<EnergySource | null>(null);
  const period = getPeriod(periodId);

  const active = data.allSourceMix.find((s) => s.id === selectedSource) ?? data.allSourceMix[0];
  const availableAt = facilities.filter((f) => f.sources.includes(active?.id ?? "grid"));
  const filtered = source === "all" ? data.allSourceMix : data.allSourceMix.filter((s) => s.id === source);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] text-[var(--ink-soft)]">
          {period.label} · Sources present in the selected dataset
        </p>
        <SourceFilter />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <Panel
          title="AI energy source intelligence"
          subtitle="Consumption converted to kWh for a consistent comparison"
        >
          <SourceBreakdown items={filtered} />
          <p className="mt-5 border-t border-[var(--line)] pt-4 text-[12px] leading-[1.6] text-[var(--ink-soft)]">
            Source availability and measurement conventions vary by location and organisation. Not
            every site uses every source.
          </p>
        </Panel>

        <Panel title="Source intelligence detail" subtitle="Select a source to inspect its measurement basis">
          {active ? (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-1.5">
                {data.allSourceMix.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedSource(s.id)}
                    aria-pressed={active.id === s.id}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-[4px] border px-2.5 py-1.5 text-[12px] transition-colors duration-150",
                      active.id === s.id
                        ? "border-[var(--brand)] bg-[var(--brand-soft)] font-medium text-[var(--ink)]"
                        : "border-[var(--line)] text-[var(--ink-muted)] hover:border-[var(--line-strong)]"
                    )}
                  >
                    <span aria-hidden="true" className="size-2 rounded-full" style={{ background: s.color }} />
                    {s.label}
                  </button>
                ))}
              </div>

              <div>
                <h3 className="text-[18px] font-semibold text-[var(--ink)]">{sources[active.id].label}</h3>
                <dl className="mt-4 divide-y divide-[var(--line)] text-[13px]">
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[var(--ink-muted)]">Selected consumption</dt>
                    <dd className="font-mono tabular-nums text-[var(--ink)]">
                      {formatNumber(active.consumptionKwh)} kWh
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[var(--ink-muted)]">Share of mix</dt>
                    <dd className="font-mono tabular-nums text-[var(--ink)]">{formatPercent(active.share)}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2.5">
                    <dt className="text-[var(--ink-muted)]">Direct cost</dt>
                    <dd className="font-mono tabular-nums text-[var(--ink)]">
                      {active.costUsd > 0 ? formatCurrency(active.costUsd) : "$0 (no direct purchase)"}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border-t border-[var(--line)] pt-4">
                <p className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Measurement basis</p>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--ink-muted)]">
                  {sources[active.id].measurementBasis}
                </p>
                <p className="mt-3 font-mono text-[11px] uppercase text-[var(--ink-soft)]">
                  Present in facilities
                </p>
                <p className="mt-1.5 text-[13px] text-[var(--ink)]">
                  {availableAt.map((f) => f.shortName).join(", ")}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-[13px] text-[var(--ink-muted)]">
              No source data matches the selected filters.
            </p>
          )}
        </Panel>
      </div>

      <Panel
        title="AI source breakdown"
        subtitle="Full breakdown for the selected facility and period"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-[var(--line)] font-mono text-[10px] uppercase text-[var(--ink-soft)]">
                <th className="pb-2.5 pr-4 font-medium">Source</th>
                <th className="pb-2.5 pr-4 text-right font-medium">Consumption</th>
                <th className="pb-2.5 pr-4 text-right font-medium">Share</th>
                <th className="pb-2.5 text-right font-medium">Direct cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {filtered.map((s) => (
                <tr key={s.id}>
                  <td className="py-3 pr-4">
                    <span className="inline-flex items-center gap-2">
                      <span aria-hidden="true" className="size-2.5 rounded-[2px]" style={{ background: s.color }} />
                      <span>{s.label}</span>
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-right font-mono tabular-nums">
                    {formatNumber(s.consumptionKwh)} kWh
                  </td>
                  <td className="py-3 pr-4 text-right font-mono tabular-nums text-[var(--ink-muted)]">
                    {formatPercent(s.share)}
                  </td>
                  <td className="py-3 text-right font-mono tabular-nums">
                    {s.costUsd > 0 ? formatCurrency(s.costUsd) : "$0"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
