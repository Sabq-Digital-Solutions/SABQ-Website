import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Changa } from "next/font/google";

import { JsonLd } from "@/shared/components/json-ld";
import { SiteFooter } from "@/shared/components/site-footer";
import { SiteHeader } from "@/shared/components/site-header";
import { Toaster } from "@/shared/ui/sonner";
import { contactMeta } from "@/content/site";
import { openGraphImages, siteMetadataBase, siteUrl } from "@/shared/lib/seo";

import "./globals.css";

const changa = Changa({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-changa",
});

export const metadata: Metadata = {
  metadataBase: siteMetadataBase,
  title: {
    default: "سَبْق | SABQ — برمجة بتسبق السوق بخطوة",
    template: "%s | سَبْق SABQ",
  },
  description:
    "سَبْق شريكك التقني والإبداعي: حلول برمجية مخصصة وأنظمة رقمية متكاملة للشركات الناشئة والصغيرة والمتوسطة في مصر والخليج.",
  applicationName: "SABQ",
  authors: [{ name: "SABQ" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  keywords: [
    "تطوير البرمجيات",
    "تطوير برمجيات مخصصة",
    "حلول رقمية",
    "متاجر الصيدليات",
    "الأنظمة التعليمية",
    "إدارة العيادات",
    "تطوير تطبيقات",
    "سَبْق",
    "SABQ",
    "مصر",
    "الخليج",
  ],
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: "SABQ سبق",
    title: "سَبْق | SABQ — برمجة بتسبق السوق بخطوة",
    description:
      "حلول برمجية مخصصة وأنظمة رقمية متكاملة تفهم عملك، تسهّل إدارته، وتساعدك على التقدّم.",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: "سَبْق | SABQ",
    description: "حلول برمجية مخصصة وأنظمة رقمية للشركات في مصر والخليج.",
    images: openGraphImages,
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/favicon.png", sizes: "180x180", type: "image/png" }],
  },
};

const themeInitScript = `try{var v=localStorage.getItem("color-scheme");if(v==="light"||v==="dark"){document.querySelector('meta[name="color-scheme"]')?.setAttribute("content",v)}}catch(e){}`;

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "سَبْق | SABQ",
      url: siteUrl,
      description:
        "شركة حلول رقمية وتطوير برمجيات مخصصة ومتاجر إلكترونية للصيدليات في مصر ودول مجلس التعاون الخليجي.",
      logo: `${siteUrl}/images/og-sabq.png`,
      email: contactMeta.email,
      telephone: contactMeta.phone,
      areaServed: ["EG", "SA", "AE", "KW", "QA", "BH", "OM"],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: contactMeta.phone,
        email: contactMeta.email,
        contactType: "sales",
        availableLanguage: ["Arabic", "English"],
      },
      sameAs: ["https://www.linkedin.com/company/sabq"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "سَبْق | SABQ",
      inLanguage: "ar",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <JsonLd data={organizationSchema} />
      </head>
      <body className={`${changa.variable} ${changa.className} antialiased`}>
        <a
          href="#main-content"
          className="sr-only fixed inset-s-4 top-4 z-100 rounded-[10px] bg-cream p-4 text-deep focus:not-sr-only focus:ring-2 focus:ring-lime"
        >
          تخطّي إلى المحتوى
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
