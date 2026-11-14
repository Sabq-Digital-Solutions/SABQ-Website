import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Changa } from "next/font/google";

import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Toaster } from "@/components/ui/sonner";
import { openGraphImages, siteMetadataBase } from "@/lib/seo";

import "./globals.css";

const changa = Changa({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-changa",
});

export const metadata: Metadata = {
  ...(siteMetadataBase ? { metadataBase: siteMetadataBase } : {}),
  title: {
    default: "سَبْق | SABQ — شركة برمجيات وحلول رقمية",
    template: "%s | سَبْق SABQ",
  },
  description:
    "سبق شريكك التقني والإبداعي: حلول برمجية مخصصة ومنتجات SaaS للشركات الناشئة والصغيرة والمتوسطة في مصر والخليج.",
  applicationName: "SABQ",
  authors: [{ name: "SABQ" }],
  keywords: [
    "تطوير البرمجيات",
    "حلول رقمية",
    "منتجات SaaS",
    "تطوير تطبيقات",
    "مصر",
    "الخليج",
  ],
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: "SABQ سبق",
    title: "سَبْق | SABQ — شركة برمجيات وحلول رقمية",
    description:
      "حلول برمجية مخصصة ومنتجات SaaS تفهم عملك، تسهّل إدارته، وتساعدك على التقدّم.",
    images: openGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: "سَبْق | SABQ",
    description: "حلول برمجية مخصصة ومنتجات SaaS للشركات في مصر والخليج.",
    images: openGraphImages,
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${changa.variable} ${changa.className} antialiased`}>
        <a
          href="#main-content"
          className="sr-only fixed inset-s-4 top-4 z-100 bg-cream p-4 text-sabq focus:not-sr-only"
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
