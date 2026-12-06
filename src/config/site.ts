/**
 * Company identity. Single source of truth - change it here and it
 * propagates to nav, footer, metadata, OG cards, JSON-LD, and sitemap.
 */
export const SITE = {
  name: "CITECH Software Solutions",
  legalName: "CITECH Software Solutions (Pvt) Ltd",
  tagline: "Transforming Ideas into Digital Solutions.",
  description:
    "CITECH Software Solutions designs and develops practical software that simplifies daily work and supports growth.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://citech.live",
  email: "contact@citech.live",
  phone: "+94 71 088 8504",
  location: "Gampaha, Sri Lanka",
  founded: "2026",
  hours: "Mon–Fri, 09:00–18:00 (UTC+5:30)",
} as const;

export const SOCIALS = {
  linkedin: "https://www.linkedin.com/company/citech-software-solutions/",
  github: "https://github.com/CitechSoftwareSolutions",
  facebook: "https://www.facebook.com/share/1Dj3p7mXCM/",
  instagram: "https://www.instagram.com/citech.software?dmpr=MWlvdTV1enhlMG0yYQ==",
} as const;