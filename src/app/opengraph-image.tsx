import { ImageResponse } from "next/og";

export const alt = "AmbrinaCaptures. Preserving how it felt. Sports film, editing and photography, Phoenix, Arizona.";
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
          background: "#0c0c0c",
          color: "#f2efe8",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#858580" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#d7261e" }} />
          AmbrinaCaptures
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 108, fontWeight: 800, lineHeight: 0.95, letterSpacing: -3 }}>
          <span>Preserving</span>
          <span>how it felt.</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#858580" }}>
          Sports film, editing and photography · Phoenix, Arizona
        </div>
      </div>
    ),
    size,
  );
}
