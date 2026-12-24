import type { Metadata } from "next";
import { DemoShell } from "@/components/demo/DemoShell";

export const metadata: Metadata = {
  title: {
    default: "AI intelligence demo",
    template: "%s · Enerlyta demo",
  },
  description:
    "Explore Enerlyta's AI-powered energy intelligence demo: intelligence centre, consumption analysis, cost intelligence, performance intelligence, forecasting, optimisation, and reports.",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return <DemoShell>{children}</DemoShell>;
}
