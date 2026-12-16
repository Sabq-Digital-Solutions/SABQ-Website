import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "سَبْق | SABQ — برمجة بتسبق السوق بخطوة",
    short_name: "سَبْق SABQ",
    description:
      "حلول برمجية مخصصة، متاجر إلكترونية للصيدليات، وأنظمة رقمية متكاملة للشركات في مصر والخليج.",
    start_url: "/",
    display: "standalone",
    dir: "rtl",
    lang: "ar",
    background_color: "#11241E",
    theme_color: "#1D3C34",
    icons: [
      {
        src: "/favicon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/images/og-sabq.png",
        sizes: "600x600",
        type: "image/png",
      },
    ],
  };
}
