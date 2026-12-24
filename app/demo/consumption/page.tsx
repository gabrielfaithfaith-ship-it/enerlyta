"use client";

import { useMemo, useState } from "react";
import { getPeriod, sourceOrder } from "@/data/demo/organisation";
import { useDemo, useDemoData } from "@/components/demo/DemoContext";
import { MetricTile, Panel, SourceFilter } from "@/components/demo/Primitives";
import { ConsumptionTrendChart } from "@/components/charts/ConsumptionTrendChart";
import { SourceMixChart } from "@/components/charts/SourceMixChart";
import { formatNumber, formatPercent } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function ConsumptionPage() {
  const { periodId, facilityId, source } = useDemo();
  const data = useDemoData();
  const [view, setView] = useState<"trend" | "baseline">("trend");
  const period = getPeriod(periodId);

  const stacked = useMemo(() => {
    return data.monthly.map((m) => {
      const row: Record<string, string | number> = { month: m.month };
      for (const id of sourceOrder) row[id] = 0;
      for (const r of data.records) {
        if (r.monthIndex === m.monthIndex) {
          row[r.source] = Number(row[r.source] ?? 0) + r.consumptionKwh;
        }
      }
      return row;
    });
  }, [data.monthly, data.records]);

  const baselineVariance =
    data.baseline > 0 ? ((data.consumption - data.baseline) / data.baseline) * 100 : 0;
  const activeSources = source === "all" ? sourceOrder : [source];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] text-[var(--ink-soft)]">
          Reporting period: {period.label} · Unit: kWh
        </p>
        <SourceFilter />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricTile label="Total consumption" value={`${formatNumber(data.consumption)} kWh`} meta="AI-analysed across selected facilities, period & sources" tone="brand" />
        <MetricTile
          label="Peak period"
          value={data.peak ? `${data.peak.month} · ${formatNumber(data.peak.consumptionKwh)} kWh` : "—"}
          meta="Highest monthly total"
        />
        <MetricTile
          label="Vs baseline"
          value={formatPercent(baselineVariance)}
          meta="Vs baseline reference"
        />
        <MetricTile
          label="Vs previous period"
          value={data.comparison.hasPrevious ? formatPercent(data.comparison.consumptionDeltaPct) : "n/a"}
          meta={data.comparison.hasPrevious ? "Preceding period" : "No prior period in dataset"}
        />
      </div>

      <Panel
        title="Intelligent consumption analysis"
        subtitle={
          view === "baseline"
            ? "AI baseline comparison: monthly total vs reference"
            : "Monthly kWh analysed across the selected sources"
        }
        action={
          <div className="inline-flex rounded-[4px] border border-[var(--line-strong)] p-0.5" role="group" aria-label="Chart view">
            {(
              [
                { id: "trend", label: "Trend" },
                { id: "baseline", label: "Baseline" },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setView(option.id)}
                aria-pressed={view === option.id}
                className={cn(
                  "rounded-[3px] px-3 py-1 text-[12px] transition-colors duration-150",
                  view === option.id
                    ? "bg-[var(--brand)] font-medium text-white"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        }
      >
        <ConsumptionTrendChart
          data={data.monthly}
          view="consumption"
          showBaseline={view === "baseline"}
          height={310}
        />
        {view === "baseline" && (
          <div className="mt-3 flex flex-wrap gap-5 border-t border-[var(--line)] pt-3 font-mono text-[11px] text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-2">
              <span className="h-0.5 w-4 bg-[var(--brand)]" /> Consumption
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-0.5 w-4 border-t border-dashed border-[var(--ink-soft)]" /> Baseline
            </span>
          </div>
        )}
      </Panel>

      <div className="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
        <Panel
          title="AI source contribution"
          subtitle="Stacked kWh where multiple sources are present"
        >
          <SourceMixChart data={stacked} activeSources={activeSources} height={300} />
        </Panel>
        <Panel title="AI peak-period intelligence" subtitle="AI-detected peaks from the selected records">
          <dl className="divide-y divide-[var(--line)] text-[13px]">
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[var(--ink-muted)]">Peak month</dt>
              <dd className="font-mono tabular-nums text-[var(--ink)]">{data.peak?.month ?? "—"}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[var(--ink-muted)]">Peak consumption</dt>
              <dd className="font-mono tabular-nums text-[var(--ink)]">
                {formatNumber(data.peak?.consumptionKwh ?? 0)} kWh
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[var(--ink-muted)]">Months in period</dt>
              <dd className="font-mono tabular-nums text-[var(--ink)]">{data.monthly.length}</dd>
            </div>
            <div className="flex justify-between gap-4 py-3">
              <dt className="text-[var(--ink-muted)]">Primary source</dt>
              <dd className="text-[var(--ink)]">{data.mix[0]?.label ?? "—"}</dd>
            </div>
          </dl>
        </Panel>
      </div>

      {facilityId === "all" && (
        <Panel title="AI facility comparison" subtitle="Intelligent comparison of current vs preceding period">
          <div className="grid gap-4 md:grid-cols-3">
            {data.facilityBreakdown.map((f) => (
              <div key={f.id} className="border border-[var(--line)] p-4">
                <p className="text-[13px] font-medium text-[var(--ink)]">{f.shortName}</p>
                <p className="mt-2 font-mono text-[18px] tabular-nums text-[var(--ink)]">
                  {formatNumber(f.consumptionKwh)} kWh
                </p>
                <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                  {formatPercent(f.variancePct)} vs baseline
                </p>
              </div>
            ))}
          </div>
        </Panel>
      )}
    </div>
  );
}
