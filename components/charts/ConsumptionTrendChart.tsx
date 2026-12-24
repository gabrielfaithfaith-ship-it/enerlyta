"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { sources } from "@/data/demo/organisation";
import { ChartTooltip } from "./ChartTooltip";
import { formatCompactCurrency, formatNumber } from "@/lib/utils";

export interface TrendPoint {
  month: string;
  consumptionKwh: number;
  costUsd: number;
  baselineKwh: number;
  [key: string]: string | number;
}

interface Props {
  data: TrendPoint[];
  view: "consumption" | "cost";
  showBaseline?: boolean;
  height?: number;
}

export function ConsumptionTrendChart({ data, view, showBaseline = false, height = 280 }: Props) {
  if (data.length === 0) {
    return (
      <div className="flex h-[220px] items-center justify-center border border-dashed border-[var(--line)] text-[13px] text-[var(--ink-muted)]">
        No data matches the selected filters.
      </div>
    );
  }

  const axisColor = "var(--ink-soft)";
  const gridColor = "var(--line)";
  const dataKey = view === "cost" ? "costUsd" : "consumptionKwh";

  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        {view === "consumption" ? (
          <AreaChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: axisColor, fontSize: 11, fontFamily: "var(--font-geist-mono)" }}
              axisLine={{ stroke: gridColor }}
              tickLine={false}
              tickMargin={10}
            />
            <YAxis
              tick={{ fill: axisColor, fontSize: 11, fontFamily: "var(--font-geist-mono)" }}
              axisLine={false}
              tickLine={false}
              width={56}
              tickFormatter={(v: number) =>
                v >= 1000 ? `${formatNumber(Math.round(v / 1000))}k` : formatNumber(v)
              }
            />
            <Tooltip
              content={<ChartTooltip mode="energy" />}
              cursor={{ stroke: sources.grid.color, strokeWidth: 1, strokeDasharray: "3 3" }}
            />
            {showBaseline && (
              <Area
                type="monotone"
                dataKey="baselineKwh"
                name="Baseline"
                stroke="var(--ink-soft)"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                fill="none"
                dot={false}
                activeDot={false}
                isAnimationActive={false}
              />
            )}
            <Area
              type="monotone"
              dataKey="consumptionKwh"
              name="Consumption"
              stroke={sources.grid.color}
              strokeWidth={2.2}
              fill="var(--brand-pale)"
              fillOpacity={0.55}
              dot={{ r: 2.5, fill: sources.grid.color, strokeWidth: 0 }}
              activeDot={{ r: 4.5, fill: sources.grid.color, stroke: "var(--surface)", strokeWidth: 2 }}
              isAnimationActive={false}
            />
          </AreaChart>
        ) : (
          <BarChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: axisColor, fontSize: 11, fontFamily: "var(--font-geist-mono)" }}
              axisLine={{ stroke: gridColor }}
              tickLine={false}
              tickMargin={10}
            />
            <YAxis
              tick={{ fill: axisColor, fontSize: 11, fontFamily: "var(--font-geist-mono)" }}
              axisLine={false}
              tickLine={false}
              width={56}
              tickFormatter={(v: number) => formatCompactCurrency(v)}
            />
            <Tooltip content={<ChartTooltip mode="cost" />} cursor={{ fill: "rgba(232,117,36,0.08)" }} />
            <Bar
              dataKey={dataKey}
              name="Expenditure"
              fill={sources.grid.color}
              radius={[2, 2, 0, 0]}
              maxBarSize={42}
              isAnimationActive={false}
            />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
