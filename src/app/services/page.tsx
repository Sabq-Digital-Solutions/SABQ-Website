import type { Metadata } from "next";
import { ServicesRoute } from "@/features/services/routes/services-route";
import { canonicalMetadata, openGraphImages } from "@/shared/lib/seo";

export const metadata: Metadata = {
  ...canonicalMetadata("/services"),
  title: "الخدمات والحلول",
  description:
    "تطوير برمجيات مخصصة، متاجر إلكترونية للصيدليات، أنظمة تعليمية، إدارة العيادات، منصات الأعمال، والهوية الإبداعية.",
  openGraph: {
    title: "الخدمات والحلول | سَبْق SABQ",
    description: "حلول رقمية مخصصة وأنظمة قطاعية تناسب طريقة عملك، مع تنفيذ موثوق ودعم مستمر.",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: "الخدمات والحلول | سَبْق SABQ",
    description:
      "تطوير برمجيات مخصصة، متاجر إلكترونية للصيدليات، أنظمة تعليمية، إدارة العيادات، منصات الأعمال، والهوية الإبداعية.",
    images: openGraphImages,
  },
};

export default function ServicesPage() {
  return <ServicesRoute />;
}
