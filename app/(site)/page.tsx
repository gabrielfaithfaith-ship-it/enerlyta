import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

const pillars = [
  {
    number: "01",
    title: "AI-powered energy analysis",
    description:
      "AI shows how much energy is used, when demand peaks, and how usage shifts across facilities and reporting periods.",
    href: "/platform#consumption",
  },
  {
    number: "02",
    title: "Cost intelligence",
    description:
      "Connect consumption to expenditure, unit rates, and AI-identified cost drivers so finance and operations work from the same figures.",
    href: "/platform#expenditure",
  },
  {
    number: "03",
    title: "Intelligent anomaly detection",
    description:
      "Compare facilities on defined indicators, establish baselines, and surface unusual patterns that warrant a closer look.",
    href: "/platform#performance",
  },
  {
    number: "04",
    title: "Predictive intelligence",
    description:
      "Explore AI-powered demand and expenditure scenarios with explicit assumptions and a clear historical boundary.",
    href: "/platform#forecasting",
  },
  {
    number: "05",
    title: "Energy source intelligence",
    description:
      "See the contribution of grid supply, fuels, and on-site generation in one consistent unit and visual language.",
    href: "/platform#sources",
  },
  {
    number: "06",
    title: "Operational optimisation",
    description:
      "Turn AI-identified inefficiencies into prioritised opportunities for investigation, each backed by evidence and stated assumptions.",
    href: "/platform#optimisation",
  },
];

const fragmentedSources = [
  "Electricity and gas utility bills",
  "Meter and submeter readings",
  "Generator runtime and fuel logs",
  "Solar generation and inverter records",
  "Battery storage information",
  "Facility and equipment registers",
  "Operational spreadsheets and finance systems",
];

