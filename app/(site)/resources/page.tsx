import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { ResourceIndex } from "@/components/marketing/ResourceIndex";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Conceptual explainers on AI energy intelligence foundations, performance indicators, baselines, and reading projections.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        kicker="AI intelligence resources"
        title="Explainers on AI energy intelligence fundamentals."
        description="Short conceptual readings on how AI interprets energy data, indicators, baselines, and projections."
      />
      <section className="container-shell py-16 md:py-20">
        <ResourceIndex />
      </section>
    </>
  );
}
