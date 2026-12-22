import type { MetadataRoute } from "next";
import { getProductCatalog } from "@/lib/product-catalog";
import { BUYER_GUIDES, CORE_PRODUCT_LINES, absoluteUrl } from "@/lib/seo";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0
    },
    {
      url: absoluteUrl("/oem"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95
    },
    ...CORE_PRODUCT_LINES.map((line) => ({
      url: absoluteUrl(`/oem/${line.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.92
    })),
    {
      url: absoluteUrl("/products"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9
    },
    {
      url: absoluteUrl("/guides"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85
    },
    ...BUYER_GUIDES.map((guide) => ({
      url: absoluteUrl(`/guides/${guide.slug}`),
      lastModified: new Date(guide.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8
    })),
    {
      url: absoluteUrl("/about"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75
    }
  ];

  try {
    const content = await getSiteContent();
    const catalog = getProductCatalog(content);
    const seen = new Set(entries.map((entry) => entry.url));

    for (const item of [...catalog.series, ...catalog.featured, ...catalog.kids]) {
      const url = absoluteUrl(item.href);
      if (seen.has(url)) continue;
      seen.add(url);
      entries.push({
        url,
        lastModified: now,
        changeFrequency: "weekly",
        priority: item.group === "series" ? 0.82 : 0.75
      });
    }
  } catch {
    // Keep core sitemap entries even if dynamic KV/R2 storage is unavailable.
  }

  return entries;
}
