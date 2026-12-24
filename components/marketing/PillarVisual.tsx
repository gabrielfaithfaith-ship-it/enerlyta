import { findings } from "@/data/demo/insights";
import { recommendations } from "@/data/demo/recommendations";
import {
  byFacility,
  bySource,
  costPerUnit,
  forecastSeries,
  getFilteredRecords,
  monthlyTotals,
  peakMonth,
  sumConsumption,
  sumCost,
} from "@/lib/demo/selectors";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";
import { ConsumptionTrendChart } from "@/components/charts/ConsumptionTrendChart";
import { ForecastChart } from "@/components/charts/ForecastChart";
import { SourceBreakdown } from "@/components/charts/SourceBreakdown";

const filters = { facilityId: "all" as const, periodId: "last-12" as const, source: "all" as const };
const records = getFilteredRecords(filters);
const monthly = monthlyTotals(records);
const mix = bySource(records);
const facilities = byFacility(records);
const peak = peakMonth(records);
const avgUnit = costPerUnit(records);

export function PillarVisual({ id }: { id: string }) {
  switch (id) {
    case "consumption":
      return (
        <VisualFrame title="AI consumption trend" footnote="kWh per month">
          <ConsumptionTrendChart data={monthly} view="consumption" showBaseline height={230} />
          <div className="mt-3 flex flex-wrap gap-5 border-t border-[var(--line)] pt-3 font-mono text-[11px] text-[var(--ink-muted)]">
            <span>Total: {formatNumber(sumConsumption(records))} kWh</span>
            <span>Peak month: {peak?.month} ({formatNumber(peak?.consumptionKwh ?? 0)} kWh)</span>
          </div>
        </VisualFrame>
      );
    case "expenditure":
      return (
        <VisualFrame title="AI expenditure view" footnote="USD">
          <ConsumptionTrendChart data={monthly} view="cost" height={230} />
          <div className="mt-3 grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-3 font-mono text-[11px] text-[var(--ink-muted)]">
            <span>Total spend: {formatCurrency(sumCost(records))}</span>
            <span>Avg purchased unit cost: ${avgUnit.toFixed(3)}/kWh</span>
          </div>
        </VisualFrame>
      );
    case "performance":
      return (
        <VisualFrame title="AI facility comparison" footnote="kWh per m² of floor area">
          <div className="space-y-4 pt-2">
            {facilities.map((f) => (
              <div key={f.id}>
                <div className="flex items-baseline justify-between gap-3 text-[13px]">
                  <span className="font-medium text-[var(--ink)]">{f.shortName}</span>
                  <span className="font-mono tabular-nums text-[var(--ink)]">
                    {f.intensity.toFixed(1)} kWh/m²
                  </span>
                </div>
                <div className="mt-2 h-2 w-full bg-[var(--surface-alt)]">
                  <div
                    className="h-full bg-[var(--brand)]"
                    style={{ width: `${(f.intensity / Math.max(...facilities.map((x) => x.intensity))) * 100}%` }}
                  />
                </div>
                <p className="mt-1 font-mono text-[11px] text-[var(--ink-soft)]">
                  {f.type} · {formatPercent(f.variancePct)} vs baseline
                </p>
              </div>
            ))}
          </div>
        </VisualFrame>
      );
    case "forecasting": {
      const series = forecastSeries(filters, 6);
      const boundary = series.find((p) => p.projectedKwh !== null)?.month ?? "";
      return (
        <VisualFrame title="AI projection" footnote="History vs projected outlook">
          <ForecastChart data={series} metric="kwh" boundaryMonth={boundary} height={230} />
        </VisualFrame>
      );
    }
    case "sources":
      return (
        <VisualFrame title="AI source contribution" footnote="All sources in kWh">
          <SourceBreakdown items={mix} />
        </VisualFrame>
      );
    case "optimisation":
      return (
        <VisualFrame title="AI-identified opportunities" footnote="For investigation">
          <div className="space-y-3 pt-1">
            {recommendations.slice(0, 3).map((r) => (
              <div key={r.id} className="flex items-start gap-3 border-b border-[var(--line)] pb-3 last:border-b-0">
                <span className="mt-0.5 font-mono text-[11px] uppercase text-[var(--brand-deep)]">
                  {r.priority}
                </span>
                <div>
                  <p className="text-[13px] font-medium text-[var(--ink)]">{r.opportunity}</p>
                  <p className="mt-1 text-[12px] leading-[1.5] text-[var(--ink-muted)]">{r.evidence}</p>
                </div>
              </div>
            ))}
          </div>
        </VisualFrame>
      );
    default:
      return null;
  }
}

export function IntelligenceVisual() {
  return (
    <VisualFrame title="AI-detected finding" footnote="From the AI intelligence centre">
      <div className="border-l-2 border-[var(--brand)] pl-4">
        <p className="font-mono text-[11px] uppercase text-[var(--brand-deep)]">
          {findings[0].category} · {findings[0].priority} priority
        </p>
        <h4 className="mt-2 text-[16px] font-semibold text-[var(--ink)]">{findings[0].title}</h4>
        <p className="mt-2 text-[13px] leading-[1.6] text-[var(--ink-muted)]">{findings[0].observation}</p>
        <p className="mt-3 text-[12px] leading-[1.5] text-[var(--ink-muted)]">
          <span className="font-medium text-[var(--ink)]">Why it matters: </span>
          {findings[0].whyItMatters}
        </p>
      </div>
    </VisualFrame>
  );
}

function VisualFrame({
  title,
  footnote,
  children,
}: {
  title: string;
  footnote: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-5 md:p-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--line)] pb-3">
        <h3 className="text-[14px] font-semibold text-[var(--ink)]">{title}</h3>
        <span className="font-mono text-[10px] text-[var(--ink-soft)]">{footnote}</span>
      </div>
      {children}
    </div>
  );
}
