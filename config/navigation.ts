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
      { label: "AI platform overview", href: "/platform" },
      { label: "Solutions", href: "/solutions" },
      { label: "AI intelligence demo", href: "/demo" },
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
      { key: "overview", label: "AI overview", href: "/demo" },
      { key: "intelligence", label: "AI intelligence centre", href: "/demo/intelligence" },
    ],
  },
  {
    title: "AI analytics",
    items: [
      { key: "consumption", label: "Consumption intelligence", href: "/demo/consumption" },
      { key: "expenditure", label: "Cost intelligence", href: "/demo/expenditure" },
      { key: "performance", label: "Performance intelligence", href: "/demo/performance" },
      { key: "sources", label: "Source intelligence", href: "/demo/sources" },
    ],
  },
  {
    title: "Predictive intelligence",
    items: [
      { key: "forecasting", label: "AI forecasting", href: "/demo/forecasting" },
      { key: "optimisation", label: "AI optimisation", href: "/demo/optimisation" },
    ],
  },
  {
    title: "Intelligence reports",
    items: [{ key: "reports", label: "Explore intelligence reports", href: "/demo/reports" }],
  },
];

export const demoPageMeta: Record<string, { title: string; description: string }> = {
  overview: {
    title: "AI overview",
    description: "An AI-first summary of consumption, cost, and source mix for the selected scope.",
  },
  intelligence: {
    title: "AI intelligence centre",
    description: "AI-detected findings with supporting context, operational impact, and suggested next steps.",
  },
  consumption: {
    title: "Consumption intelligence",
    description: "Intelligent consumption analysis of trends, source contributions, and peak periods.",
  },
  expenditure: {
    title: "Cost intelligence",
    description: "Expenditure analysis by source, facility, and unit cost.",
  },
  performance: {
    title: "Performance intelligence",
    description: "Facility performance intelligence using defined indicators and anomaly signals.",
  },
  sources: {
    title: "Source intelligence",
    description: "Energy source intelligence: the mix and measurement basis for each source category.",
  },
  forecasting: {
    title: "AI forecasting",
    description: "Predictive demand and expenditure scenarios alongside historical records and stated assumptions.",
  },
  optimisation: {
    title: "AI optimisation",
    description: "AI-identified optimisation opportunities, prioritised with evidence and explicit assumptions.",
  },
  reports: {
    title: "Intelligence reports",
    description: "Preview and download an intelligence report for the current selection.",
  },
};
