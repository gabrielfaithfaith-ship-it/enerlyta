"use client";

import { useState } from "react";
import { findings } from "@/data/demo/insights";
import { getFacility } from "@/data/demo/organisation";
import { useDemo, useDemoData } from "@/components/demo/DemoContext";
import { InsightLabel, MetricTile, Panel, PriorityTag } from "@/components/demo/Primitives";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";
import { cn } from "@/lib/utils";

type Metric = "intensity" | "variance" | "cost-intensity";

export default function PerformancePage() {
  const { facilityId } = useDemo();
  const data = useDemoData();
  const [metric, setMetric] = useState<Metric>("intensity");

  const rows = [...data.facilityBreakdown].sort((a, b) => {
    if (metric === "variance") return b.variancePct - a.variancePct;
    if (metric === "cost-intensity") return b.costUsd / b.floorAreaM2 - a.costUsd / a.floorAreaM2;
    return b.intensity - a.intensity;
  });
  const maxValue =
    rows.length === 0
      ? 1
      : Math.max(
          ...rows.map((r) =>
            metric === "variance"
              ? Math.abs(r.variancePct)
              : metric === "cost-intensity"
                ? r.costUsd / r.floorAreaM2
                : r.intensity
          )
        );
  const patternFindings = findings.filter(
    (f) => (f.category === "performance" || f.id === "f-overnight") && (facilityId === "all" || f.facilityId === facilityId)
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricTile
          label="Portfolio intensity"
          value={`${(data.consumption / Math.max(1, data.facilityBreakdown.reduce((s, f) => s + f.floorAreaM2, 0))).toFixed(1)} kWh/m²`}
          meta="kWh per m² of floor area"
          tone="brand"
        />
        <MetricTile
          label="Vs baseline"
          value={
            data.baseline > 0 ? formatPercent(((data.consumption - data.baseline) / data.baseline) * 100) : "n/a"
          }
          meta="Vs baseline reference"
        />
        <MetricTile
          label="Cost intensity"
          value={`$${(data.expenditure / Math.max(1, data.facilityBreakdown.reduce((s, f) => s + f.floorAreaM2, 0))).toFixed(2)} / m²`}
          meta="Purchased USD per m²"
        />
        <MetricTile
          label="AI patterns flagged"
          value={String(patternFindings.length)}
          meta="Prompts for investigation, not diagnoses"
        />
      </div>

      <Panel
        title="AI facility performance intelligence"
        subtitle="Select a defined AI indicator to order and scale facility comparisons"
        action={
          <div className="inline-flex flex-wrap rounded-[4px] border border-[var(--line-strong)] p-0.5" role="group" aria-label="Performance indicator">
            {(
              [
                { id: "intensity", label: "Energy intensity" },
                { id: "variance", label: "Baseline variance" },
                { id: "cost-intensity", label: "Cost intensity" },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setMetric(option.id)}
                aria-pressed={metric === option.id}
                className={cn(
                  "rounded-[3px] px-3 py-1 text-[12px] transition-colors duration-150",
                  metric === option.id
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
        {rows.length === 0 ? (
          <p className="text-[13px] text-[var(--ink-muted)]">No facility matches the current filter.</p>
        ) : (
          <div className="space-y-6">
            {rows.map((f) => {
              const value =
                metric === "variance"
                  ? f.variancePct
                  : metric === "cost-intensity"
                    ? f.costUsd / f.floorAreaM2
                    : f.intensity;
              const display =
                metric === "variance"
                  ? formatPercent(value)
                  : metric === "cost-intensity"
                    ? `$${value.toFixed(2)} / m²`
                    : `${value.toFixed(1)} kWh/m²`;
              const width = Math.max(4, (Math.abs(value) / maxValue) * 100);
              return (
                <div key={f.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
                    <div>
                      <span className="font-medium text-[var(--ink)]">{f.name}</span>
                      <span className="ml-2 text-[11px] text-[var(--ink-soft)]">{f.type}</span>
                    </div>
                    <span className="font-mono tabular-nums text-[var(--ink)]">{display}</span>
                  </div>
                  <div className="mt-2 h-2.5 w-full bg-[var(--surface-alt)]">
                    <div className="h-full bg-[var(--brand)]" style={{ width: `${width}%` }} />
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-4 font-mono text-[11px] text-[var(--ink-soft)]">
                    <span>{formatNumber(f.floorAreaM2)} m²</span>
                    <span>{formatNumber(f.consumptionKwh)} kWh</span>
                    <span>{formatCurrency(f.costUsd)}</span>
                    <span>{formatPercent(f.variancePct)} vs baseline</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Panel>

      <div className="grid gap-5 xl:grid-cols-[1fr_1fr]">
        <Panel title="AI anomaly detection" subtitle="AI-detected anomalies are prompts to investigate">
          <div className="space-y-5">
            {patternFindings.map((f) => (
              <div key={f.id} className="border-l-2 border-[var(--warning)] pl-4">
                <div className="flex flex-wrap items-center gap-2">
                  <PriorityTag priority={f.priority} />
                  <InsightLabel />
                </div>
                <h3 className="mt-2 text-[14px] font-semibold text-[var(--ink)]">{f.title}</h3>
                <p className="mt-1 text-[12px] text-[var(--ink-muted)]">
                  {getFacility(f.facilityId)?.shortName} · {f.context}
                </p>
                <p className="mt-2 text-[13px] leading-[1.6] text-[var(--ink-muted)]">{f.observation}</p>
              </div>
            ))}
            <p className="border-t border-[var(--line)] pt-4 text-[12px] leading-[1.6] text-[var(--ink-soft)]">
              An AI-detected pattern is not a confirmed equipment fault. Any interpretation requires
              operational context, meter checks, and facility records.
            </p>
          </div>
        </Panel>

        <Panel title="AI indicator definitions" subtitle="What each metric means and how it is calculated">
          <dl className="divide-y divide-[var(--line)] text-[13px]">
            <div className="py-3.5">
              <dt className="font-medium text-[var(--ink)]">Energy intensity (kWh/m²)</dt>
              <dd className="mt-1 leading-[1.6] text-[var(--ink-muted)]">
                Total selected consumption divided by the facility&apos;s floor area. It normalises
                for building size but does not account for occupancy or process loads.
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="font-medium text-[var(--ink)]">Baseline variance (%)</dt>
              <dd className="mt-1 leading-[1.6] text-[var(--ink-muted)]">
                Difference between consumption and the baseline record for the same period, divided
                by that baseline. A positive value means above the reference.
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="font-medium text-[var(--ink)]">Cost intensity (USD/m²)</dt>
              <dd className="mt-1 leading-[1.6] text-[var(--ink-muted)]">
                Purchased expenditure divided by floor area. Reflects both consumption and the
                facility&apos;s unit rates.
              </dd>
            </div>
          </dl>
        </Panel>
      </div>
    </div>
  );
}
