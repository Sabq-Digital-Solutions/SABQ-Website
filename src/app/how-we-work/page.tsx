import type { Metadata } from "next";
import { HowWeWorkRoute } from "@/features/how-we-work/routes/how-we-work-route";
import { canonicalMetadata, openGraphImages } from "@/shared/lib/seo";

export const metadata: Metadata = {
  ...canonicalMetadata("/how-we-work"),
  title: "كيف نعمل",
  description: "سبع مراحل مترابطة في سَبْق من الاكتشاف وفهم العمل حتى الإطلاق والتطوير المستمر.",
  openGraph: {
    title: "كيف نعمل | سَبْق SABQ",
    description: "رحلة واضحة من أول مكالمة لبعد التسليم.",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: "كيف نعمل | سَبْق SABQ",
    description: "رحلة واضحة من أول مكالمة لبعد التسليم.",
    images: openGraphImages,
  },
};

export default function HowWeWorkPage() {
  return <HowWeWorkRoute />;
}
