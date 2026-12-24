import type { Recommendation } from "./types";

// opportunities for investigation. Not confirmed actions or guaranteed savings.
export const recommendations: Recommendation[] = [
 {
 id: "r-schedules",
 opportunity: "Review after-hours operating schedules",
 facilityId: "central-hotel",
 category: "consumption",
 priority: "high",
 evidence:
 "grid consumption in the most recent three months is approximately 11% above its baseline, concentrated outside core operating hours.",
 action:
 "Compare overnight equipment schedules with occupancy and activity records, then identify any systems that can be reviewed with facility operators.",
 impact: "Estimated range: 4–7% of the facility's grid consumption",
 assumption:
 "Assumes a portion of the baseline variance is attributable to schedulable after-hours load; no saving is guaranteed.",
 },
 {
 id: "r-generator",
 opportunity: "Investigate the rise in generator fuel consumption",
 facilityId: "industrial-park",
 category: "cost",
 priority: "high",
 evidence:
 "generator fuel consumption increases from September onward relative to earlier months and to the baseline.",
 action:
 "Review generator runtime logs, fuel records, and grid supply events to determine whether the change reflects testing, outages, or operational demand.",
 impact: "Estimated range: 8–14% of the facility's generator fuel spend",
 assumption:
 "Assumes some runtime is avoidable or scheduled differently; based solely on the available records.",
 },
 {
 id: "r-office-baseline",
 opportunity: "Compare office consumption against similar facilities",
 facilityId: "business-centre",
 category: "performance",
 priority: "medium",
 evidence:
 "Business Centre electricity use per square metre is lower in absolute terms than the industrial site, but its unit rate is higher.",
 action:
 "Review the facility's operating hours and local rate context alongside energy intensity before deciding whether a deeper review is useful.",
 impact: "Outcome depends on local tariff and operating context",
 assumption:
 "Intensity comparisons are normalised by floor area only; they do not account for occupancy or process differences.",
 },
 {
 id: "r-solar-review",
 opportunity: "Compare solar generation against the baseline",
 facilityId: "industrial-park",
 category: "source",
 priority: "medium",
 evidence:
 "On-site solar and battery supply covers a visible share of the Industrial Park's total energy need during mid-year months.",
 action:
 "Examine generation alongside daytime demand to understand when on-site supply aligns with site load.",
 impact: "No numeric saving claimed",
 assumption:
 "Solar and battery values are generation and discharge records, credited at zero direct purchase cost.",
 },
];
