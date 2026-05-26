import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "EOFY Deals AU — Find Australia's Best EOFY Bargains";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 64, marginBottom: 24 }}>💰</div>
        <div style={{ fontSize: 56, fontWeight: 800, color: "#fbbf24", marginBottom: 16, textAlign: "center" }}>
          EOFY Deals AU
        </div>
        <div style={{ fontSize: 28, color: "#94a3b8", textAlign: "center", maxWidth: 800 }}>
          Australia&apos;s AI-powered EOFY deal finder
        </div>
        <div style={{ fontSize: 22, color: "#64748b", marginTop: 20 }}>
          JB Hi-Fi · Harvey Norman · Officeworks · Amazon AU
        </div>
        <div
          style={{
            marginTop: 40,
            background: "#fbbf24",
            color: "#000",
            fontWeight: 700,
            fontSize: 20,
            padding: "12px 32px",
            borderRadius: 12,
          }}
        >
          eofy.bargains
        </div>
      </div>
    ),
    size
  );
}
