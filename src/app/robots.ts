import type { MetadataRoute } from "next";

// Crawlers stay allowed so they can read the noindex directive on every page
// and in the X-Robots-Tag header. Blocking them here would hide that directive.
// No sitemap: this site is shared by link only.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
  };
}
