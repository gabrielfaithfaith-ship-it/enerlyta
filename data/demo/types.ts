export type EnergySource = "grid" | "gas" | "generator" | "solar" | "battery";

export type PeriodId = "last-3" | "last-6" | "last-12";
export type FacilityId = "all" | "central-hotel" | "industrial-park" | "business-centre";

export interface Facility {
 id: Exclude<FacilityId, "all">;
 name: string;
 shortName: string;
 type: string;
 location: string;
 floorAreaM2: number;
 sources: EnergySource[];
 operatingContext: string;
}

export interface SourceMeta {
 id: EnergySource;
 label: string;
 color: string;
 unit: string;
 costUnit: string;
 measurementBasis: string;
}

export interface MonthlyRecord {
 month: string; // e.g. "Jan"
 monthIndex: number; // 0..11 calendar order
 facilityId: Exclude<FacilityId, "all">;
 source: EnergySource;
 consumptionKwh: number;
 costUsd: number;
 baselineKwh: number;
}

export interface Finding {
 id: string;
 title: string;
 category: "consumption" | "cost" | "performance";
 priority: "high" | "medium" | "low";
 facilityId: Exclude<FacilityId, "all">;
 sources: EnergySource[];
 observation: string;
 context: string;
 whyItMatters: string;
 nextStep: string;
 caveat: string;
}

export interface Recommendation {
 id: string;
 opportunity: string;
 facilityId: Exclude<FacilityId, "all">;
 category: "consumption" | "cost" | "performance" | "source";
 priority: "high" | "medium" | "low";
 evidence: string;
 action: string;
 impact: string;
 assumption: string;
}

export interface ForecastPoint {
 month: string;
 historicalKwh: number | null;
 projectedKwh: number | null;
 lowerKwh: number | null;
 upperKwh: number | null;
 historicalUsd: number | null;
 projectedUsd: number | null;
}
