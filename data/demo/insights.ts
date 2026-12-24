import type { Finding } from "./types";

// Example analysis built on the Northstar Properties dataset.
// These are scenario narratives, not real equipment diagnoses.
export const findings: Finding[] = [
 {
 id: "f-overnight",
 title: "AI-detected overnight consumption anomaly",
 category: "consumption",
 priority: "high",
 facilityId: "central-hotel",
 sources: ["grid"],
 observation:
 "Grid electricity at Central Hotel sits about 11% above its baseline across the most recent three months, with the difference concentrated in overnight hours.",
 context: "Period: Oct–Dec · Grid electricity · Central Hotel",
 whyItMatters:
 "Persistent after-hours consumption may indicate equipment operating outside expected schedules or a change in facility activity. If sustained, it can raise out-of-hours operating cost; it is not evidence of a specific fault.",
 nextStep:
 "Review operating schedules and compare the relevant meter readings with facility activity logs before drawing conclusions.",
 caveat: "Pattern detected in the selected records; not a confirmed equipment diagnosis.",
 },
 {
 id: "f-generator",
 title: "AI-flagged rise in generator fuel contribution",
 category: "cost",
 priority: "high",
 facilityId: "industrial-park",
 sources: ["generator"],
 observation:
 "At Industrial Park, generator fuel consumption rises from September onward relative to earlier months and to the baseline.",
 context: "Period: Sep–Dec · Generator fuel · Industrial Park",
 whyItMatters:
 "Generator fuel carries a higher unit cost than grid electricity, so a sustained increase has a disproportionate effect on expenditure even with modest runtime changes.",
 nextStep:
 "Compare generator runtime records with grid supply events and scheduled testing logs to establish the cause.",
 caveat: "Pattern detected in the selected records; no live telemetry is connected.",
 },
 {
 id: "f-cost-per-unit",
 title: "Unit cost differs across the portfolio",
 category: "cost",
 priority: "medium",
 facilityId: "business-centre",
 sources: ["grid", "gas"],
 observation:
 "The Business Centre grid rate is higher than the other two facilities, which affects portfolio expenditure comparisons independently of consumption volume.",
 context: "Period: Selected period · Grid & gas · All facilities",
 whyItMatters:
 "Comparing total spend alone can mislead when tariffs or rate structures differ. Unit rates should be reviewed alongside consumption and facility activity.",
 nextStep:
 "Normalise comparisons using cost per unit and documented local tariff context before prioritising sites.",
 caveat: "Rates shown are for this dataset and do not represent a real tariff or region.",
 },
 {
 id: "f-office-afterhours",
 title: "AI-flagged after-hours office consumption",
 category: "performance",
 priority: "medium",
 facilityId: "business-centre",
 sources: ["grid"],
 observation:
 "Grid consumption at the Business Centre is above its baseline in August and September despite a weekday occupancy profile.",
 context: "Period: Aug–Sep · Grid electricity · Business Centre",
 whyItMatters:
 "Higher out-of-hours demand can raise peak exposure and may reflect scheduling changes, seasonal cooling, or occupancy shifts.",
 nextStep:
 "Compare the pattern with holiday schedules and local seasonal conditions before deciding whether investigation is warranted.",
 caveat: "Pattern detected in the selected records; not an efficiency verdict.",
 },
 {
 id: "f-solar-season",
 title: "On-site solar contribution follows seasonal profile",
 category: "performance",
 priority: "low",
 facilityId: "industrial-park",
 sources: ["solar"],
 observation:
 "Solar generation in the portfolio peaks in mid-year and is lower in winter months, consistent with a northern-hemisphere seasonal profile.",
 context: "Period: Selected period · Solar generation · All facilities",
 whyItMatters:
 "Understanding seasonal generation helps set realistic expectations for how on-site supply contributes to total energy needs across the year.",
 nextStep:
 "Review generation alongside site demand profiles when exploring future energy scenarios.",
 caveat: "Seasonal pattern; local conditions vary widely by location.",
 },
];

export function filterFindings(category: "all" | Finding["category"], facilityId: string) {
 return findings.filter(
 (f) =>
 (category === "all" || f.category === category) &&
 (facilityId === "all" || f.facilityId === facilityId)
 );
}
