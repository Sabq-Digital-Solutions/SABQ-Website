import type { Metadata } from "next";
import { LegalDocumentLayout, type LegalSection } from "@/features/legal/components/legal-document-layout";
import { canonicalMetadata } from "@/shared/lib/seo";

export const metadata: Metadata = {
  ...canonicalMetadata("/terms"),
  title: "الشروط والأحكام",
  description: "تُخصَّص هذه الصفحة لعرض الشروط والأحكام المعتمدة لاستخدام موقع سَبْق وخدماتها الرقمية.",
};

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "١. القبول ونطاق التطبيق",
    body: "[مساحة مخصصة لنص قبول الشروط والأحكام ونطاق تطبيقها على زوار الموقع وعملاء خدمات سَبْق.]",
  },
  {
    id: "ip",
    title: "٢. الملكية الفكرية",
    body: "[مساحة مخصصة لتوضيح حقوق الملكية الفكرية للعلامة التجارية، المحتوى، والأنظمة المطورة وفق العقود المعتمدة.]",
  },
  {
    id: "obligations",
    title: "٣. التزامات الاستخدام",
    body: "[مساحة مخصصة لبيان ضوابط الاستخدام السليم للموقع والخدمات الرقمية.]",
  },
  {
    id: "liability",
    title: "٤. حدود المسؤولية",
    body: "[مساحة مخصصة لتوضيح حدود المسؤولية القانونية والتعاقدية المعتمدة.]",
  },
  {
    id: "governing-law",
    title: "٥. القانون الواجب التطبيق",
    body: "[مساحة مخصصة لتحديد الاختصاص القضائي والقانون المنظم للتعاقدات.]",
  },
];

export default function TermsPage() {
  return (
    <LegalDocumentLayout
      activeKey="terms"
      eyebrow="وثيقة قانونية · الشروط والأحكام"
      title="الشروط والأحكام"
      lead="تُخصَّص هذه الصفحة لعرض الشروط والأحكام المعتمدة لاستخدام موقع سَبْق وخدماتها فور اعتماد النص القانوني."
      notice="تنويه: البنود التالية عبارة عن مساحات نصية مهيكلة قابلة للتعديل، تُستبدل بالنص القانوني المعتمد للشروط والأحكام عند تزويده."
      sections={sections}
    />
  );
}
