import type { Metadata } from "next";
import { FaqHub } from "@/features/faq/components/faq-hub";
import { JsonLd } from "@/shared/components/json-ld";
import { canonicalMetadata, openGraphImages } from "@/shared/lib/seo";

export const metadata: Metadata = {
  ...canonicalMetadata("/faq"),
  title: "الأسئلة الشائعة",
  description: "إجابات واضحة لأهم الأسئلة حول خدمات سَبْق، التطوير المخصص، المنتجات الجاهزة، والأسعار.",
  openGraph: {
    title: "الأسئلة الشائعة | سَبْق SABQ",
    description: "كل ما تحتاج معرفته قبل بدء مشروعك مع سَبْق.",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: "الأسئلة الشائعة | سَبْق SABQ",
    description: "كل ما تحتاج معرفته قبل بدء مشروعك مع سَبْق.",
    images: openGraphImages,
  },
};

const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "ما الذي يميز سَبْق عن شركات البرمجة التقليدية؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "تركز سَبْق على فهم طبيعة عملك وأهدافك التشغيلية أولًا قبل اقتراح أي حل تقني، وتجمع بين التطوير البرمجي المخصص، المنتجات البرمجية الجاهزة، وبناء الهوية الرقمية تحت سقف واحد.",
      },
    },
    {
      "@type": "Question",
      name: "ما المناطق الجغرافية التي تخدمها سَبْق؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "نخدم الشركات والمؤسسات والعيادات والأكاديميات في مصر ودول مجلس التعاون الخليجي مع تنسيق مرن واجتماعات متابعة عن بُعد.",
      },
    },
    {
      "@type": "Question",
      name: "متى يكون التطوير المخصص هو الخيار الأفضل لمشروعي؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "عندما تكون لديك عمليات خاصة أو تدفقات عمل تميّزك في السوق ولا تغطيها البرامج الجاهزة، أو عندما تحتاج ملكية كاملة للكود.",
      },
    },
    {
      "@type": "Question",
      name: "هل الاستشارة الأولى مجانية وبدون التزام؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "نعم، الجلسة الاستكشافية الأولى مجانية بالكامل وتهدف لمساعدتك على تحديد أنسب نقطة بداية.",
      },
    },
  ],
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqPageSchema} />
      <FaqHub />
    </>
  );
}
