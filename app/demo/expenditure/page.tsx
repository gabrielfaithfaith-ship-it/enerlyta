"use client";

import { getPeriod, sources } from "@/data/demo/organisation";
import { useDemo, useDemoData } from "@/components/demo/DemoContext";
import { MetricTile, Panel, SourceFilter } from "@/components/demo/Primitives";
import { ConsumptionTrendChart } from "@/components/charts/ConsumptionTrendChart";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";

export default function ExpenditurePage() {
  const { periodId } = useDemo();
  const data = useDemoData();
  const driver = data.mix.filter((s) => s.costUsd > 0).sort((a, b) => b.costUsd - a.costUsd)[0];
  const period = getPeriod(periodId);
  const onSite = data.mix.filter((s) => s.costUsd === 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] text-[var(--ink-soft)]">
          Currency: USD
        </p>
        <SourceFilter />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricTile label="Total expenditure" value={formatCurrency(data.expenditure)} meta="Purchased grid, gas & generator" tone="brand" />
        <MetricTile label="Avg cost per unit" value={`$${data.unitCost.toFixed(3)} / kWh`} meta="Expenditure / purchased kWh" />
        <MetricTile
          label="Vs previous period"
          value={data.comparison.hasPrevious ? formatPercent(data.comparison.costDeltaPct) : "n/a"}
          meta={data.comparison.hasPrevious ? `${period.label} vs preceding period` : "No prior period in dataset"}
        />
        <MetricTile
          label="Primary cost driver"
          value={driver?.label ?? "—"}
          meta={driver ? `${formatCurrency(driver.costUsd)} · ${formatPercent((driver.costUsd / Math.max(1, data.expenditure)) * 100)} of spend` : undefined}
        />
      </div>

      <Panel title="Intelligent expenditure trend" subtitle="AI-analysed monthly spend across purchased sources">
        <ConsumptionTrendChart data={data.monthly} view="cost" height={290} />
      </Panel>

      <div className="grid gap-5 xl:grid-cols-2">
        <Panel title="AI cost attribution by source" subtitle="Solar generation and battery discharge carry zero direct purchase cost">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[400px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[var(--line)] font-mono text-[10px] uppercase text-[var(--ink-soft)]">
                  <th className="pb-2.5 pr-4 font-medium">Source</th>
                  <th className="pb-2.5 pr-4 text-right font-medium">Consumption</th>
                  <th className="pb-2.5 pr-4 text-right font-medium">Cost / unit</th>
                  <th className="pb-2.5 text-right font-medium">Expenditure</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {data.mix.map((s) => {
                  const rate = s.costUsd > 0 ? s.costUsd / s.consumptionKwh : 0;
                  return (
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
                        {rate > 0 ? `$${rate.toFixed(3)}` : "—"}
                      </td>
                      <td className="py-3 text-right font-mono tabular-nums">
                        {s.costUsd > 0 ? formatCurrency(s.costUsd) : "$0"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {onSite.length > 0 && (
            <p className="mt-4 text-[12px] leading-[1.6] text-[var(--ink-soft)]">
              {onSite.map((s) => sources[s.id].label).join(" and ")} are shown as on-site supply with
              no direct purchase cost. Avoided grid value is not included in expenditure totals.
            </p>
          )}
        </Panel>

        <Panel title="AI cost comparison by facility" subtitle="Purchased energy expenditure for the selected period">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[400px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[var(--line)] font-mono text-[10px] uppercase text-[var(--ink-soft)]">
                  <th className="pb-2.5 pr-4 font-medium">Facility</th>
                  <th className="pb-2.5 pr-4 text-right font-medium">Purchased cost / unit</th>
                  <th className="pb-2.5 text-right font-medium">Expenditure</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {data.facilityBreakdown.map((f) => {
                  const purchasedKwh = data.records
                    .filter((r) => r.facilityId === f.id && r.costUsd > 0)
                    .reduce((sum, r) => sum + r.consumptionKwh, 0);
                  return (
                    <tr key={f.id}>
                      <td className="py-3 pr-4 font-medium text-[var(--ink)]">{f.shortName}</td>
                      <td className="py-3 pr-4 text-right font-mono tabular-nums text-[var(--ink-muted)]">
                        {purchasedKwh > 0 ? `$${(f.costUsd / purchasedKwh).toFixed(3)} / kWh` : "—"}
                      </td>
                      <td className="py-3 text-right font-mono tabular-nums">
                        {formatCurrency(f.costUsd)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      <Panel title="AI cost-driver intelligence" subtitle="Context for interpreting the figures above">
        <div className="grid gap-6 text-[13px] leading-[1.65] text-[var(--ink-muted)] md:grid-cols-3">
          <div>
            <h3 className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Source mix</h3>
            <p className="mt-2">
              {driver
                ? `${driver.label} accounts for the largest share of expenditure (${formatCurrency(driver.costUsd)}), reflecting both volume and its unit rate.`
                : "No purchased sources match the current filter."}
            </p>
          </div>
          <div>
            <h3 className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Rate differences</h3>
            <p className="mt-2">
              Each facility carries its own rate in this dataset. Comparing total spend across
              sites without unit-rate context can be misleading.
            </p>
          </div>
          <div>
            <h3 className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Currency basis</h3>
            <p className="mt-2">
              All values are expressed in USD using the dataset&apos;s fixed rates. No exchange-rate
              conversion is performed.
            </p>
          </div>
        </div>
      </Panel>
    </div>
  );
}
