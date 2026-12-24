export const siteConfig = {
  name: "Enerlyta",
  legalName: "Enerlyta",
  description:
    "Enerlyta is an AI-powered energy intelligence platform that helps organisations understand, analyse and optimise their energy operations through intelligent insights, predictive analytics and data-driven recommendations.",
  url: "https://enerlyta.example",
  contactEmail: "hello@enerlyta.example",
  demoLabel: "AI intelligence demo",
  demoOrganisation: "Northstar Properties",
  primaryCta: { label: "Explore the demo", href: "/demo" },
  secondaryCta: { label: "Contact the team", href: "/contact" },
} as const;

export type SiteConfig = typeof siteConfig;
