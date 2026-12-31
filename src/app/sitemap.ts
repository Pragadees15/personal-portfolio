import type { MetadataRoute } from "next";
import { getSiteUrl, PORTRAIT_PATH, SITE_LAST_MODIFIED } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const now = new Date(SITE_LAST_MODIFIED);

  return [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      // Surface the share image to Google Images / image search.
      images: [`${siteUrl}${PORTRAIT_PATH}`, `${siteUrl}/opengraph-image`],
    },
    {
      url: `${siteUrl}/projects`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${siteUrl}/projects/opengraph-image`],
    },
    {
      url: `${siteUrl}/resume`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${siteUrl}/resume/opengraph-image`],
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}

