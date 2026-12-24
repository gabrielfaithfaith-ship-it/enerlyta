import type { EnergySource, Facility, FacilityId, MonthlyRecord, PeriodId, SourceMeta } from "./types";

export const CURRENCY = "USD";
export const CONSUMPTION_UNIT = "kWh";

export const facilities: Facility[] = [
 {
 id: "central-hotel",
 name: "Northstar Central Hotel",
 shortName: "Central Hotel",
 type: "Hospitality",
 location: "Urban centre",
 floorAreaM2: 18400,
 sources: ["grid", "gas", "solar"],
 operatingContext: "Continuous occupancy with morning and evening peaks",
 },
 {
 id: "industrial-park",
 name: "Northstar Industrial Park",
 shortName: "Industrial Park",
 type: "Light industrial",
 location: "Perimeter zone",
 floorAreaM2: 32100,
 sources: ["grid", "gas", "generator", "solar", "battery"],
 operatingContext: "Day-shift production with scheduled generator testing",
 },
 {
 id: "business-centre",
 name: "Northstar Business Centre",
 shortName: "Business Centre",
 type: "Commercial offices",
 location: "Business district",
 floorAreaM2: 12600,
 sources: ["grid", "gas", "solar"],
 operatingContext: "Weekday office occupancy, reduced weekend load",
 },
];

export const sources: Record<EnergySource, SourceMeta> = {
 grid: {
 id: "grid",
 label: "Grid electricity",
 color: "#E87524",
 unit: "kWh",
 costUnit: "USD",
 measurementBasis: "Purchased grid electricity, metered monthly",
 },
 gas: {
 id: "gas",
 label: "Natural gas",
 color: "#3B7285",
 unit: "kWh",
 costUnit: "USD",
 measurementBasis: "Natural gas converted to kWh equivalents for comparison",
 },
 generator: {
 id: "generator",
 label: "Generator fuel",
 color: "#9A6B2F",
 unit: "kWh",
 costUnit: "USD",
 measurementBasis: "Diesel generator runtime and fuel converted to kWh equivalents",
 },
 solar: {
 id: "solar",
 label: "Solar generation",
 color: "#4C8C5A",
 unit: "kWh",
 costUnit: "USD",
 measurementBasis: "On-site solar generation, credited at avoided grid cost",
 },
 battery: {
 id: "battery",
 label: "Battery discharge",
 color: "#6E6A8E",
 unit: "kWh",
 costUnit: "USD",
 measurementBasis: "Battery discharge allocated at avoided grid cost",
 },
};

export const sourceOrder: EnergySource[] = ["grid", "gas", "generator", "solar", "battery"];

export const periods: { id: PeriodId; label: string; months: number }[] = [
 { id: "last-3", label: "Last 3 months", months: 3 },
 { id: "last-6", label: "Last 6 months", months: 6 },
 { id: "last-12", label: "Last 12 months", months: 12 },
];

export const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function getFacility(id: FacilityId): Facility | undefined {
 return id === "all" ? undefined : facilities.find((f) => f.id === id);
}

export function getPeriod(id: PeriodId) {
 return periods.find((p) => p.id === id) ?? periods[2];
}

export function selectRecords(
 records: MonthlyRecord[],
 filters: { facilityId: FacilityId; periodId: PeriodId; source?: EnergySource | "all" }
): MonthlyRecord[] {
 const { months } = getPeriod(filters.periodId);
 const startIndex = 12 - months;
 return records.filter((r) => {
 if (filters.facilityId !== "all" && r.facilityId !== filters.facilityId) return false;
 if (r.monthIndex < startIndex) return false;
 if (filters.source && filters.source !== "all" && r.source !== filters.source) return false;
 return true;
 });
}
