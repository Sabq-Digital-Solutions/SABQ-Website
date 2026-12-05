import type { Metadata } from "next";
import { LegalDocumentLayout, type LegalSection } from "@/features/legal/components/legal-document-layout";
import { canonicalMetadata } from "@/shared/lib/seo";

export const metadata: Metadata = {
  ...canonicalMetadata("/cookies"),
  title: "سياسة ملفات تعريف الارتباط",
  description: "تُخصَّص هذه الصفحة لعرض سياسة استخدام ملفات تعريف الارتباط على موقع سَبْق.",
};

const sections: LegalSection[] = [
  {
    id: "what-are-cookies",
    title: "١. ما هي ملفات تعريف الارتباط",
    body: "[مساحة مخصصة للتعريف بملفات تعريف الارتباط ودورها في تحسين تجربة التصفح وحفظ تفضيلات المظهر.]",
  },
  {
    id: "types",
    title: "٢. أنواع الملفات المستخدمة",
    body: "[مساحة مخصصة لتفصيل الملفات الضرورية لتشغيل الموقع وتفضيلات المستخدم.]",
  },
  {
    id: "manage",
    title: "٣. إدارة التفضيلات والتعطيل",
    body: "[مساحة مخصصة لتوضيح كيفية التحكم في ملفات تعريف الارتباط من إعدادات المتصفح.]",
  },
];

export default function CookiesPage() {
  return (
    <LegalDocumentLayout
      activeKey="cookies"
      eyebrow="وثيقة قانونية · ملفات تعريف الارتباط"
      title="سياسة ملفات تعريف الارتباط"
      lead="تُخصَّص هذه الصفحة لعرض سياسة ملفات تعريف الارتباط المعتمدة لدى سَبْق فور اعتماد النص القانوني."
      notice="تنويه: البنود التالية عبارة عن مساحات نصية مهيكلة قابلة للتعديل، تُستبدل بالنص القانوني المعتمد عند تزويده."
      sections={sections}
    />
  );
}