const industries = [
  { name: "Commercial real estate", detail: "Portfolio-wide visibility across diverse tenancies and sites", href: "/industries#commercial-real-estate" },
  { name: "Hospitality", detail: "Around-the-clock consumption and seasonal occupancy patterns", href: "/industries#hospitality" },
  { name: "Manufacturing", detail: "Process demand, shift schedules, and on-site generation", href: "/industries#manufacturing" },
  { name: "Healthcare", detail: "Continuous operations with strict reliability requirements", href: "/industries#healthcare" },
  { name: "Retail", detail: "Multi-site comparisons across varied footprints", href: "/industries#retail" },
  { name: "Logistics & warehousing", detail: "Large operational envelopes and peak-demand exposure", href: "/industries#logistics" },
  { name: "Education & institutions", detail: "Campus-scale energy profiles and seasonal calendars", href: "/industries#education" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <div className="grid-paper pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-shell relative pb-16 pt-16 md:pb-20 md:pt-24">
          <div className="max-w-[820px]">
            <p className="section-kicker">AI-powered energy intelligence platform</p>
            <h1 className="mt-7 max-w-[16ch] text-[clamp(2.6rem,6vw,4.6rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--ink)] text-balance">
              Your energy data has answers. Let AI uncover them.
            </h1>
            <p className="mt-6 max-w-[62ch] text-[17px] leading-[1.6] text-[var(--ink-muted)] text-pretty md:text-[19px]">
              Enerlyta uses artificial intelligence to analyse energy consumption, detect operational
              anomalies, forecast demand and expenditure, and uncover opportunities to improve energy
              performance across your organisation.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/demo" size="md">
                Explore the demo
              </ButtonLink>
              <ButtonLink href="/platform" variant="secondary" size="md">
                Explore the AI platform
              </ButtonLink>
            </div>
          </div>

          <div className="mt-14 md:mt-16">
            <div className="overflow-hidden rounded-[6px] border border-[var(--line-strong)] bg-[var(--surface)] shadow-[var(--shadow)]">
              <Image
                src="/images/demo-overview.png"
                alt="Enerlyta's overview screen showing consumption trend, energy source mix, facility comparison, and detected findings"
                width={1600}
                height={1050}
                priority
                sizes="(min-width: 1320px) 1288px, calc(100vw - 48px)"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The visibility problem */}
      <section className="border-b border-[var(--line)] bg-[var(--bg-subtle)]">
        <div className="container-shell grid gap-12 py-20 md:grid-cols-[0.9fr_1.1fr] md:gap-20 md:py-24">
          <div>
            <p className="section-kicker">The intelligence gap</p>
            <h2 className="mt-5 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-balance">
              Energy answers are buried across disconnected records.
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.65] text-[var(--ink-muted)] text-pretty">
              When bills, meter records, fuel logs, and on-site generation sit in separate systems,
              teams spend their time assembling context instead of acting on AI-detected patterns and
              clear recommendations.
            </p>
          </div>
          <div className="border-t border-[var(--line-strong)]">
            {fragmentedSources.map((source, i) => (
              <div
                key={source}
                className="flex items-baseline gap-5 border-b border-[var(--line)] py-3.5"
              >
                <span className="font-mono text-[11px] text-[var(--brand-deep)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[15px] text-[var(--ink)]">{source}</span>
              </div>
            ))}
            <p className="mt-5 max-w-[56ch] text-[14px] leading-[1.6] text-[var(--ink-muted)] text-pretty">
              Enerlyta uses AI to bring these threads together, showing what changed, where it
              happened, and what to investigate next.
            </p>
          </div>
        </div>
      </section>

      {/* Six pillars */}
      <section className="border-b border-[var(--line)]">
        <div className="container-shell py-20 md:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-[600px]">
              <p className="section-kicker">One AI intelligence platform</p>
              <h2 className="mt-5 text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-balance">
                Six AI intelligence capabilities, one coherent view.
              </h2>
            </div>
            <Link
              href="/platform"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--brand-deep)] hover:text-[var(--ink)]"
            >
              Explore the AI platform <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid border-t border-l border-[var(--line)] md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <Link
                key={pillar.number}
                href={pillar.href}
                className="group flex flex-col justify-between border-r border-b border-[var(--line)] p-7 transition-colors duration-150 hover:bg-[var(--brand-soft)] md:p-8"
              >
                <div>
                  <span className="font-mono text-[12px] text-[var(--brand-deep)]">{pillar.number}</span>
                  <h3 className="mt-6 text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] text-[var(--ink)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 max-w-[38ch] text-[14px] leading-[1.6] text-[var(--ink-muted)]">
                    {pillar.description}
                  </p>
                </div>
                <span className="mt-7 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--ink)]">
                  Explore AI view <ArrowUpRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-[var(--line)] bg-[var(--ink)] text-[#F5F3F0]">
        <div className="container-shell py-20 md:py-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E89A5D]">
            How the AI works
          </p>
          <h2 className="mt-5 max-w-[22ch] text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-balance">
            From fragmented records to AI-generated insights teams can review.
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {[
              {
                step: "01",
                title: "Unify organisational energy intelligence",
                body: "Consumption, cost, source, and facility context are organised on consistent units and reporting periods so AI analysis holds together.",
              },
              {
                step: "02",
                title: "Detect patterns with transparent analysis",
                body: "AI identifies trends, baselines, unusual consumption, and unit-rate drivers from the underlying records, with assumptions stated next to the figures.",
              },
              {
                step: "03",
                title: "Explain and prioritise",
                body: "Each AI-detected finding connects an observation to its potential operational impact and a practical next step for the team to review.",
              },
            ].map((item) => (
              <div key={item.step} className="border-t border-white/15 pt-6">
                <p className="font-mono text-[12px] text-[#E89A5D]">{item.step}</p>
                <h3 className="mt-4 text-[18px] font-semibold leading-[1.3] text-white">{item.title}</h3>
                <p className="mt-3 text-[14px] leading-[1.65] text-[#B5BBBF]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-facility and multi-source */}
      <section className="border-b border-[var(--line)]">
        <div className="container-shell grid gap-12 py-20 md:grid-cols-[1fr_1fr] md:gap-20 md:py-24">
          <div>
            <p className="section-kicker">AI portfolio intelligence</p>
            <h2 className="mt-5 text-[clamp(1.8rem,3.2vw,2.5rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-balance">
              AI intelligence across every building, meter, and fuel.
            </h2>
          </div>
          <div className="space-y-6 text-[15px] leading-[1.65] text-[var(--ink-muted)]">
            <p className="text-pretty">
              A hotel, an industrial site, and an office building do not consume energy in the same
              way. Neither do grid electricity, gas, generator fuel, solar generation, and battery
              storage. AI-led analysis has to hold both dimensions at once.
            </p>
            <p className="text-pretty">
              Switch facility or reporting period and every AI-generated summary, breakdown, and
              comparison updates from the same underlying records.
            </p>
            <ButtonLink href="/demo" variant="secondary" size="sm">
              Explore AI portfolio views
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="border-b border-[var(--line)] bg-[var(--bg-subtle)]">
        <div className="container-shell py-20 md:py-24">
          <div className="max-w-[620px]">
            <p className="section-kicker">AI industry applications</p>
            <h2 className="mt-5 text-[clamp(1.8rem,3.2vw,2.5rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-balance">
              Different operations, different AI energy questions.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[var(--ink-muted)] text-pretty">
              The AI-powered platform is intended for organisations with meaningful energy use,
              multiple sites, or more than one energy source.
            </p>
          </div>
          <div className="mt-10 grid gap-x-10 border-t border-[var(--line-strong)] md:grid-cols-2">
            {industries.map((industry) => (
              <Link
                key={industry.name}
                href={industry.href}
                className="group flex items-center justify-between gap-4 border-b border-[var(--line)] py-4"
              >
                <div>
                  <p className="text-[15px] font-medium text-[var(--ink)] group-hover:text-[var(--brand-deep)]">
                    {industry.name}
                  </p>
                  <p className="mt-0.5 text-[13px] text-[var(--ink-muted)]">{industry.detail}</p>
                </div>
                <ArrowUpRight className="size-4 shrink-0 text-[var(--ink-soft)] group-hover:text-[var(--brand-deep)]" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Demo invitation + enterprise CTA */}
      <section>
        <div className="container-shell grid gap-0 py-20 md:grid-cols-2 md:py-24">
          <div className="border border-[var(--brand)] bg-[var(--brand-soft)] p-9 md:p-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--brand-deep)]">
              AI intelligence demo
            </p>
            <h2 className="mt-5 text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--ink)]">
              Explore AI energy intelligence in action.
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.65] text-[var(--ink-muted)] text-pretty">
              Navigate the full AI workspace, switch facilities and reporting periods, inspect
              AI-detected findings, and preview intelligence reports.
            </p>
            <div className="mt-7">
              <ButtonLink href="/demo">Explore the demo</ButtonLink>
            </div>
          </div>
          <div className="border border-t-0 border-[var(--line)] bg-[var(--surface)] p-9 md:border-l-0 md:border-t md:p-12" id="enterprise-access">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
              Enterprise access
            </p>
            <h2 className="mt-5 text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--ink)]">
              Discuss your organisation&apos;s requirements.
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.65] text-[var(--ink-muted)] text-pretty">
              Official access is approved and invited by the team. Tell us about your AI energy
              intelligence goals, facilities, energy sources, and reporting needs to start a
              conversation.
            </p>
            <div className="mt-7">
              <ButtonLink href={siteConfig.secondaryCta.href} variant="secondary">
                Contact the team
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
