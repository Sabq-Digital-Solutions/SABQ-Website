import type { MetadataRoute } from "next";

import { siteMetadataBase } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "Googlebot", allow: "/" },
      { userAgent: "Bingbot", allow: "/" },
      { userAgent: ["Twitterbot", "facebookexternalhit"], allow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    ...(siteMetadataBase
      ? { sitemap: new URL("/sitemap.xml", siteMetadataBase).toString() }
      : {}),
  };
}
