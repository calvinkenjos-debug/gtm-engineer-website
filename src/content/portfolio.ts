// Hiring portfolio copy. Every claim and figure comes from the résumé
// (GTM Engineer_Joseph Kenston Calvin_ATS_Dec-2026.pdf). Don't add a metric
// that isn't on it.

export const portfolioHero = {
  eyebrow: "GTM Engineer · Chennai, India",
  headline: "I build the systems that get a lead from the ad to the right rep.",
  body: "3+ years in B2B SaaS revenue operations. I connect ad platforms, enrichment APIs and the CRM so every lead is enriched, scored, routed and followed up without someone doing it by hand. At Finzly that took lead response time from 4 hours to under 10 minutes.",
};

export interface Role {
  company: string;
  title: string;
  dates: string;
  location: string;
  /** One line on what the job was, shown under the title. */
  summary: string;
  highlights: readonly string[];
  /** Company mark in public/logos/mark/. Leave out when no official asset exists. */
  logo?: string;
}

export const experience: readonly Role[] = [
  {
    company: "Finzly",
    logo: "/logos/mark/finzly.png",
    title: "Revenue Operations Specialist",
    dates: "March 2025 to present",
    location: "Chennai",
    summary: "The lead systems between paid acquisition and the sales team.",
    highlights: [
      "Built the lead acquisition workflow that connects Google Ads, LinkedIn Ads, the Apollo API and HubSpot, so each new lead is enriched, scored, routed and moved through its lifecycle as it arrives.",
      "Connected inbound forms, enrichment APIs, routing and deal creation, which cut lead response time from 4 hours to under 10 minutes.",
      "Set up automated data cleaning and contact standardization in HubSpot, which improved segmentation precision by 35%.",
      "Built a Looker Studio dashboard that joins Google Ads, HubSpot and product analytics to track CAC, MQL-to-SQL conversion, funnel velocity and pipeline contribution.",
      "Deployed a lightweight AI agent that watches campaign thresholds, triggers budget adjustments, writes performance summaries and flags CTR and CPC anomalies.",
      "Documented the automation architecture, API endpoint mappings, webhook configurations and workflow logic, so the GTM team can troubleshoot and extend the systems on their own.",
    ],
  },
  {
    company: "RandomWalk AI",
    logo: "/logos/mark/randomwalk.jpg",
    title: "Client Partner",
    dates: "June 2023 to February 2025",
    location: "Chennai",
    summary: "Sales systems and inbound campaigns.",
    highlights: [
      "Built and rolled out a sales system for a startup, with automation tools connected so the process could scale.",
      "Ran inbound campaigns across LinkedIn Ads, Google Ads and email that reduced cost per lead by 18%.",
      "Shaped sales strategy from industry trends and competitive analysis.",
      "Worked with sales, marketing and technical teams to generate qualified leads and close deals.",
    ],
  },
];

export const earlierRoles: readonly Role[] = [
  {
    company: "Peninsular Research Operation",
    title: "Business Development Associate (internship)",
    dates: "February 2023 to June 2023",
    location: "Chennai",
    summary: "Outbound prospecting and pipeline reporting.",
    highlights: [
      "Researched markets and found leads with LinkedIn, ZoomInfo and Apollo.",
      "Ran cold calls, email outreach and lead qualification to build pipeline.",
      "Wrote sales activity reports on pipeline progress for management.",
    ],
  },
  {
    company: "Ideation Loans",
    title: "SEO Analyst (internship)",
    dates: "January 2022 to February 2022",
    location: "Chennai",
    summary: "Keyword research and on-page SEO.",
    highlights: [
      "Researched keywords and optimized site content, meta tags and internal links.",
      "Reported on search performance from SEO and analytics tools.",
    ],
  },
];

// `slug` keys into logo-manifest.json (rendered by ToolLogo). Entries without
// a slug are not a brand and get a Phosphor icon instead.
export const toolsUsed: readonly { name: string; slug?: string }[] = [
  { name: "HubSpot", slug: "hubspot" },
  { name: "n8n", slug: "n8n" },
  { name: "Apollo", slug: "apollo" },
  { name: "lemlist", slug: "lemlist" },
  { name: "Zapier", slug: "zapier" },
  { name: "Looker Studio", slug: "lookerstudio" },
  { name: "Google Ads", slug: "googleads" },
  { name: "LinkedIn Ads", slug: "linkedin" },
  { name: "APIs and webhooks" },
];

export const education = [
  { degree: "MBA", school: "SSN School of Management, Chennai", year: "2023", logo: "/logos/mark/ssn.png" },
  {
    degree: "B.E. Mechanical Engineering",
    school: "Easwari Engineering College, Chennai",
    year: "2021",
    logo: "/logos/mark/easwari.png",
  },
] as const;

export const certifications = [
  {
    name: "SQL for Data Science",
    issuer: "University of California, via Coursera",
    year: "2021",
    logo: "/logos/mark/coursera.svg",
  },
] as const;

export const contactCopy = {
  heading: "Hiring a GTM engineer? Let's talk.",
  body: "Email is the fastest way to reach me. My LinkedIn has the rest of my background.",
};
