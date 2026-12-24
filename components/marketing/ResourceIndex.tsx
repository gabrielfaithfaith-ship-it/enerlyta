"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const explainers = [
  {
    id: "units",
    title: "Why normalising energy units matters",
    topic: "AI data foundations",
    summary: "AI comparison of electricity, gas, generator fuel, and on-site generation requires a stated conversion basis.",
    body: "Utility bills and site systems often report different units: kWh for electricity, cubic metres or therms for gas, litres for fuel, and kWh for solar generation. A coherent AI intelligence view needs an explicit conversion basis, a clear statement of what is purchased versus generated on site, and consistent reporting periods. Without that foundation, totals can look precise while combining incompatible quantities.",
  },
  {
    id: "intensity",
    title: "Reading energy intensity carefully",
    topic: "AI performance",
    summary: "AI intensity comparisons are useful only when the denominator and operating context are defined.",
    body: "Energy per square metre allows a first-pass comparison between buildings of different sizes, but floor area alone does not capture occupancy, operating hours, process loads, or climate. A defined metric should always state its denominator and comparison basis, and unusual values should be treated as prompts for investigation rather than verdicts on equipment or management.",
  },
  {
    id: "baselines",
    title: "AI anomaly detection and baselines",
    topic: "AI analysis",
    summary: "A baseline gives AI a reference point for flagging unusual consumption, not proof of a fault.",
    body: "A baseline is a simplified expectation of consumption under comparable conditions. Deviations can reflect weather, occupancy, scheduling, billing adjustments, or genuine operational changes. The useful outcome of AI pattern detection is a well-framed question with supporting data context and a suggested check, not an automatic diagnosis.",
  },
  {
    id: "projections",
    title: "How to read an AI energy forecast",
    topic: "Predictive intelligence",
    summary: "An AI projection should make its history, horizon, assumptions, and uncertainty visible.",
    body: "Any forward-looking energy view rests on assumptions about demand, rates, and seasonality. Separating recorded history from projected values, stating the forecast horizon, and showing a plausible range helps teams evaluate an AI-assisted scenario without mistaking a projection for a prediction.",
  },
];

export function ResourceIndex() {
  const [openId, setOpenId] = useState<string | null>(explainers[0].id);

  return (
    <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {explainers.map((item) => {
        const open = openId === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`explainer-${item.id}`}
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex w-full items-start justify-between gap-6 py-7 text-left"
              >
                <span className="max-w-[720px]">
                  <span className="font-mono text-[11px] uppercase text-[var(--brand-deep)]">
                    {item.topic} · Conceptual explainer
                  </span>
                  <span className="mt-2 block text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-[var(--ink)]">
                    {item.title}
                  </span>
                  <span className="mt-1.5 block text-[14px] leading-[1.6] text-[var(--ink-muted)]">
                    {item.summary}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`mt-1 size-5 shrink-0 text-[var(--ink-muted)] transition-transform duration-150 ${open ? "rotate-180" : ""}`}
                />
              </button>
            </h3>
            {open && (
              <div id={`explainer-${item.id}`} className="max-w-[72ch] pb-8 pr-8 text-[15px] leading-[1.7] text-[var(--ink-muted)]">
                {item.body}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
