export type Service = {
  id: string;
  track: string;
  title: string;
  summary: string;
  detailSummary: string;
  work: string[];
};

export const SERVICES: Service[] = [
  {
    id: "custom-software",
    track: "Custom Software",
    title: "Custom Software Development",
    summary: "Systems shaped around the way your business works.",
    detailSummary:
      "When off-the-shelf software doesn't fit, we build around your workflow.",
    work: [
      "Business management systems",
      "Database applications",
      "System integrations",
      "APIs",
    ],
  },
  {
    id: "web-mobile",
    track: "Web & Mobile",
    title: "Web and Mobile Development",
    summary: "Websites, web applications and mobile apps that are easy to use.",
    detailSummary:
      "We create responsive websites and apps for your customers and staff.",
    work: [
      "Business websites",
      "Web applications",
      "E-commerce",
      "Dashboards and mobile apps",
    ],
  },
  {
    id: "ai-automation",
    track: "AI & Automation",
    title: "AI and Automation",
    summary: "Tools that reduce repetitive work and save time.",
    detailSummary:
      "We identify where automation can make a practical difference.",
    work: [
      "Chatbots",
      "Workflow automation",
      "Data processing",
      "AI integrations",
    ],
  },
  {
    id: "support",
    track: "Support",
    title: "Support and Maintenance",
    summary: "Fixes, updates and improvements after launch.",
    detailSummary:
      "We help keep your software reliable and up to date.",
    work: [
      "Bug fixes",
      "Updates",
      "Performance improvements",
      "New features",
    ],
  },
];
