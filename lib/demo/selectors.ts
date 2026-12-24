import {
  CURRENCY,
  MONTH_LABELS,
  facilities,
  getPeriod,
  selectRecords,
  sourceOrder,
  sources,
} from "@/data/demo/organisation";
import { monthlyRecords } from "@/data/demo/records";
import type { EnergySource, FacilityId, MonthlyRecord, PeriodId } from "@/data/demo/types";

export interface DemoFilters {
  facilityId: FacilityId;
  periodId: PeriodId;
  source: EnergySource | "all";
}

export function getFilteredRecords(filters: DemoFilters): MonthlyRecord[] {
  return selectRecords(monthlyRecords, filters);
}

export function sumConsumption(records: MonthlyRecord[]) {
  return records.reduce((sum, r) => sum + r.consumptionKwh, 0);
}

export function sumCost(records: MonthlyRecord[]) {
  return records.reduce((sum, r) => sum + r.costUsd, 0);
}

export function sumBaseline(records: MonthlyRecord[]) {
  return records.reduce((sum, r) => sum + r.baselineKwh, 0);
}

export function purchasedRecords(records: MonthlyRecord[]) {
  return records.filter((r) => r.costUsd > 0);
}

export function costPerUnit(records: MonthlyRecord[]) {
  const purchased = purchasedRecords(records);
  const purchasedKwh = sumConsumption(purchased);
  return purchasedKwh > 0 ? sumCost(purchased) / purchasedKwh : 0;
}

export function monthlyTotals(records: MonthlyRecord[]) {
  const byMonth = new Map<
    number,
    { month: string; monthIndex: number; consumptionKwh: number; costUsd: number; baselineKwh: number }
  >();
  for (const r of records) {
    const entry = byMonth.get(r.monthIndex) ?? {
      month: MONTH_LABELS[r.monthIndex],
      monthIndex: r.monthIndex,
      consumptionKwh: 0,
      costUsd: 0,
      baselineKwh: 0,
    };
    entry.consumptionKwh += r.consumptionKwh;
    entry.costUsd += r.costUsd;
    entry.baselineKwh += r.baselineKwh;
    byMonth.set(r.monthIndex, entry);
  }
  return [...byMonth.values()].sort((a, b) => a.monthIndex - b.monthIndex);
}

export function bySource(records: MonthlyRecord[]) {
  const total = sumConsumption(records);
  return sourceOrder
    .map((id) => {
      const subset = records.filter((r) => r.source === id);
      const consumptionKwh = sumConsumption(subset);
      return {
        id,
        label: sources[id].label,
        color: sources[id].color,
        consumptionKwh,
        costUsd: sumCost(subset),
        share: total > 0 ? (consumptionKwh / total) * 100 : 0,
      };
    })
    .filter((s) => s.consumptionKwh > 0);
}

export function byFacility(records: MonthlyRecord[]) {
  return facilities
    .map((f) => {
      const subset = records.filter((r) => r.facilityId === f.id);
      const consumptionKwh = sumConsumption(subset);
      const baselineKwh = sumBaseline(subset);
      return {
        id: f.id,
        name: f.name,
        shortName: f.shortName,
        type: f.type,
        floorAreaM2: f.floorAreaM2,
        consumptionKwh,
        costUsd: sumCost(subset),
        baselineKwh,
        intensity: consumptionKwh / f.floorAreaM2,
        variancePct: baselineKwh > 0 ? ((consumptionKwh - baselineKwh) / baselineKwh) * 100 : 0,
      };
    })
    .filter((f) => f.consumptionKwh > 0)
    .sort((a, b) => b.consumptionKwh - a.consumptionKwh);
}

export function peakMonth(records: MonthlyRecord[]) {
  const monthly = monthlyTotals(records);
  if (monthly.length === 0) return null;
  return monthly.reduce((peak, m) => (m.consumptionKwh > peak.consumptionKwh ? m : peak));
}

export function topDriver(records: MonthlyRecord[]) {
  const breakdown = bySource(records).filter((s) => s.costUsd > 0);
  if (breakdown.length === 0) return null;
  return breakdown.reduce((top, s) => (s.costUsd > top.costUsd ? s : top));
}

export function previousPeriodComparison(filters: DemoFilters) {
  const { months } = getPeriod(filters.periodId);
  const currentStart = 12 - months;
  const prevStart = Math.max(0, currentStart - months);
  const match = (r: MonthlyRecord) =>
    (filters.facilityId === "all" || r.facilityId === filters.facilityId) &&
    (filters.source === "all" || r.source === filters.source);
  const current = monthlyRecords.filter((r) => r.monthIndex >= currentStart && match(r));
  const previous = monthlyRecords.filter(
    (r) => r.monthIndex >= prevStart && r.monthIndex < currentStart && match(r)
  );
  const currentKwh = sumConsumption(current);
  const previousKwh = sumConsumption(previous);
  const currentUsd = sumCost(current);
  const previousUsd = sumCost(previous);
  return {
    hasPrevious: previous.length > 0,
    consumptionDeltaPct: previousKwh > 0 ? ((currentKwh - previousKwh) / previousKwh) * 100 : 0,
    costDeltaPct: previousUsd > 0 ? ((currentUsd - previousUsd) / previousUsd) * 100 : 0,
  };
}

export function forecastSeries(filters: DemoFilters, horizonMonths: 3 | 6) {
  const match = (r: MonthlyRecord) =>
    (filters.facilityId === "all" || r.facilityId === filters.facilityId) &&
    (filters.source === "all" || r.source === filters.source);

  const base = monthlyTotals(monthlyRecords.filter((r) => r.monthIndex >= 6 && match(r)));
  const avgKwh = base.length ? base.reduce((s, m) => s + m.consumptionKwh, 0) / base.length : 0;
  const avgUsd = base.length ? base.reduce((s, m) => s + m.costUsd, 0) / base.length : 0;

  const history = monthlyTotals(
    monthlyRecords.filter(
      (r) => r.monthIndex >= 12 - Math.min(6, getPeriod(filters.periodId).months) && match(r)
    )
  );

  const projected = Array.from({ length: horizonMonths }, (_, i) => {
    const idx = 12 + i;
    const seasonal = 1 + 0.1 * Math.cos(((idx - 1) / 12) * Math.PI * 2);
    const kwh = Math.round(avgKwh * seasonal * (1 + i * 0.004));
    const usd = Math.round(avgUsd * seasonal * (1 + i * 0.006));
    return {
      month: MONTH_LABELS[idx % 12],
      monthIndex: idx,
      historicalKwh: null as number | null,
      projectedKwh: kwh,
      lowerKwh: Math.round(kwh * (0.92 - i * 0.012)),
      upperKwh: Math.round(kwh * (1.08 + i * 0.012)),
      historicalUsd: null as number | null,
      projectedUsd: usd,
    };
  });

  const historical = history.map((m) => ({
    month: m.month,
    monthIndex: m.monthIndex,
    historicalKwh: m.consumptionKwh,
    projectedKwh: null as number | null,
    lowerKwh: null as number | null,
    upperKwh: null as number | null,
    historicalUsd: m.costUsd,
    projectedUsd: null as number | null,
  }));

  return [...historical, ...projected];
}

export const demoCurrency = CURRENCY;
