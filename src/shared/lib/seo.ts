import type { Metadata } from "next";
import { env } from "@/env";

export const siteUrl = env.NEXT_PUBLIC_SITE_URL ?? "https://sabq.dev";
export const siteMetadataBase = new URL(siteUrl);

export const openGraphImages = [
  {
    url: new URL("/images/og-sabq.png", siteMetadataBase).toString(),
    width: 600,
    height: 600,
    alt: "سَبْق | SABQ — برمجة بتسبق السوق بخطوة",
  },
];

export function canonicalMetadata(path: string): Pick<Metadata, "alternates"> {
  return {
    alternates: {
      canonical: new URL(path, siteMetadataBase),
    },
  };
}
