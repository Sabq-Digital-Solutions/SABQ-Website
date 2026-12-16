import { NextResponse } from "next/server";
import { contactMeta, services } from "@/content/site";
import { siteUrl } from "@/shared/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# سَبْق | SABQ — برمجة بتسبق السوق بخطوة",
    "",
    "> شركة حلول رقمية وتطوير برمجيات مخصصة ومتاجر إلكترونية للصيدليات، نخدم الشركات والمؤسسات في مصر ودول مجلس التعاون الخليجي.",
    "",
    `Website: ${siteUrl}`,
    `Email: ${contactMeta.email}`,
    `Phone: ${contactMeta.phone}`,
    `WhatsApp: ${contactMeta.whatsapp}`,
    `Coverage: ${contactMeta.coverage}`,
    "",
    "## Core Pages",
    `- Home: ${siteUrl}/`,
    `- About Us: ${siteUrl}/about`,
    `- Services: ${siteUrl}/services`,
    `- Work & Solutions Gallery: ${siteUrl}/work`,
    `- How We Work (7 Stages): ${siteUrl}/how-we-work`,
    `- FAQ: ${siteUrl}/faq`,
    `- Contact & Consultation: ${siteUrl}/contact`,
    "",
    "## Services",
    ...services.map((s) => `- ${s.title} (${s.badge}): ${siteUrl}/services/${s.slug} — ${s.short}`),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
