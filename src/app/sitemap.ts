import type { MetadataRoute } from "next";

import { siteMetadataBase } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteMetadataBase) {
    throw new Error("Set NEXT_PUBLIC_SITE_URL to generate the sitemap.");
  }

  const pages = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/work", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" as const },
  ];

  return pages.map((page) => ({
    url: new URL(page.path, siteMetadataBase).toString(),
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
