export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const marketingNav: NavItem[] = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
];

export const footerGroups: { title: string; items: NavItem[] }[] = [
  {
    title: "Product",
    items: [
      { label: "Platform overview", href: "/platform" },
      { label: "Solutions", href: "/solutions" },
      { label: "Interactive demo", href: "/demo" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Industries", href: "/industries" },
      { label: "Resources", href: "/resources" },
    ],
  },
  {
    title: "Get in touch",
    items: [
      { label: "Contact the team", href: "/contact" },
      { label: "Enterprise access", href: "/contact#enterprise-access" },
    ],
  },
];

export interface DemoNavGroup {
  title: string;
  items: { label: string; href: string; key: string }[];
}

export const demoNav: DemoNavGroup[] = [
  {
    title: "Overview",
    items: [
      { key: "overview", label: "Overview", href: "/demo" },
      { key: "intelligence", label: "Intelligence centre", href: "/demo/intelligence" },
    ],
  },
  {
    title: "Analytics",
    items: [
      { key: "consumption", label: "Energy consumption", href: "/demo/consumption" },
      { key: "expenditure", label: "Energy expenditure", href: "/demo/expenditure" },
      { key: "performance", label: "Energy performance", href: "/demo/performance" },
      { key: "sources", label: "Energy sources", href: "/demo/sources" },
    ],
  },
  {
    title: "Prediction & optimisation",
    items: [
      { key: "forecasting", label: "Forecasting", href: "/demo/forecasting" },
      { key: "optimisation", label: "Optimisation opportunities", href: "/demo/optimisation" },
    ],
  },
  {
    title: "Reporting",
    items: [{ key: "reports", label: "Reports", href: "/demo/reports" }],
  },
];

export const demoPageMeta: Record<string, { title: string; description: string }> = {
  overview: {
    title: "Overview",
    description: "A consolidated view of energy consumption, cost, and mix for the selected scope.",
  },
  intelligence: {
    title: "Intelligence centre",
    description: "Findings with supporting context and suggested next steps.",
  },
  consumption: {
    title: "Energy consumption",
    description: "Inspect consumption trends, source contributions, and peak periods.",
  },
  expenditure: {
    title: "Energy expenditure",
    description: "Understand energy spend by source, facility, and unit cost.",
  },
  performance: {
    title: "Energy performance",
    description: "Compare facilities using defined indicators and review unusual patterns.",
  },
  sources: {
    title: "Energy sources",
    description: "Explore the energy mix and the measurement basis for each source category.",
  },
  forecasting: {
    title: "Forecasting",
    description: "Explore projections alongside historical records and stated assumptions.",
  },
  optimisation: {
    title: "Optimisation opportunities",
    description: "Prioritised opportunities for investigation, with evidence and explicit assumptions.",
  },
  reports: {
    title: "Reports",
    description: "Preview and download a report for the current selection.",
  },
};
