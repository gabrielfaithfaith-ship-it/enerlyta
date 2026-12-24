"use client";

import { useMemo, useState } from "react";
import { Download, FileText } from "lucide-react";
import { getFacility, getPeriod } from "@/data/demo/organisation";
import { useDemo, useDemoData } from "@/components/demo/DemoContext";
import { Panel } from "@/components/demo/Primitives";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";
import { cn } from "@/lib/utils";

type ReportId = "overview" | "consumption" | "expenditure" | "facilities" | "sources";

const reportTypes: { id: ReportId; title: string; description: string }[] = [
  { id: "overview", title: "AI energy overview", description: "Headline consumption, expenditure, unit cost, and baseline context" },
  { id: "consumption", title: "AI consumption analysis", description: "Monthly trend, peak period, and time-series values" },
  { id: "expenditure", title: "AI expenditure analysis", description: "Spend by source and facility with unit-rate context" },
  { id: "facilities", title: "AI facility comparison", description: "Energy intensity and baseline variance across facilities" },
  { id: "sources", title: "AI source breakdown", description: "Supply mix, consumption shares, and measurement basis" },
];

export default function ReportsPage() {
  const { facilityId, periodId, source } = useDemo();
  const data = useDemoData();
  const [selected, setSelected] = useState<ReportId>("overview");
  const period = getPeriod(periodId);
  const facilityName = getFacility(facilityId)?.name ?? "All facilities";

  const reportText = useMemo(() => {
    const lines: string[] = [
      "ENERLYTA — AI ENERGY INTELLIGENCE REPORT",
      "NORTHSTAR PROPERTIES",
      "".padEnd(56, "="),
      `Report type: ${reportTypes.find((r) => r.id === selected)?.title}`,
      `Organisation: Northstar Properties`,
      `Facility scope: ${facilityName}`,
      `Reporting period: ${period.label}`,
      `Source filter: ${source === "all" ? "All available sources" : source}`,
      "Currency / units: USD · kWh",
      "",
      "SUMMARY",
      `Total consumption: ${formatNumber(data.consumption)} kWh`,
      `Total expenditure: ${formatCurrency(data.expenditure)}`,
      `Average cost per purchased unit: $${data.unitCost.toFixed(3)} / kWh`,
      `Vs baseline: ${formatPercent(data.baseline > 0 ? ((data.consumption - data.baseline) / data.baseline) * 100 : 0)}`,
      "",
      "MONTHLY TOTALS",
      ...data.monthly.map(
        (m) => `${m.month}: ${formatNumber(m.consumptionKwh)} kWh · ${formatCurrency(m.costUsd)}`
      ),
      "",
      "BY SOURCE",
      ...data.mix.map(
        (s) => `${s.label}: ${formatNumber(s.consumptionKwh)} kWh (${formatPercent(s.share)}) · ${formatCurrency(s.costUsd)}`
      ),
      "",
      "BY FACILITY",
      ...data.facilityBreakdown.map(
        (f) =>
          `${f.name}: ${formatNumber(f.consumptionKwh)} kWh · ${formatCurrency(f.costUsd)} · ${f.intensity.toFixed(1)} kWh/m²`
      ),
      "",
      "NOTE",
      "Generated locally in your browser from the selected dataset.",
    ];
    return lines.join("\n");
  }, [selected, facilityName, period.label, source, data]);

  function downloadReport() {
    const blob = new Blob([reportText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `enerlyta-demo-${selected}-report.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[70ch] text-[13px] leading-[1.6] text-[var(--ink-muted)]">
          Preview and download AI intelligence reports for the current facility, period, and source
          selection. Files are generated in your browser — nothing is uploaded or stored.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.72fr_1.28fr]">
        <Panel title="AI report types" subtitle="Select a report to preview its content">
          <ul className="space-y-2">
            {reportTypes.map((report) => {
              const active = selected === report.id;
              return (
                <li key={report.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(report.id)}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-[4px] border px-3.5 py-3 text-left transition-colors duration-150",
                      active
                        ? "border-[var(--brand)] bg-[var(--brand-soft)]"
                        : "border-[var(--line)] hover:border-[var(--line-strong)]"
                    )}
                  >
                    <FileText
                      aria-hidden="true"
                      className={cn("mt-0.5 size-4 shrink-0", active ? "text-[var(--brand-deep)]" : "text-[var(--ink-soft)]")}
                    />
                    <span>
                      <span className="block text-[13px] font-medium text-[var(--ink)]">{report.title}</span>
                      <span className="mt-0.5 block text-[12px] leading-[1.5] text-[var(--ink-muted)]">
                        {report.description}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel
          title={`Preview · ${reportTypes.find((r) => r.id === selected)?.title}`}
          subtitle={`${facilityName} · ${period.label}`}
          action={
            <button
              type="button"
              onClick={downloadReport}
              className="inline-flex h-9 items-center gap-2 rounded-[4px] bg-[var(--brand)] px-3.5 text-[13px] font-medium text-white hover:bg-[var(--brand-deep)] enabled:active:scale-[0.96]"
            >
              <Download className="size-4" aria-hidden="true" />
              Download intelligence report
            </button>
          }
        >
          <div className="space-y-6 text-[13px]">
            <div className="grid gap-3 border-b border-[var(--line)] pb-5 sm:grid-cols-3">
              <PreviewStat label="Consumption" value={`${formatNumber(data.consumption)} kWh`} />
              <PreviewStat label="Expenditure" value={formatCurrency(data.expenditure)} />
              <PreviewStat label="Avg purchased unit cost" value={`$${data.unitCost.toFixed(3)} / kWh`} />
            </div>

            {selected === "overview" && (
              <div className="space-y-4 leading-[1.65] text-[var(--ink-muted)]">
                <p>
                  This report consolidates the selected records for {facilityName} over{" "}
                  {period.label.toLowerCase()}.
                </p>
                <p>
                  Total consumption is <strong className="font-medium text-[var(--ink)]">{formatNumber(data.consumption)} kWh</strong>,
                  with purchased expenditure of{" "}
                  <strong className="font-medium text-[var(--ink)]">{formatCurrency(data.expenditure)}</strong>.
                  Compared with the baseline, selected consumption is{" "}
                  {formatPercent(data.baseline > 0 ? ((data.consumption - data.baseline) / data.baseline) * 100 : 0)}.
                </p>
                <p>
                  The full text file includes monthly totals, source shares, and facility figures for
                  the current filter selection.
                </p>
              </div>
            )}

            {selected === "consumption" && (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[360px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[var(--line)] font-mono text-[10px] uppercase text-[var(--ink-soft)]">
                      <th className="pb-2 pr-4 font-medium">Month</th>
                      <th className="pb-2 pr-4 text-right font-medium">Consumption</th>
                      <th className="pb-2 text-right font-medium">Baseline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)] font-mono tabular-nums">
                    {data.monthly.map((m) => (
                      <tr key={m.month}>
                        <td className="py-2.5 pr-4">{m.month}</td>
                        <td className="py-2.5 pr-4 text-right">{formatNumber(m.consumptionKwh)} kWh</td>
                        <td className="py-2.5 text-right text-[var(--ink-muted)]">{formatNumber(m.baselineKwh)} kWh</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {selected === "expenditure" && (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[var(--line)] font-mono text-[10px] uppercase text-[var(--ink-soft)]">
                      <th className="pb-2 pr-4 font-medium">Source / facility</th>
                      <th className="pb-2 text-right font-medium">Cost</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)] font-mono tabular-nums">
                    {data.mix.filter((s) => s.costUsd > 0).map((s) => (
                      <tr key={s.id}>
                        <td className="py-2.5 pr-4">{s.label}</td>
                        <td className="py-2.5 text-right">{formatCurrency(s.costUsd)}</td>
                      </tr>
                    ))}
                    {data.facilityBreakdown.map((f) => (
                      <tr key={f.id}>
                        <td className="py-2.5 pr-4 text-[var(--ink-muted)]">{f.shortName}</td>
                        <td className="py-2.5 text-right text-[var(--ink-muted)]">{formatCurrency(f.costUsd)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {selected === "facilities" && (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[var(--line)] font-mono text-[10px] uppercase text-[var(--ink-soft)]">
                      <th className="pb-2 pr-4 font-medium">Facility</th>
                      <th className="pb-2 pr-4 text-right font-medium">kWh/m²</th>
                      <th className="pb-2 text-right font-medium">Vs baseline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)] font-mono tabular-nums">
                    {data.facilityBreakdown.map((f) => (
                      <tr key={f.id}>
                        <td className="py-2.5 pr-4 font-sans">{f.shortName}</td>
                        <td className="py-2.5 pr-4 text-right">{f.intensity.toFixed(1)}</td>
                        <td className="py-2.5 text-right">{formatPercent(f.variancePct)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {selected === "sources" && (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[var(--line)] font-mono text-[10px] uppercase text-[var(--ink-soft)]">
                      <th className="pb-2 pr-4 font-medium">Source</th>
                      <th className="pb-2 pr-4 text-right font-medium">Consumption</th>
                      <th className="pb-2 text-right font-medium">Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)] font-mono tabular-nums">
                    {data.mix.map((s) => (
                      <tr key={s.id}>
                        <td className="py-2.5 pr-4 font-sans">{s.label}</td>
                        <td className="py-2.5 pr-4 text-right">{formatNumber(s.consumptionKwh)} kWh</td>
                        <td className="py-2.5 text-right">{formatPercent(s.share)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <p className="border-t border-[var(--line)] pt-4 text-[12px] text-[var(--ink-soft)]">
              Report generated locally in your browser from the current selection.
            </p>
          </div>
        </Panel>
      </div>
    </div>
  );
}

function PreviewStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-[var(--line)] bg-[var(--bg-subtle)] px-3.5 py-3">
      <p className="text-[11px] text-[var(--ink-muted)]">{label}</p>
      <p className="mt-1 font-mono text-[16px] tabular-nums text-[var(--ink)]">{value}</p>
    </div>
  );
}
