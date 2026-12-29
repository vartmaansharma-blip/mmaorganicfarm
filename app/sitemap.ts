import type { MetadataRoute } from "next";

const siteUrl = "https://mmaorganicfarm.vercel.app";

const routes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  lastModified?: string;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/shop", changeFrequency: "weekly", priority: 0.9 },
  { path: "/shop/milk", changeFrequency: "weekly", priority: 0.9 },
  { path: "/shop/paneer", changeFrequency: "weekly", priority: 0.9 },
  { path: "/shop/ghee", changeFrequency: "weekly", priority: 0.9 },
  { path: "/pricing", changeFrequency: "weekly", priority: 0.8 },
  { path: "/shipping", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/terms", changeFrequency: "monthly", priority: 0.5, lastModified: "2026-10-25" },
  { path: "/privacy", changeFrequency: "monthly", priority: 0.5, lastModified: "2026-08-13" },
  { path: "/cancellation-refunds", changeFrequency: "monthly", priority: 0.5, lastModified: "2026-10-25" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, changeFrequency, priority, lastModified }) => ({
    url: `${siteUrl}${path}`,
    ...(lastModified ? { lastModified: new Date(lastModified) } : {}),
    changeFrequency,
    priority,
  }));
}
