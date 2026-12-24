import type { Metadata } from "next";
import { DemoShell } from "@/components/demo/DemoShell";

export const metadata: Metadata = {
  title: {
    default: "Interactive demo",
    template: "%s · Enerlyta demo",
  },
  description:
    "Explore Enerlyta's product demo: consumption, expenditure, performance, energy sources, forecasting, optimisation, and reports.",
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return <DemoShell>{children}</DemoShell>;
}
