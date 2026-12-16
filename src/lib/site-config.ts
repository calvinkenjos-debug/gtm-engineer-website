// Single source of truth for identity, contact links, and site metadata.
// This is the hiring portfolio: shared by link, never indexed. The public
// services site lives in the gtm-engineer-portfolio repo.

export const siteConfig = {
  name: "Joseph Kenston Calvin",
  role: "GTM Engineer",
  shortBio:
    "GTM engineer with 3+ years in B2B SaaS revenue operations: CRM architecture, lead enrichment, scoring, routing and workflow automation.",
  siteUrl: "https://kenstoncalvin.vercel.app",
  email: "calvinkenjos@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/kenstoncalvin",
  location: "Chennai, India",
} as const;

export type SiteConfig = typeof siteConfig;
