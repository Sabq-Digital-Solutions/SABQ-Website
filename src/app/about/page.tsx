import type { Metadata } from "next";
import { AboutRoute } from "@/features/about/routes/about-route";
import { ROUTES } from "@/routes";
import { canonicalMetadata, openGraphImages } from "@/shared/lib/seo";

export const metadata: Metadata = {
  ...canonicalMetadata(ROUTES.about),
  title: "من نحن",
  description: "تعرّف على سبق: شريك تقني وإبداعي يمكّن الأعمال من التقدّم بالتكنولوجيا والإبداع.",
  openGraph: {
    title: "من نحن | سَبْق SABQ",
    description: "رؤيتنا ورسالتنا وفلسفتنا: فهم العميل، البساطة، الجودة، والشراكة.",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: "من نحن | سَبْق SABQ",
    description: "تعرّف على سبق: شريك تقني وإبداعي يمكّن الأعمال من التقدّم بالتكنولوجيا والإبداع.",
    images: openGraphImages,
  },
};

export default function AboutPage() {
  return <AboutRoute />;
}
