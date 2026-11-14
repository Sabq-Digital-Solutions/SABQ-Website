import type { Metadata } from "next";

const publicSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const siteMetadataBase = publicSiteUrl ? new URL(publicSiteUrl) : undefined;
export const openGraphImages = siteMetadataBase
  ? [new URL("/images/SABQ_LOGO_LIGHT.jpg", siteMetadataBase).toString()]
  : undefined;

export function canonicalMetadata(path: string): Pick<Metadata, "alternates"> {
  return siteMetadataBase
    ? { alternates: { canonical: new URL(path, siteMetadataBase) } }
    : {};
}
