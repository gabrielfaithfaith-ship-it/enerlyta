"use client";

import { useMemo, useState } from "react";
import { useDemo } from "@/components/demo/DemoContext";
import { MetricTile, Panel, SourceFilter } from "@/components/demo/Primitives";
import { ForecastChart } from "@/components/charts/ForecastChart";
import { forecastSeries } from "@/lib/demo/selectors";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function ForecastingPage() {
  const { facilityId, periodId, source } = useDemo();
  const [horizon, setHorizon] = useState<3 | 6>(6);
  const [metric, setMetric] = useState<"kwh" | "usd">("kwh");

  const series = useMemo(
    () => forecastSeries({ facilityId, periodId, source }, horizon),
    [facilityId, periodId, source, horizon]
  );
  const boundaryMonth = series.find((p) => p.projectedKwh !== null)?.month ?? "";
  const projected = series.filter((p) => p.projectedKwh !== null);
  const projectedKwh = projected.reduce((s, p) => s + (p.projectedKwh ?? 0), 0);
  const projectedUsd = projected.reduce((s, p) => s + (p.projectedUsd ?? 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[75ch] text-[13px] leading-[1.6] text-[var(--ink-muted)]">
          AI-powered energy forecasting with precomputed projections and stated assumptions — a
          demonstration of the forecasting view, not an operational forecast.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <SourceFilter />
          <div className="inline-flex rounded-[4px] border border-[var(--line-strong)] p-0.5" role="group" aria-label="Forecast horizon">
            {([3, 6] as const).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHorizon(h)}
                aria-pressed={horizon === h}
                className={cn(
                  "rounded-[3px] px-3 py-1 text-[12px] transition-colors duration-150",
                  horizon === h
                    ? "bg-[var(--brand)] font-medium text-white"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                )}
              >
                {h} months
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricTile
          label={`Projected consumption (${horizon} mo)`}
          value={`${formatNumber(projectedKwh)} kWh`}
          meta="Across the selected horizon"
          tone="brand"
        />
        <MetricTile
          label={`Projected expenditure (${horizon} mo)`}
          value={formatCurrency(projectedUsd)}
          meta="USD"
        />
        <MetricTile
          label="Forecast horizon"
          value={`${horizon} months`}
          meta={`Projection begins after ${boundaryMonth}`}
        />
        <MetricTile
          label="Range basis"
          value="±8–12%"
          meta="Widens with the horizon"
        />
      </div>

      <Panel
        title="AI forecast: history vs projection"
        subtitle="Solid line: recorded history · Dashed line: projection · Shaded band: projected range"
        action={
          <div className="inline-flex rounded-[4px] border border-[var(--line-strong)] p-0.5" role="group" aria-label="Forecast metric">
            {(
              [
                { id: "kwh", label: "Consumption" },
                { id: "usd", label: "Expenditure" },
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
        <ForecastChart
          data={series}
          metric={metric}
          boundaryMonth={boundaryMonth}
          height={340}
        />
      </Panel>

      <div className="grid gap-5 xl:grid-cols-2">
        <Panel title="Assumptions behind this projection" subtitle="Stated explicitly so the output can be interpreted">
          <ul className="space-y-3 text-[13px] leading-[1.6] text-[var(--ink-muted)]">
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-[var(--brand)]" />
              <span>Baseline level is the average of the most recent six months of records matching the current facility, period, and source filters.</span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-[var(--brand)]" />
              <span>A fixed seasonal adjustment reflects the dataset&apos;s annual profile, not local weather or occupancy forecasts.</span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-[var(--brand)]" />
              <span>Expenditure uses the same unit rates as the historical records; no tariff changes or currency conversion are assumed.</span>
            </li>
            <li className="flex gap-3">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-[var(--brand)]" />
              <span>Values are precomputed in your browser from the local dataset — no live inference service is involved.</span>
            </li>
          </ul>
        </Panel>

        <Panel title="Forecast uncertainty and appropriate use" subtitle="How to read the projected range">
          <p className="text-[13px] leading-[1.65] text-[var(--ink-muted)]">
            The shaded band widens with the forecast horizon to reflect growing uncertainty. It is
            not a statistical confidence interval.
          </p>
          <p className="mt-4 text-[13px] leading-[1.65] text-[var(--ink-muted)]">
            Use this view to explore how AI-powered demand and expenditure scenarios are presented —
            a starting point for discussion ahead of any operational forecasting.
          </p>
        </Panel>
      </div>
    </div>
  );
}
