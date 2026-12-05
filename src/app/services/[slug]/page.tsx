import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/features/services/components/service-detail-view";
import { serviceDetailsMap } from "@/features/services/lib/service-details";
import { JsonLd } from "@/shared/components/json-ld";
import { canonicalMetadata, openGraphImages, siteUrl } from "@/shared/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(serviceDetailsMap).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const detail = serviceDetailsMap[slug];
  if (!detail) return {};

  return {
    ...canonicalMetadata(`/services/${detail.slug}`),
    title: detail.badge,
    description: detail.heroLead,
    openGraph: {
      title: `${detail.badge} | سَبْق SABQ`,
      description: detail.heroLead,
      images: openGraphImages,
    },
    twitter: {
      card: "summary_large_image",
      title: `${detail.badge} | سَبْق SABQ`,
      description: detail.heroLead,
      images: openGraphImages,
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const detail = serviceDetailsMap[slug];
  if (!detail) notFound();

  const serviceUrl = `${siteUrl}/services/${detail.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: detail.badge,
        description: detail.heroLead,
        url: serviceUrl,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: ["EG", "SA", "AE", "KW", "QA", "BH", "OM"],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "الخدمات", item: `${siteUrl}/services` },
          { "@type": "ListItem", position: 3, name: detail.badge, item: serviceUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: detail.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <ServiceDetailView detail={detail} />
    </>
  );
}
