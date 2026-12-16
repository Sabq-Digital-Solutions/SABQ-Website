import type { Metadata } from "next";
import { HomeRoute } from "@/features/home/routes/home-route";
import { ROUTES } from "@/routes";
import { canonicalMetadata, openGraphImages } from "@/shared/lib/seo";

export const metadata: Metadata = {
  ...canonicalMetadata(ROUTES.home),
  title: { absolute: "سَبْق | SABQ — برمجة بتسبق السوق بخطوة" },
  description:
    "سبق بتحوّل فكرتك لمنتج رقمي سريع وجاهز للنمو: مواقع، تطبيقات، متاجر صيدليات، وأنظمة برمجية مخصصة للشركات في مصر والخليج.",
  openGraph: {
    title: "سَبْق | SABQ — برمجة بتسبق السوق بخطوة",
    description: "حلول برمجية مخصصة وأنظمة رقمية متكاملة تفهم عملك، تسهّل إدارته، وتساعدك على التقدّم.",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: "سَبْق | SABQ — برمجة بتسبق السوق بخطوة",
    description:
      "سبق بنحوّل فكرتك لمنتج رقمي سريع وجاهز للنمو: مواقع، تطبيقات، وأنظمة برمجية مخصصة للشركات في مصر والخليج.",
    images: openGraphImages,
  },
};

export default function HomePage() {
  return <HomeRoute />;
}
