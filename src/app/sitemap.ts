import type { MetadataRoute } from "next";
import { serviceDetailsMap } from "@/features/services/lib/service-details";
import { ROUTES } from "@/routes";
import { siteMetadataBase } from "@/shared/lib/seo";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages = [
    { path: ROUTES.home, priority: 1, changeFrequency: "weekly" as const },
    { path: ROUTES.services, priority: 0.9, changeFrequency: "monthly" as const },
    ...Object.keys(serviceDetailsMap).map((slug) => ({
      path: `${ROUTES.services}/${slug}`,
      priority: 0.85,
      changeFrequency: "monthly" as const,
    })),
    { path: ROUTES.work, priority: 0.8, changeFrequency: "monthly" as const },
    { path: ROUTES.howWeWork, priority: 0.8, changeFrequency: "monthly" as const },
    { path: ROUTES.about, priority: 0.7, changeFrequency: "monthly" as const },
    { path: ROUTES.faq, priority: 0.7, changeFrequency: "monthly" as const },
    { path: ROUTES.contact, priority: 0.7, changeFrequency: "yearly" as const },
    { path: ROUTES.privacy, priority: 0.3, changeFrequency: "yearly" as const },
    { path: ROUTES.terms, priority: 0.3, changeFrequency: "yearly" as const },
    { path: ROUTES.cookies, priority: 0.3, changeFrequency: "yearly" as const },
  ];

  return pages.map((page) => ({
    url: new URL(page.path, siteMetadataBase).toString(),
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
