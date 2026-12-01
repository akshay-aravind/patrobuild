import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} | Construction & Industrial Materials`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#171918", color: "#F2F0EB", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ width: 48, height: 12, background: "#E76B35" }} />
            <div style={{ width: 34, height: 12, background: "#F2F0EB" }} />
            <div style={{ width: 48, height: 12, background: "#F2F0EB" }} />
          </div>
          <div style={{ display: "flex", fontSize: 44, letterSpacing: -1, textTransform: "uppercase" }}>
            <span style={{ fontWeight: 700 }}>Patro</span>
            <span style={{ fontWeight: 300 }}>Build</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, lineHeight: 0.95, letterSpacing: -5 }}>
          <div>Everything Behind</div>
          <div style={{ color: "#E76B35" }}>What We Build.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#AAA9A2", letterSpacing: 4, borderTop: "1px solid #3a3e3c", paddingTop: 24 }}>
          <span>CONSTRUCTION · INDUSTRIAL · PROCUREMENT</span>
        </div>
      </div>
    ),
    size,
  );
}
