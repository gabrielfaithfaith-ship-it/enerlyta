"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { sourceOrder, sources } from "@/data/demo/organisation";
import { ChartTooltip } from "./ChartTooltip";
import { formatNumber } from "@/lib/utils";

interface Props {
  data: Record<string, string | number>[];
  activeSources?: string[];
  height?: number;
}

export function SourceMixChart({ data, activeSources, height = 320 }: Props) {
  if (data.length === 0) {
    return (
      <div className="flex h-[220px] items-center justify-center border border-dashed border-[var(--line)] text-[13px] text-[var(--ink-muted)]">
        No source data matches the selected filters.
      </div>
    );
  }
  const visible = activeSources ?? sourceOrder;
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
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
            width={56}
            tickFormatter={(v: number) => (v >= 1000 ? `${formatNumber(Math.round(v / 1000))}k` : formatNumber(v))}
          />
          <Tooltip content={<ChartTooltip mode="energy" />} cursor={{ fill: "rgba(232,117,36,0.06)" }} />
          {visible.map((id) => (
            <Bar
              key={id}
              dataKey={id}
              name={sources[id as keyof typeof sources].label}
              stackId="mix"
              fill={sources[id as keyof typeof sources].color}
              maxBarSize={46}
              isAnimationActive={false}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
