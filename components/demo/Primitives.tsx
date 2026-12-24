"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { sourceOrder, sources } from "@/data/demo/organisation";
import { useDemo } from "./DemoContext";

export function Panel({
  title,
  subtitle,
  action,
  children,
  className,
}: {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-[4px] border border-[var(--line)] bg-[var(--surface)]", className)}>
      {(title || subtitle || action) && (
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--line)] px-5 py-4">
          <div>
            {title && <h2 className="text-[14px] font-semibold text-[var(--ink)]">{title}</h2>}
            {subtitle && <p className="mt-1 text-[12px] text-[var(--ink-muted)]">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function MetricTile({
  label,
  value,
  meta,
  tone,
}: {
  label: string;
  value: string;
  meta?: string;
  tone?: "default" | "brand";
}) {
  return (
    <div className="rounded-[4px] border border-[var(--line)] bg-[var(--surface)] px-5 py-4">
      <p className="text-[12px] text-[var(--ink-muted)]">{label}</p>
      <p
        className={cn(
          "mt-2 font-mono text-[22px] font-medium leading-[1.2] tabular-nums md:text-[26px]",
          tone === "brand" ? "text-[var(--brand-deep)]" : "text-[var(--ink)]"
        )}
      >
        {value}
      </p>
      {meta && <p className="mt-1.5 text-[11px] text-[var(--ink-soft)]">{meta}</p>}
    </div>
  );
}

export function PriorityTag({ priority }: { priority: "high" | "medium" | "low" }) {
  const styles = {
    high: "border-[var(--critical)]/30 bg-[rgba(196,72,63,0.08)] text-[var(--critical)]",
    medium: "border-[var(--warning)]/35 bg-[rgba(183,121,31,0.08)] text-[var(--warning)]",
    low: "border-[var(--line-strong)] bg-[var(--bg-subtle)] text-[var(--ink-muted)]",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[3px] border px-2 py-0.5 font-mono text-[10px] uppercase",
        styles[priority]
      )}
    >
      {priority}
    </span>
  );
}

export function SourceFilter() {
  const { source, setSource } = useDemo();
  return (
    <label className="inline-flex items-center gap-2 text-[12px] text-[var(--ink-muted)]">
      <span>Energy source</span>
      <select
        aria-label="Filter by energy source"
        value={source}
        onChange={(e) => setSource(e.target.value as "all" | keyof typeof sources)}
        className="h-8 rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] px-2 text-[12px] text-[var(--ink)]"
      >
        <option value="all">All available sources</option>
        {sourceOrder.map((id) => (
          <option key={id} value={id}>
            {sources[id].label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function InsightLabel() {
  return (
    <span className="inline-flex items-center rounded-[3px] border border-[var(--brand-pale)] bg-[var(--brand-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--brand-deep)]">
      AI-detected insight
    </span>
  );
}
