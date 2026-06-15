import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "PlanVietnam.com";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #2563eb, #1e40af)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontFamily: "Geist",
          padding: 80,
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 800, marginBottom: 16 }}>
          PlanVietnam.com
        </div>
        <div style={{ fontSize: 32, opacity: 0.9, textAlign: "center", maxWidth: 800 }}>
          AI-Powered Vietnam Travel Planning — Plan in Minutes, Book with Confidence
        </div>
        <div
          style={{
            marginTop: 40,
            padding: "12px 32px",
            background: "rgba(255,255,255,0.15)",
            borderRadius: 9999,
            fontSize: 24,
          }}
        >
          ✈️ Plan Your Trip
        </div>
      </div>
    ),
    { ...size }
  );
}
