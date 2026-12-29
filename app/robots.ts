import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/shop",
        "/pricing",
        "/shipping",
        "/contact",
        "/terms",
        "/privacy",
        "/cancellation-refunds",
      ],
      disallow: [
        "/account",
        "/api",
        "/auth",
        "/calendar",
        "/checkout",
        "/farm",
        "/forgot-password",
        "/order",
        "/reset-password",
        "/sign-in",
      ],
    },
    sitemap: "https://mmaorganicfarm.vercel.app/sitemap.xml",
  };
}
