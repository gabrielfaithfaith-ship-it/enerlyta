"use client";

import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartTooltip } from "./ChartTooltip";
import { formatCompactCurrency, formatNumber } from "@/lib/utils";

export interface ForecastDatum {
  month: string;
  historicalKwh: number | null;
  projectedKwh: number | null;
  lowerKwh: number | null;
  upperKwh: number | null;
  historicalUsd: number | null;
  projectedUsd: number | null;
}

interface Props {
  data: ForecastDatum[];
  metric: "kwh" | "usd";
  boundaryMonth: string;
  height?: number;
}

export function ForecastChart({ data, metric, boundaryMonth, height = 320 }: Props) {
  const histKey = metric === "kwh" ? "historicalKwh" : "historicalUsd";
  const projKey = metric === "kwh" ? "projectedKwh" : "projectedUsd";
  const isCost = metric === "usd";

  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: "var(--ink-soft)", fontSize: 11, fontFamily: "var(--font-geist-mono)" }}
            axisLine={{ stroke: "var(--line)" }}
            tickLine={false}
            tickMargin={10}
          />
          <YAxis
            tick={{ fill: "var(--ink-soft)", fontSize: 11, fontFamily: "var(--font-geist-mono)" }}
            axisLine={false}
            tickLine={false}
            width={58}
            tickFormatter={(v: number) =>
              isCost
                ? formatCompactCurrency(v)
                : v >= 1000
                  ? `${formatNumber(Math.round(v / 1000))}k`
                  : formatNumber(v)
            }
          />
          <Tooltip content={<ChartTooltip mode={isCost ? "cost" : "energy"} />} />
          <ReferenceLine
            x={boundaryMonth}
            stroke="var(--ink-muted)"
            strokeDasharray="3 3"
            label={{
              value: "Projection starts",
              position: "insideTopLeft",
              fill: "var(--ink-muted)",
              fontSize: 10,
            }}
          />
          {metric === "kwh" && (
            <Area
              dataKey="upperKwh"
              name="Projected range"
              stroke="none"
              fill="var(--brand)"
              fillOpacity={0.08}
              connectNulls
              legendType="none"
              tooltipType="none"
              isAnimationActive={false}
            />
          )}
          <Line
            dataKey={histKey}
            name={isCost ? "Historical expenditure" : "Historical consumption"}
            stroke="var(--brand)"
            strokeWidth={2.4}
            dot={{ r: 2.5, fill: "var(--brand)", strokeWidth: 0 }}
            activeDot={{ r: 4.5, fill: "var(--brand)", stroke: "var(--surface)", strokeWidth: 2 }}
            connectNulls={false}
            isAnimationActive={false}
          />
          <Line
            dataKey={projKey}
            name={isCost ? "Projected expenditure" : "Projected consumption"}
            stroke="var(--brand-deep)"
            strokeWidth={2.4}
            strokeDasharray="6 4"
            dot={{ r: 2.5, fill: "var(--surface)", stroke: "var(--brand-deep)", strokeWidth: 2 }}
            activeDot={{ r: 4.5, fill: "var(--brand)", stroke: "var(--surface)", strokeWidth: 2 }}
            connectNulls={false}
            isAnimationActive={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
