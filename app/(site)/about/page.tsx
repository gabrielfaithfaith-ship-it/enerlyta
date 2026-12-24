import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About",
  description:
    "The mission and AI-first product philosophy behind Enerlyta: making complex energy information understandable and actionable for global organisations.",
};

const principles = [
  {
    title: "Transparent AI, not a black box",
    body: "Energy decisions depend on figures people can check. AI findings should show their calculations, units, and assumptions rather than hide them behind a single score.",
  },
  {
    title: "Operational and financial context together",
    body: "Consumption and expenditure are two views of the same activity. Separating them into different teams' spreadsheets makes AI interpretation of both harder to ground.",
  },
  {
    title: "AI detects patterns; people decide",
    body: "An AI-detected anomaly deserves a clear next step, not an unsupported claim about equipment condition or guaranteed savings.",
  },
  {
    title: "Built for a global market",
    body: "Energy mix, measurement conventions, currencies, and tariff structures differ by location. AI-assisted analysis should describe its basis rather than assume one region's rules.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Enerlyta"
        title="Making energy intelligence actionable."
        description="Enerlyta is an AI-powered energy intelligence platform that helps organisations understand, analyse and optimise their energy operations through intelligent insights, predictive analytics and data-driven recommendations."
      />

      <section className="container-shell py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
          <div>
            <p className="section-kicker">Mission</p>
            <h2 className="mt-5 text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-balance">
              Better energy decisions start with AI-grounded intelligence.
            </h2>
          </div>
          <div className="space-y-5 text-[15px] leading-[1.7] text-[var(--ink-muted)]">
            <p className="text-pretty">
              Organisations with meaningful energy use often have more data than ever, yet still
              struggle to answer straightforward questions. Bills, meter logs, fuel records, and
              on-site generation reports rarely line up in unit, timing, or context.
            </p>
            <p className="text-pretty">
              Our aim is to bring that information into one AI-powered experience that detects
              unusual patterns, explains why the figures look the way they do, and prioritises which
              questions deserve attention first.
            </p>
            <p className="text-pretty">
              This release is a public product preview: the website you are reading, plus a
              self-guided interactive demo of the full AI intelligence workspace.
            </p>
          </div>
        </div>

        <div className="mt-20">
          <p className="section-kicker">Product philosophy</p>
          <div className="mt-8 grid border-t border-l border-[var(--line)] md:grid-cols-2">
            {principles.map((principle, index) => (
              <div key={principle.title} className="border-r border-b border-[var(--line)] p-7 md:p-9">
                <span className="font-mono text-[12px] text-[var(--brand-deep)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-[18px] font-semibold leading-[1.3]">{principle.title}</h3>
                <p className="mt-3 max-w-[48ch] text-[14px] leading-[1.65] text-[var(--ink-muted)]">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-10">
          <ButtonLink href="/demo">Explore the demo</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact the team
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
