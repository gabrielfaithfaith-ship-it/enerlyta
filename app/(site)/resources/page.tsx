import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { ResourceIndex } from "@/components/marketing/ResourceIndex";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Conceptual explainers on energy data foundations, performance indicators, baselines, and reading projections.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        kicker="Resources"
        title="Explainers on energy intelligence fundamentals."
        description="Short conceptual readings on how to interpret energy data, indicators, baselines, and projections."
      />
      <section className="container-shell py-16 md:py-20">
        <ResourceIndex />
      </section>
    </>
  );
}
