import { ImageResponse } from "next/og";

export const alt = "Nirav Korat | AI, Finance & Technology";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#080A10",
          color: "#F5F5F7",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -40,
            width: 620,
            height: 620,
            borderRadius: 620,
            background: "radial-gradient(circle, rgba(139,124,255,0.45), rgba(8,10,16,0) 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 140,
            top: 150,
            width: 260,
            height: 260,
            borderRadius: 260,
            background: "radial-gradient(circle at 32% 28%, #ffffff 0%, #c9c2ff 14%, #5a4fc2 45%, #0b0c14 78%)",
            boxShadow: "0 0 120px rgba(139,124,255,0.5)",
          }}
        />
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#A1A6B5" }}>NIRAV KORAT.</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -3, lineHeight: 1 }}>Nirav Korat</div>
          <div style={{ fontSize: 38, marginTop: 20, color: "#A1A6B5", maxWidth: 760 }}>
            Building at the intersection of AI, Finance &amp; Technology.
          </div>
        </div>
        <div style={{ display: "flex", gap: 40, fontSize: 20, letterSpacing: 4, color: "#72798B" }}>
          <span>AI / FINANCE / TECHNOLOGY</span>
          <span style={{ color: "#65C9FF" }}>B.TECH ICT · 2028</span>
        </div>
      </div>
    ),
    size,
  );
}
