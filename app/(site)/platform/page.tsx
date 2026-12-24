import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { PillarVisual, IntelligenceVisual } from "@/components/marketing/PillarVisual";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "Explore Enerlyta's six connected intelligence pillars for energy consumption, cost, performance, sources, forecasting, and optimisation.",
};

const pillars = [
  {
    id: "consumption",
    title: "Energy consumption intelligence",
    summary: "Know how much energy is used, when it is used, and how the pattern varies.",
    inputs: "Metered electricity, gas, generator fuel, and on-site generation records",
    analysis: "Monthly and daily trends, source shares, peak periods, and baseline comparisons",
    outputs: "Consumption totals, trend views, and peak-period context",
    demoHref: "/demo/consumption",
  },
  {
    id: "expenditure",
    title: "Energy cost intelligence",
    summary: "Connect physical energy use to what it costs, with unit rates and drivers kept visible.",
    inputs: "Utility spend, fuel costs, and recorded or assumed unit rates",
    analysis: "Cost by source and facility, cost per unit, and spending trends",
    outputs: "Expenditure summaries and clearly explained cost drivers",
    demoHref: "/demo/expenditure",
  },
  {
    id: "performance",
    title: "Energy performance intelligence",
    summary: "Compare facilities on defined indicators rather than impression or total size alone.",
    inputs: "Consumption records, facility context, floor area, and baselines",
    analysis: "Energy intensity, facility comparisons, and unusual-pattern detection",
    outputs: "Defined indicators and patterns flagged for investigation",
    demoHref: "/demo/performance",
  },
  {
    id: "forecasting",
    title: "Predictive energy intelligence",
    summary: "Explore possible future demand and expenditure with a clear line between history and projection.",
    inputs: "Historical consumption and expenditure records",
    analysis: "Precomputed projections with stated assumptions and ranges",
    outputs: "Scenario outlooks with explicit uncertainty context",
    demoHref: "/demo/forecasting",
  },
  {
    id: "sources",
    title: "Energy source intelligence",
    summary: "Understand the contribution of every available energy source in a consistent unit.",
    inputs: "Grid, gas, generator, solar, and battery records where available",
    analysis: "Source mix, contribution shares, and measurement-basis comparison",
    outputs: "Source breakdowns with clear unit and availability notes",
    demoHref: "/demo/sources",
  },
  {
    id: "optimisation",
    title: "Energy optimisation intelligence",
    summary: "Move from observation to prioritised questions worth investigating.",
    inputs: "Findings, baselines, cost context, and facility records",
    analysis: "Priority ranking, supporting evidence, and explicit impact assumptions",
    outputs: "Prioritised opportunities with observation, rationale, and next step",
    demoHref: "/demo/optimisation",
  },
];

export default function PlatformPage() {
  return (
    <>
      <PageHero
        kicker="Platform overview"
        title="A connected view of energy operations."
        description="Six intelligence pillars built around the same underlying energy records, so consumption, cost, performance, and future scenarios stay consistent with one another."
        aside={
          <ButtonLink href="/demo" size="md">
            Explore the demo
          </ButtonLink>
        }
      />

      <section className="container-shell py-16 md:py-20">
        <div className="grid border-t border-l border-[var(--line)] md:grid-cols-2">
          {pillars.map((pillar, index) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="scroll-mt-24 border-r border-b border-[var(--line)] p-6 md:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] text-[var(--brand-deep)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h2 className="mt-5 text-[21px] font-semibold leading-[1.25] tracking-[-0.015em]">
                {pillar.title}
              </h2>
              <p className="mt-2.5 max-w-[50ch] text-[15px] leading-[1.6] text-[var(--ink-muted)]">
                {pillar.summary}
              </p>

              <div className="mt-6">
                <PillarVisual id={pillar.id} />
              </div>

              <dl className="mt-6 divide-y divide-[var(--line)] border-t border-[var(--line)] text-[13px]">
                <div className="grid gap-1 py-2.5 sm:grid-cols-[110px_1fr]">
                  <dt className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Inputs</dt>
                  <dd className="text-[var(--ink-muted)]">{pillar.inputs}</dd>
                </div>
                <div className="grid gap-1 py-2.5 sm:grid-cols-[110px_1fr]">
                  <dt className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Analysis</dt>
                  <dd className="text-[var(--ink-muted)]">{pillar.analysis}</dd>
                </div>
                <div className="grid gap-1 py-2.5 sm:grid-cols-[110px_1fr]">
                  <dt className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Outputs</dt>
                  <dd className="text-[var(--ink-muted)]">{pillar.outputs}</dd>
                </div>
              </dl>

              <div className="mt-5">
                <ButtonLink href={pillar.demoHref} variant="secondary" size="sm">
                  Open in interactive demo
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[var(--line)] bg-[var(--bg-subtle)]">
        <div className="container-shell grid gap-10 py-16 md:grid-cols-[0.9fr_1.1fr] md:items-center md:py-20">
          <div>
            <p className="section-kicker">Intelligence centre</p>
            <h2 className="mt-5 text-[clamp(1.7rem,3vw,2.3rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-balance">
              Explanations that show their working.
            </h2>
            <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.65] text-[var(--ink-muted)] text-pretty">
              Each finding connects an observation to the data behind it, why it matters, and a
              suggested next step. Patterns are treated as prompts for investigation, not confirmed
              diagnoses.
            </p>
            <div className="mt-6">
              <ButtonLink href="/demo/intelligence" size="sm">
                Explore findings
              </ButtonLink>
            </div>
          </div>
          <IntelligenceVisual />
        </div>
      </section>
    </>
  );
}
