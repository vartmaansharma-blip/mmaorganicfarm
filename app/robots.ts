import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/pricing", "/shop", "/shipping", "/contact", "/terms", "/privacy", "/cancellation-refunds"],
      disallow: ["/account", "/api", "/auth", "/calendar", "/checkout", "/farm", "/order", "/sign-in"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
