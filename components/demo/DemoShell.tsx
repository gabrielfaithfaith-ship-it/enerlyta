"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Info, Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { demoNav, demoPageMeta } from "@/config/navigation";
import type { FacilityId, PeriodId } from "@/data/demo/types";
import { siteConfig } from "@/config/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { DemoProvider, useDemo } from "./DemoContext";
import { cn } from "@/lib/utils";

export function DemoShell({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <DemoShellInner>{children}</DemoShellInner>
    </DemoProvider>
  );
}

function DemoShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useDemo();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  const activeKey =
    demoNav.flatMap((g) => g.items).find((item) => item.href === pathname)?.key ?? "overview";
  const meta = demoPageMeta[activeKey] ?? demoPageMeta.overview;

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-[var(--line)] px-5">
        <BrandMark href="/" />
        <span className="font-mono text-[10px] text-[var(--ink-soft)]">v0.1</span>
      </div>
      <div className="border-b border-[var(--line)] px-5 py-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-soft)]">
          AI intelligence demo
        </p>
        <p className="mt-1 text-[13px] font-medium text-[var(--ink)]">{siteConfig.demoOrganisation}</p>
        <p className="mt-0.5 text-[11px] text-[var(--ink-muted)]">AI portfolio workspace</p>
      </div>

      <nav aria-label="Demo navigation" className="flex-1 overflow-y-auto px-3 py-4">
        {demoNav.map((group) => (
          <div key={group.title} className="mb-5">
            <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-soft)]">
              {group.title}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = item.key === activeKey;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileNavOpen(false)}
                      className={cn(
                        "flex items-center rounded-[4px] border-l-2 px-3 py-2 text-[13px] transition-colors duration-150",
                        active
                          ? "border-[var(--brand)] bg-[var(--brand-soft)] font-medium text-[var(--ink)]"
                          : "border-transparent text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-[var(--line)] p-4">
        <Link
          href="/contact"
          className="flex items-center justify-between rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-2.5 text-[13px] font-medium text-[var(--ink)] hover:border-[var(--brand)]"
        >
          Contact the team
          <ArrowUpRight className="size-4 text-[var(--brand-deep)]" aria-hidden="true" />
        </Link>
        <Link
          href="/"
          className="mt-2 block px-3 py-1 text-[12px] text-[var(--ink-muted)] hover:text-[var(--ink)]"
        >
          Back to public website
        </Link>
      </div>
    </div>
  );

  return (
    <div className={cn("flex min-h-dvh bg-[var(--bg)] text-[var(--ink)]", theme === "dark" && "demo-dark")}>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh w-[248px] shrink-0 border-r border-[var(--line)] bg-[var(--surface)] lg:block">
        {sidebar}
      </aside>

      {/* Mobile drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation overlay"
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-[280px] max-w-[85vw] border-r border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow)]">
            <button
              type="button"
              aria-label="Close navigation"
              className="absolute right-3 top-4 inline-flex size-8 items-center justify-center rounded-[4px] text-[var(--ink-muted)]"
              onClick={() => setMobileNavOpen(false)}
            >
              <X className="size-5" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--bg)]">
          <div className="flex min-h-16 flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-7">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                className="inline-flex size-9 items-center justify-center rounded-[4px] border border-[var(--line)] lg:hidden"
                aria-label="Open navigation"
                aria-expanded={mobileNavOpen}
                onClick={() => setMobileNavOpen(true)}
              >
                <Menu className="size-5" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <h1 className="truncate text-[16px] font-semibold tracking-[-0.01em]">{meta.title}</h1>
                </div>
                <p className="mt-0.5 hidden truncate text-[12px] text-[var(--ink-muted)] md:block">
                  {meta.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setInfoOpen((v) => !v)}
                aria-expanded={infoOpen}
                aria-controls="demo-info-panel"
                aria-label="About this AI workspace"
                className="inline-flex size-9 items-center justify-center rounded-[4px] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <Info className="size-4" />
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
                className="inline-flex size-9 items-center justify-center rounded-[4px] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
              </button>
              <Link
                href="/contact"
                className="hidden h-9 items-center rounded-[4px] bg-[var(--brand)] px-3 text-[13px] font-medium text-white hover:bg-[var(--brand-deep)] sm:inline-flex"
              >
                Contact the team
              </Link>
            </div>
          </div>

          <FilterBar />

          {infoOpen && (
            <div
              id="demo-info-panel"
              className="border-t border-[var(--line)] bg-[var(--brand-soft)] px-4 py-3 text-[12px] leading-[1.6] text-[var(--ink-muted)] md:px-7"
            >
              <p className="font-medium text-[var(--ink)]">About this AI workspace</p>
              <p className="mt-1 max-w-[95ch]">
                This AI intelligence workspace runs on a built-in dataset — no live meters, utility
                accounts, or real buildings are connected. Findings and projections are precomputed
                for demonstration. No account is required to explore.
              </p>
            </div>
          )}
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 md:px-7 md:py-8">
          {children}
          <p className="mt-10 border-t border-[var(--line)] pt-4 font-mono text-[11px] text-[var(--ink-soft)]">
            Enerlyta AI intelligence demo · Northstar Properties
          </p>
        </main>
      </div>
    </div>
  );
}

function FilterBar() {
  const { facilityId, periodId, setFacilityId, setPeriodId } = useDemo();
  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-[var(--line)] bg-[var(--bg-subtle)] px-4 py-2.5 md:px-7">
      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-soft)]">
        Intelligence scope
      </span>
      <label className="flex items-center gap-2 text-[12px] text-[var(--ink-muted)]">
        <span className="sr-only">Facility</span>
        <select
          aria-label="Facility"
          value={facilityId}
          onChange={(e) => setFacilityId(e.target.value as FacilityId)}
          className="h-8 rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] px-2 text-[12px] text-[var(--ink)]"
        >
          <option value="all">All facilities</option>
          <option value="central-hotel">Northstar Central Hotel</option>
          <option value="industrial-park">Northstar Industrial Park</option>
          <option value="business-centre">Northstar Business Centre</option>
        </select>
      </label>
      <label className="flex items-center gap-2 text-[12px] text-[var(--ink-muted)]">
        <span className="sr-only">Reporting period</span>
        <select
          aria-label="Reporting period"
          value={periodId}
          onChange={(e) => setPeriodId(e.target.value as PeriodId)}
          className="h-8 rounded-[4px] border border-[var(--line-strong)] bg-[var(--surface)] px-2 text-[12px] text-[var(--ink)]"
        >
          <option value="last-3">Last 3 months</option>
          <option value="last-6">Last 6 months</option>
          <option value="last-12">Last 12 months</option>
        </select>
      </label>
      <span className="ml-auto hidden font-mono text-[11px] text-[var(--ink-soft)] md:inline">
        USD · kWh
      </span>
    </div>
  );
}
