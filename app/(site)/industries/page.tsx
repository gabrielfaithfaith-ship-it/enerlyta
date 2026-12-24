import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Representative scenarios for how different sectors use AI-powered energy intelligence — not customer case studies.",
};

const industries = [
  {
    id: "commercial-real-estate",
    name: "Commercial real estate",
    scenario:
      "Portfolio owners and facility managers need to compare energy performance across buildings with different tenants, operating hours, and local tariffs.",
    questions: [
      "Which buildings account for the largest share of portfolio consumption and spend?",
      "How does cost per unit vary across sites, and what explains the difference?",
      "Where do AI-detected consumption anomalies warrant a closer operational review?",
    ],
  },
  {
    id: "hospitality",
    name: "Hospitality",
    scenario:
      "Hotels operate continuously, with demand shaped by occupancy, seasonal climate, kitchen schedules, and after-hours systems.",
    questions: [
      "How does consumption change between peak and low-occupancy periods?",
      "What share of electricity use occurs outside core guest activity hours?",
      "How do gas and electricity costs move relative to each other across the year?",
    ],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    scenario:
      "Production sites combine process loads, shift patterns, backup generation, and sometimes on-site solar or storage.",
    questions: [
      "How does energy use align with production schedules and shift changes?",
      "What drives changes in generator fuel consumption and cost?",
      "How much site demand is met by on-site generation at different times of year?",
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    scenario:
      "Clinical facilities require continuous operation, making visibility into baselines and unusual deviations especially important.",
    questions: [
      "Which areas or periods do AI-detected anomalies flag against expected demand baselines?",
      "How is expenditure distributed across electricity, gas, and backup fuel?",
      "What context is needed before interpreting a change as an operational issue?",
    ],
  },
  {
    id: "retail",
    name: "Retail",
    scenario:
      "Multi-site retail operators manage many smaller footprints with different local rates, trading hours, and climate conditions.",
    questions: [
      "How do comparable stores perform on a normalised basis?",
      "Where do out-of-hours consumption patterns appear across the estate?",
      "How do local unit rates affect total expenditure comparisons?",
    ],
  },
  {
    id: "logistics",
    name: "Logistics & warehousing",
    scenario:
      "Distribution centres have large envelopes, material-handling loads, and cold-storage or charging demands that shape peak exposure.",
    questions: [
      "When do daily and monthly demand peaks occur, and how stable are they?",
      "How do energy costs per square metre compare across warehouses?",
      "What AI-powered demand outlook should be considered before seasonal volume changes?",
    ],
  },
  {
    id: "education",
    name: "Education & institutional facilities",
    scenario:
      "Campuses combine teaching spaces, laboratories, residences, and sports facilities on academic calendars that differ sharply from commercial schedules.",
    questions: [
      "How does consumption shift between term time, holidays, and weekends?",
      "Which campus buildings drive the largest share of total energy use?",
      "How do multiple energy sources contribute across the academic year?",
    ],
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        kicker="AI across industries"
        title="AI energy intelligence for different operations."
        description="How different sectors put AI intelligence to work: the operational context that shapes their energy questions, and what teams investigate first."
      />

      <section className="container-shell py-16 md:py-20">
        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {industries.map((industry, index) => (
            <article
              key={industry.id}
              id={industry.id}
              className="scroll-mt-24 grid gap-6 py-10 md:grid-cols-[60px_0.9fr_1.1fr] md:gap-10"
            >
              <span className="font-mono text-[12px] text-[var(--brand-deep)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.015em]">
                  {industry.name}
                </h2>
                <p className="mt-3 text-[14px] leading-[1.65] text-[var(--ink-muted)] text-pretty">
                  {industry.scenario}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase text-[var(--ink-soft)]">Questions AI helps teams investigate</p>
                <ul className="mt-3 space-y-2.5">
                  {industry.questions.map((q) => (
                    <li key={q} className="flex gap-3 text-[14px] leading-[1.6] text-[var(--ink)]">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-[var(--brand)]" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
