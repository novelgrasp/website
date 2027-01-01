import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getAllSlugs } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "",
    "/research",
    "/publications",
    "/open-source",
    "/about",
    "/contact",
  ];

  const [updateSlugs, publicationSlugs] = await Promise.all([
    getAllSlugs("updates"),
    getAllSlugs("publications"),
  ]);

  return [
    ...staticRoutes.map((path) => ({
      url: `${site.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...updateSlugs.map((slug) => ({
      url: `${site.url}/research/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    ...publicationSlugs.map((slug) => ({
      url: `${site.url}/publications/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
