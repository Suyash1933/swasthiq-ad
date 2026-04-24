export const runtime = "edge";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "SwasthiQ - AI-Powered EMR for Indian Clinics";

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
            fontSize: 64,
            fontWeight: 800,
            color: "#FFFFFF",
            marginBottom: 16,
          }}
        >
          SwasthiQ
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#4ABFBF",
            marginBottom: 24,
          }}
        >
          AI-Powered EMR for Indian Clinics
        </div>
        <div
          style={{
            fontSize: 20,
            color: "rgba(255,255,255,0.6)",
          }}
        >
          www.swasthiq.in
        </div>
      </div>
    ),
    { ...size }
  );
}
