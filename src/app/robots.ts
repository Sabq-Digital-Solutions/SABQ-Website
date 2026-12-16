import type { MetadataRoute } from "next";

import { siteMetadataBase } from "@/shared/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "Googlebot", allow: "/" },
      { userAgent: "Bingbot", allow: "/" },
      { userAgent: ["Twitterbot", "facebookexternalhit"], allow: "/" },
      {
        userAgent: ["OAI-SearchBot", "GPTBot", "PerplexityBot", "Google-Extended", "ClaudeBot"],
        allow: "/",
      },
      { userAgent: "*", allow: "/" },
    ],
    host: siteMetadataBase.origin,
    sitemap: new URL("/sitemap.xml", siteMetadataBase).toString(),
  };
}
