import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { skills } from "@/lib/skills";
import { pagedTools } from "@/lib/tools";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteConfig.url}/`, changeFrequency: "monthly", priority: 1 },
    ...pagedTools.map((t) => ({ url: `${siteConfig.url}/${t.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...skills.map((s) => ({ url: `${siteConfig.url}/skills/${s.slug}/`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
