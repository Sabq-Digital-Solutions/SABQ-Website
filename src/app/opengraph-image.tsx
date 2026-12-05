import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(145deg, #0b1c1c 0%, #12302f 55%, #1b3f40 100%)",
          color: "#f3efe7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#ffd60a",
              letterSpacing: 2,
            }}
          >
            SABQ · سَبْق
          </span>
          <span
            style={{
              fontSize: 18,
              color: "#a9b89c",
              border: "1px solid rgba(169,184,156,0.35)",
              borderRadius: 9999,
              padding: "8px 20px",
            }}
          >
            مصر · دول مجلس التعاون الخليجي
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.2 }}>
            برمجة بتسبق السوق بخطوة
          </div>
          <div style={{ fontSize: 28, color: "#c5c9c2", maxWidth: 920, lineHeight: 1.5 }}>
            حلول برمجية مخصصة ومنتجات SaaS جاهزة، منصات تعليمية، وإدارة العيادات والمراكز الطبية.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(169,184,156,0.25)",
            paddingTop: 24,
            fontSize: 20,
            color: "#a9b89c",
          }}
        >
          <span>sabq.dev</span>
          <span style={{ color: "#ffd60a" }}>Arabic-First · RTL Architecture</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
