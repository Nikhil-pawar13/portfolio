import type { MetadataRoute } from "next";

const SITE_URL = "https://portfolio-ten-beta-giz7qbypuj.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-11-26T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
