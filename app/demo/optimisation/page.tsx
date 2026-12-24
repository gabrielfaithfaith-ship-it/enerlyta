"use client";

import { useState } from "react";
import { recommendations } from "@/data/demo/recommendations";
import { getFacility } from "@/data/demo/organisation";
import { useDemo } from "@/components/demo/DemoContext";
import { Panel, PriorityTag } from "@/components/demo/Primitives";
import { cn } from "@/lib/utils";

type PriorityFilter = "all" | "high" | "medium" | "low";
type CategoryFilter = "all" | "consumption" | "cost" | "performance" | "source";

export default function OptimisationPage() {
  const { facilityId } = useDemo();
  const [priority, setPriority] = useState<PriorityFilter>("all");
  const [category, setCategory] = useState<CategoryFilter>("all");

  const results = recommendations.filter(
    (r) =>
      (facilityId === "all" || r.facilityId === facilityId) &&
      (priority === "all" || r.priority === priority) &&
      (category === "all" || r.category === category)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-[75ch] text-[13px] leading-[1.6] text-[var(--ink-muted)]">
          AI-identified optimisation opportunities, ranked by priority. Each states its evidence and
          assumptions — suggestions to review, not confirmed actions or guaranteed savings.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[var(--line)] py-3">
        <div className="inline-flex flex-wrap gap-1" role="group" aria-label="Filter by priority">
          {(["all", "high", "medium", "low"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              aria-pressed={priority === p}
              className={cn(
                "rounded-[3px] px-3 py-1.5 text-[12px] capitalize transition-colors duration-150",
                priority === p
                  ? "bg-[var(--ink)] font-medium text-[var(--bg)]"
                  : "text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
              )}
            >
              {p === "all" ? "All priorities" : p}
            </button>
          ))}
        </div>
        <label className="inline-flex items-center gap-2 text-[12px] text-[var(--ink-muted)]">
          <span>Category</span>
          <select
            aria-label="Filter opportunities by category"
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryFilter)}
            className="h-8 rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] px-2 text-[12px] text-[var(--ink)]"
          >
            <option value="all">All categories</option>
            <option value="consumption">Consumption</option>
            <option value="cost">Cost</option>
            <option value="performance">Performance</option>
            <option value="source">Source</option>
          </select>
        </label>
      </div>

      {results.length === 0 ? (
        <Panel>
          <p className="text-[13px] text-[var(--ink-muted)]">
            No AI-identified opportunities match these filters. Try another priority or category, or
            select all facilities in the top bar.
          </p>
        </Panel>
      ) : (
        <div className="space-y-4">
          {results.map((item, index) => (
            <article
              key={item.id}
              className="rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-5 md:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-[12px] text-[var(--brand-deep)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <PriorityTag priority={item.priority} />
                      <span className="font-mono text-[10px] uppercase text-[var(--ink-soft)]">
                        {item.category}
                      </span>
                    </div>
                    <h2 className="mt-2 text-[17px] font-semibold leading-[1.3] tracking-[-0.01em]">
                      {item.opportunity}
                    </h2>
                    <p className="mt-1 text-[12px] text-[var(--ink-muted)]">
                      {getFacility(item.facilityId)?.name} · AI-identified for investigation
                    </p>
                  </div>
                </div>
              </div>

              <dl className="mt-5 grid gap-5 border-t border-[var(--line)] pt-5 text-[13px] md:grid-cols-3">
                <div>
                  <dt className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Evidence</dt>
                  <dd className="mt-1.5 leading-[1.6] text-[var(--ink-muted)]">{item.evidence}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Recommended investigation</dt>
                  <dd className="mt-1.5 leading-[1.6] text-[var(--ink-muted)]">{item.action}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Estimated impact &amp; assumption</dt>
                  <dd className="mt-1.5 leading-[1.6] text-[var(--ink)]">{item.impact}</dd>
                  <dd className="mt-1.5 text-[12px] leading-[1.55] text-[var(--ink-soft)]">
                    {item.assumption}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
