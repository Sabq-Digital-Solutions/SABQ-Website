import type { Metadata } from "next";
import { WorkRoute } from "@/features/work/routes/work-route";
import { canonicalMetadata, openGraphImages } from "@/shared/lib/seo";

export const metadata: Metadata = {
  ...canonicalMetadata("/work"),
  title: "أعمالنا ونماذج الحلول",
  description:
    "استكشف نماذج الحلول الرقمية التي نطوّرها في سَبْق: الأنظمة التعليمية، إدارة العيادات، ولوحات إدارة الأعمال.",
  openGraph: {
    title: "أعمالنا ونماذج الحلول | سَبْق SABQ",
    description: "نماذج حلول رقمية مصممة لتسهيل الأعمال وتحسين تجربة المستخدمين.",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: "أعمالنا ونماذج الحلول | سَبْق SABQ",
    description: "نماذج حلول رقمية مصممة لتسهيل الأعمال وتحسين تجربة المستخدمين.",
    images: openGraphImages,
  },
};

export default function WorkPage() {
  return <WorkRoute />;
}
