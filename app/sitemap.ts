import type { MetadataRoute } from "next";
import { routes, SITE_URL, type PageKey } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-05-14");
  const pages: { key: PageKey; priority: number }[] = [
    { key: "home", priority: 1 },
    { key: "apartments", priority: 0.9 },
    { key: "privacy", priority: 0.3 },
  ];

  return pages.map(({ key, priority }) => ({
    url: `${SITE_URL}${routes[key]}`,
    lastModified,
    changeFrequency: key === "home" ? ("monthly" as const) : ("yearly" as const),
    priority,
  }));
}
