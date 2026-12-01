import type { MetadataRoute } from "next";
import articles from "@/data/articles.json";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/learn`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/orgdiet-token`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/roadmap`, changeFrequency: "monthly", priority: 0.6 },
  ];

  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${siteUrl}/learn/${article.slug}`,
    lastModified: article.updatedAt,
    changeFrequency: "monthly",
    priority: 0.8,
    images: [`${siteUrl}${article.image.src}`],
  }));

  return [...staticPages, ...articlePages];
}
