import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.url}/`,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          ru: `${siteConfig.url}/`,
          en: `${siteConfig.url}/en`,
        },
      },
    },
    {
      url: `${siteConfig.url}/en`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
