"use client";

import { useState } from "react";
import { findings, filterFindings } from "@/data/demo/insights";
import { getFacility } from "@/data/demo/organisation";
import { useDemo } from "@/components/demo/DemoContext";
import { InsightLabel, Panel, PriorityTag } from "@/components/demo/Primitives";
import { cn } from "@/lib/utils";

type Category = "all" | "consumption" | "cost" | "performance";
const categories: { id: Category; label: string }[] = [
  { id: "all", label: "All AI findings" },
  { id: "consumption", label: "Consumption" },
  { id: "cost", label: "Cost" },
  { id: "performance", label: "Performance" },
];

export default function IntelligencePage() {
  const { facilityId } = useDemo();
  const [category, setCategory] = useState<Category>("all");
  const [selectedId, setSelectedId] = useState<string>(findings[0].id);

  const results = filterFindings(category, facilityId);
  const selected = results.find((f) => f.id === selectedId) ?? results[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[70ch] text-[13px] leading-[1.6] text-[var(--ink-muted)]">
          Each AI-detected finding explains the pattern identified in the records, why it matters,
          its potential operational impact, and the recommended investigation — a prompt for
          review, not a confirmed diagnosis.
        </p>
        <InsightLabel />
      </div>

      <div className="flex flex-wrap gap-1 border-b border-[var(--line)]" role="tablist" aria-label="Finding category">
        {categories.map((tab) => {
          const active = category === tab.id;
          const count = filterFindings(tab.id, facilityId).length;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(tab.id)}
              className={cn(
                "-mb-px border-b-2 px-4 py-2.5 text-[13px] transition-colors duration-150",
                active
                  ? "border-[var(--brand)] font-medium text-[var(--ink)]"
                  : "border-transparent text-[var(--ink-muted)] hover:text-[var(--ink)]"
              )}
            >
              {tab.label} <span className="ml-1 font-mono text-[11px] text-[var(--ink-soft)]">{count}</span>
            </button>
          );
        })}
      </div>

      {results.length === 0 ? (
        <Panel>
          <p className="text-[13px] text-[var(--ink-muted)]">
            No AI findings match the selected category and facility. Choose another category or set
            the facility filter to all facilities.
          </p>
        </Panel>
      ) : (
        <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
          <Panel title="AI finding feed" subtitle={`${results.length} findings`}>
            <ul className="divide-y divide-[var(--line)]">
              {results.map((finding) => {
                const active = selected?.id === finding.id;
                return (
                  <li key={finding.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(finding.id)}
                      aria-current={active ? "true" : undefined}
                      className={cn(
                        "w-full py-4 pl-3 text-left transition-colors duration-150",
                        active
                          ? "border-l-2 border-[var(--brand)] bg-[var(--brand-soft)]"
                          : "border-l-2 border-transparent hover:bg-[var(--bg-subtle)]"
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <PriorityTag priority={finding.priority} />
                        <span className="font-mono text-[10px] uppercase text-[var(--ink-soft)]">
                          {finding.category}
                        </span>
                      </div>
                      <p className="mt-2 text-[14px] font-medium text-[var(--ink)]">{finding.title}</p>
                      <p className="mt-1 text-[11px] text-[var(--ink-muted)]">{finding.context}</p>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Panel>

          {selected && (
            <Panel title={selected.title} subtitle={selected.context} action={<InsightLabel />}>
              <div className="space-y-6 text-[14px] leading-[1.65]">
                <div>
                  <h3 className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">What AI detected</h3>
                  <p className="mt-2 text-[var(--ink)]">{selected.observation}</p>
                </div>
                <div className="border-t border-[var(--line)] pt-5">
                  <h3 className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Why it matters &amp; potential impact</h3>
                  <p className="mt-2 text-[var(--ink-muted)]">{selected.whyItMatters}</p>
                </div>
                <div className="border-t border-[var(--line)] pt-5">
                  <h3 className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Recommended investigation</h3>
                  <p className="mt-2 text-[var(--ink-muted)]">{selected.nextStep}</p>
                </div>
                <div className="grid gap-4 border-t border-[var(--line)] pt-5 sm:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Related facility</h3>
                    <p className="mt-1.5 text-[var(--ink)]">{getFacility(selected.facilityId)?.name}</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Priority</h3>
                    <div className="mt-1.5"><PriorityTag priority={selected.priority} /></div>
                  </div>
                </div>
                <p className="border-l-2 border-[var(--line-strong)] bg-[var(--bg-subtle)] px-4 py-3 text-[12px] text-[var(--ink-muted)]">
                  {selected.caveat}
                </p>
              </div>
            </Panel>
          )}
        </div>
      )}
    </div>
  );
}
