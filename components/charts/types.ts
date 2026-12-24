import type { EnergySource } from "@/data/demo/types";

export interface BySourceItem {
  id: EnergySource;
  label: string;
  color: string;
  consumptionKwh: number;
  costUsd: number;
  share: number;
}
