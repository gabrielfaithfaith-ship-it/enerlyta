import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "How Enerlyta's AI-powered energy intelligence platform detects anomalies, identifies inefficiencies, forecasts demand, and surfaces optimisation opportunities.",
};

const solutions = [
  {
    title: "AI-powered consumption analysis",
    problem: "Usage is spread across bills, meters, and on-site generation, making it hard to see total demand or when it peaks.",
    data: "Metered consumption by facility, source, and reporting period",
    analysis: "AI trend analysis, source shares, peak detection, and baseline comparisons",
    value: "A shared, unit-consistent picture of how much energy is used and where demand concentrates.",
    href: "/demo/consumption",
  },
  {
    title: "Intelligent expenditure analysis",
    problem: "Finance teams see total spend but often lack a clear link between cost, consumption, and local rate context.",
    data: "Utility and fuel spend paired with consumption records and unit rates",
    analysis: "AI cost attribution by source and facility, cost per purchased unit, and spending trends",
    value: "Cost discussions grounded in the same figures used by operations, with explicit rate assumptions.",
    href: "/demo/expenditure",
  },
  {
    title: "AI-powered facility performance intelligence",
    problem: "Large sites naturally use more energy, so raw totals do not show how facilities compare on a fair basis.",
    data: "Consumption, facility floor area, operating context, and defined baselines",
    analysis: "Energy intensity, portfolio comparisons, and AI-detected unusual-pattern indicators",
    value: "Defined indicators that tell teams what is being compared and against which basis.",
    href: "/demo/performance",
  },
  {
    title: "AI-powered energy forecasting",
    problem: "Planning discussions need a structured way to consider possible future demand and spend without presenting guesses as facts.",
    data: "Historical consumption and expenditure records",
    analysis: "Precomputed projections with stated assumptions and ranges",
    value: "A transparent starting point for predictive scenario discussion, clearly separated from recorded history.",
    href: "/demo/forecasting",
  },
  {
    title: "Intelligent energy-source analysis",
    problem: "Grid supply, fuels, solar generation, and storage are often reported in incompatible units and schedules.",
    data: "Source-level consumption and cost records where available",
    analysis: "AI-normalised source mix and contribution shares",
    value: "A consistent view of what each energy source contributes, with measurement basis made explicit.",
    href: "/demo/sources",
  },
  {
    title: "AI-identified optimisation opportunities",
    problem: "Teams need a way to move from a long list of observations to a small set of questions worth investigating first.",
    data: "Findings, baselines, cost context, and facility records",
    analysis: "AI priority ranking, supporting evidence, and explicit impact assumptions",
    value: "A prioritised investigation list that distinguishes suggestions from confirmed actions or savings.",
    href: "/demo/optimisation",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        kicker="AI solutions"
        title="Turn energy data into AI-guided answers."
        description="Each AI solution connects an operational or financial question to the data required, the analysis applied, and the insight a team can act on."
        aside={
          <ButtonLink href="/demo" size="md">
            Explore the demo
          </ButtonLink>
        }
      />

      <section className="container-shell py-16 md:py-20">
        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {solutions.map((solution, index) => (
            <article key={solution.title} className="grid gap-6 py-9 md:grid-cols-[60px_1fr_1fr] md:gap-10">
              <span className="font-mono text-[12px] text-[var(--brand-deep)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-[21px] font-semibold leading-[1.25] tracking-[-0.015em]">
                  {solution.title}
                </h2>
                <p className="mt-3 text-[14px] leading-[1.65] text-[var(--ink-muted)] text-pretty">
                  <span className="font-medium text-[var(--ink)]">The problem: </span>
                  {solution.problem}
                </p>
                <div className="mt-6">
                  <ButtonLink href={solution.href} variant="secondary" size="sm">
                    Explore AI view
                  </ButtonLink>
                </div>
              </div>
              <dl className="space-y-4 text-[14px] leading-[1.6]">
                <div>
                  <dt className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Relevant data</dt>
                  <dd className="mt-1 text-[var(--ink-muted)]">{solution.data}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Analysis</dt>
                  <dd className="mt-1 text-[var(--ink-muted)]">{solution.analysis}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">AI-generated insight</dt>
                  <dd className="mt-1 text-[var(--ink)]">{solution.value}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
