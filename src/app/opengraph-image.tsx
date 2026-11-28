import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

export const alt = `${profile.name} — BIM Engineer portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const grid = Array.from({ length: 11 }, (_, i) => i);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#050a14",
          padding: 72,
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {grid.map((i) => (
          <div key={`v${i}`} style={{ position: "absolute", left: i * 120, top: 0, width: 1, height: 630, background: "rgba(43,212,255,0.08)" }} />
        ))}
        {grid.slice(0, 6).map((i) => (
          <div key={`h${i}`} style={{ position: "absolute", top: i * 120, left: 0, height: 1, width: 1200, background: "rgba(43,212,255,0.08)" }} />
        ))}
        <div style={{ display: "flex", alignItems: "center", gap: 16, color: "#2bd4ff", fontSize: 22, letterSpacing: 4 }}>
          <div style={{ width: 14, height: 14, background: "#2bd4ff" }} />
          BIM · DIGITAL CONSTRUCTION
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, color: "#fff", lineHeight: 1.05 }}>Engineering the Future</div>
          <div style={{ fontSize: 76, fontWeight: 700, color: "#fff", lineHeight: 1.05, display: "flex" }}>
            Through&nbsp;<span style={{ color: "#2bd4ff" }}>BIM.</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, color: "#fff", fontWeight: 600 }}>{profile.name}</div>
            <div style={{ fontSize: 22, color: "#a9b5c7", marginTop: 8 }}>{profile.designation.join("  |  ")}</div>
          </div>
          <div style={{ fontSize: 18, color: "#8a98ad", letterSpacing: 3 }}>PLANT 3D · REVIT MEP · NAVISWORKS</div>
        </div>
      </div>
    ),
    size,
  );
}
