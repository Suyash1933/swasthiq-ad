export const runtime = "edge";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "About SwasthiQ - India's Connected Healthcare Company";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1C3A6D 0%, #0F2347 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: "#4ABFBF",
            marginBottom: 12,
            letterSpacing: 4,
            textTransform: "uppercase" as const,
          }}
        >
          SwasthiQ
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            color: "#FFFFFF",
            marginBottom: 16,
          }}
        >
          About Us
        </div>
        <div
          style={{
            fontSize: 24,
            color: "rgba(255,255,255,0.6)",
          }}
        >
          Building India's Connected Healthcare Ecosystem
        </div>
      </div>
    ),
    { ...size }
  );
}
