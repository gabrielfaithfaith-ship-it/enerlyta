"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { findings } from "@/data/demo/insights";
import { useDemo, useDemoData } from "@/components/demo/DemoContext";
import { InsightLabel, MetricTile, Panel, PriorityTag, SourceFilter } from "@/components/demo/Primitives";
import { ConsumptionTrendChart } from "@/components/charts/ConsumptionTrendChart";
import { SourceBreakdown } from "@/components/charts/SourceBreakdown";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";

export default function DemoOverviewPage() {
  const { facilityId } = useDemo();
  const data = useDemoData();
  const visibleFindings = findings
    .filter((f) => facilityId === "all" || f.facilityId === facilityId)
    .slice(0, 3);
  const baselineVariance =
    data.baseline > 0 ? ((data.consumption - data.baseline) / data.baseline) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-soft)]">
            Northstar Properties · AI portfolio summary
          </p>
          <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
            Totals and AI insights update with the selected facility, period, and source.
          </p>
        </div>
        <SourceFilter />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricTile
          label="Total consumption"
          value={`${formatNumber(data.consumption)} kWh`}
          meta="All selected sources"
        />
        <MetricTile
          label="Total expenditure"
          value={formatCurrency(data.expenditure)}
          meta="Purchased energy only · USD"
          tone="brand"
        />
        <MetricTile
          label="Avg purchased unit cost"
          value={`$${data.unitCost.toFixed(3)} / kWh`}
          meta="Purchased grid, gas & generator"
        />
        <MetricTile
          label="Baseline variance"
          value={formatPercent(baselineVariance)}
          meta="Vs baseline reference"
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <Panel
          title="Intelligent consumption analysis"
          subtitle="Monthly kWh analysed across the selected sources"
          action={
            <span className="font-mono text-[11px] text-[var(--ink-soft)]">
              Peak: {data.peak?.month} · {formatNumber(data.peak?.consumptionKwh ?? 0)} kWh
            </span>
          }
        >
          <ConsumptionTrendChart data={data.monthly} view="consumption" height={290} />
          <div className="mt-3 flex flex-wrap gap-5 border-t border-[var(--line)] pt-3 font-mono text-[11px] text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-2">
              <span className="h-0.5 w-4 bg-[var(--brand)]" /> Consumption
            </span>
          </div>
        </Panel>

        <Panel title="AI source intelligence" subtitle="Consumption and cost contribution by source">
          <SourceBreakdown items={data.mix} />
        </Panel>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <Panel
          title="AI facility performance"
          subtitle="AI-compared using the current facility, period, and source selection"
          action={
            <Link
              href="/demo/performance"
              className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--brand-deep)] hover:text-[var(--ink)]"
            >
              Performance intelligence <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          }
        >
          {data.facilityBreakdown.length === 0 ? (
            <p className="text-[13px] text-[var(--ink-muted)]">
              No facilities match the selected source filter. Try another source.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-[var(--line)] font-mono text-[10px] uppercase text-[var(--ink-soft)]">
                    <th className="pb-2.5 pr-4 font-medium">Facility</th>
                    <th className="pb-2.5 pr-4 text-right font-medium">Consumption</th>
                    <th className="pb-2.5 pr-4 text-right font-medium">Expenditure</th>
                    <th className="pb-2.5 text-right font-medium">Vs baseline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {data.facilityBreakdown.map((f) => (
                    <tr key={f.id}>
                      <td className="py-3 pr-4">
                        <p className="font-medium text-[var(--ink)]">{f.shortName}</p>
                        <p className="text-[11px] text-[var(--ink-soft)]">{f.type}</p>
                      </td>
                      <td className="py-3 pr-4 text-right font-mono tabular-nums">
                        {formatNumber(f.consumptionKwh)} kWh
                      </td>
                      <td className="py-3 pr-4 text-right font-mono tabular-nums">
                        {formatCurrency(f.costUsd)}
                      </td>
                      <td className="py-3 text-right font-mono tabular-nums">
                        {formatPercent(f.variancePct)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <Panel
          title="AI-detected operational findings"
          subtitle="Patterns identified in the AI intelligence centre"
          action={
            <Link
              href="/demo/intelligence"
              className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--brand-deep)] hover:text-[var(--ink)]"
            >
              AI intelligence centre <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          }
        >
          <div className="space-y-4">
            {visibleFindings.length === 0 && (
              <p className="text-[13px] text-[var(--ink-muted)]">
                No AI-detected findings for the selected facility.
              </p>
            )}
            {visibleFindings.map((finding) => (
              <div key={finding.id} className="border-l-2 border-[var(--brand)] pl-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <PriorityTag priority={finding.priority} />
                  <InsightLabel />
                </div>
                <h3 className="mt-2 text-[13px] font-semibold text-[var(--ink)]">{finding.title}</h3>
                <p className="mt-1 text-[12px] leading-[1.55] text-[var(--ink-muted)]">
                  {finding.observation}
                </p>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel title="AI performance summary" subtitle="Defined indicators and AI-detected patterns, not efficiency verdicts">
        <div className="grid gap-5 text-[13px] md:grid-cols-3">
          <div>
            <p className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Highest intensity</p>
            <p className="mt-2 font-medium text-[var(--ink)]">
              {data.facilityBreakdown.length
                ? [...data.facilityBreakdown].sort((a, b) => b.intensity - a.intensity)[0].shortName
                : "—"}
            </p>
            <p className="mt-1 text-[12px] text-[var(--ink-muted)]">
              Measured as kWh per m² of floor area.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Peak month</p>
            <p className="mt-2 font-medium text-[var(--ink)]">{data.peak?.month ?? "—"}</p>
            <p className="mt-1 text-[12px] text-[var(--ink-muted)]">
              Highest monthly total in the selected period.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Baseline note</p>
            <p className="mt-2 font-medium text-[var(--ink)]">Reference baseline</p>
            <p className="mt-1 text-[12px] text-[var(--ink-muted)]">
              AI-flagged deviations are prompts to investigate, not confirmed faults.
            </p>
          </div>
        </div>
      </Panel>
    </div>
  );
}
