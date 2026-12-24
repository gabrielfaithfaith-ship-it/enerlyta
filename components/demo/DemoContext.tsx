"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { EnergySource, FacilityId, PeriodId } from "@/data/demo/types";
import {
  byFacility,
  bySource,
  costPerUnit,
  getFilteredRecords,
  monthlyTotals,
  peakMonth,
  previousPeriodComparison,
  sumBaseline,
  sumConsumption,
  sumCost,
} from "@/lib/demo/selectors";

export interface DemoState {
  facilityId: FacilityId;
  periodId: PeriodId;
  source: EnergySource | "all";
  theme: "light" | "dark";
  setFacilityId: (id: FacilityId) => void;
  setPeriodId: (id: PeriodId) => void;
  setSource: (id: EnergySource | "all") => void;
  toggleTheme: () => void;
}

const DemoContext = createContext<DemoState | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [facilityId, setFacilityId] = useState<FacilityId>("all");
  const [periodId, setPeriodId] = useState<PeriodId>("last-12");
  const [source, setSource] = useState<EnergySource | "all">("all");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const value = useMemo<DemoState>(
    () => ({
      facilityId,
      periodId,
      source,
      theme,
      setFacilityId,
      setPeriodId,
      setSource,
      toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
    }),
    [facilityId, periodId, source, theme]
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used inside DemoProvider");
  return ctx;
}

export function useDemoData() {
  const { facilityId, periodId, source } = useDemo();
  const records = useMemo(
    () => getFilteredRecords({ facilityId, periodId, source }),
    [facilityId, periodId, source]
  );
  return useMemo(() => {
    const allSourceRecords = getFilteredRecords({ facilityId, periodId, source: "all" });
    return {
      records,
      monthly: monthlyTotals(records),
      consumption: sumConsumption(records),
      expenditure: sumCost(records),
      baseline: sumBaseline(records),
      unitCost: costPerUnit(records),
      mix: bySource(records),
      allSourceMix: bySource(allSourceRecords),
      facilityBreakdown: byFacility(records),
      peak: peakMonth(records),
      comparison: previousPeriodComparison({ facilityId, periodId, source }),
    };
  }, [records, facilityId, periodId, source]);
}
