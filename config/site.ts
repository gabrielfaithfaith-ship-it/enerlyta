export const siteConfig = {
  name: "Enerlyta",
  legalName: "Enerlyta",
  description:
    "Enerlyta is an energy intelligence platform that helps organisations understand consumption, expenditure, performance, and future demand across their facilities and energy sources.",
  url: "https://enerlyta.example",
  contactEmail: "hello@enerlyta.example",
  demoLabel: "Interactive demo · Sample data",
  demoOrganisation: "Northstar Properties",
  primaryCta: { label: "Explore the demo", href: "/demo" },
  secondaryCta: { label: "Contact the team", href: "/contact" },
} as const;

export type SiteConfig = typeof siteConfig;
