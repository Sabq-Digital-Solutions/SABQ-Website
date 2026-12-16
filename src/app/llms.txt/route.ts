import { NextResponse } from "next/server";
import { contactMeta, services } from "@/content/site";
import { siteUrl } from "@/shared/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# سَبْق | SABQ",
    "",
    "> شركة حلول رقمية وتطوير برمجيات مخصصة ومتاجر إلكترونية للصيدليات، نخدم الشركات والمؤسسات في مصر ودول مجلس التعاون الخليجي.",
    "",
    "## Core Pages",
    `- [الرئيسية — SABQ Home](${siteUrl}/): نظرة شاملة على حلول سَبْق الرقمية ومنهجية العمل.`,
    `- [من نحن — About SABQ](${siteUrl}/about): رؤية سَبْق، القيم، وفلسفة البدء بفهم العمل قبل البرمجة.`,
    `- [الخدمات والحلول — Services](${siteUrl}/services): استعراض المسارات الستة للحلول البرمجية والرقمية.`,
    `- [أعمالنا — Solutions & Work](${siteUrl}/work): نماذج وتطبيقات عملية في التعليم، العيادات، وإدارة الأعمال.`,
    `- [طريقة العمل — How We Work](${siteUrl}/how-we-work): رحلة العمل في ٧ مراحل واضحة من الاكتشاف إلى الدعم والتطوير.`,
    `- [الأسئلة الشائعة — FAQ](${siteUrl}/faq): إجابات تفصيلية حول الخدمات، التعاقد، والدعم الفني.`,
    `- [تواصل معنا — Contact](${siteUrl}/contact): حجز استشارة أولية مجانية وإرسال تفاصيل المشروع.`,
    "",
    "## Services",
    ...services.map(
      (s) => `- [${s.title} (${s.badge})](${siteUrl}/services/${s.slug}): ${s.short}`,
    ),
    "",
    "## Contact & Coverage",
    `- [Contact Page](${siteUrl}/contact): Email ${contactMeta.email} | Phone ${contactMeta.phone} | WhatsApp ${contactMeta.whatsapp} | Coverage: ${contactMeta.coverage}`,
    "",
    "## Machine-Readable Resources",
    `- [Sitemap](${siteUrl}/sitemap.xml): XML sitemap of all indexable pages.`,
    `- [Robots](${siteUrl}/robots.txt): Crawler directives for search and AI agents.`,
    `- [Web Manifest](${siteUrl}/manifest.webmanifest): Progressive web app metadata.`,
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
