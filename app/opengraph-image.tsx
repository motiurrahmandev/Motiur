import { siteConfig } from "@/lib/site";
import { ImageResponse } from "next/og";

// Default social share image for every page that doesn't set its own.
export const alt = `${siteConfig.name} — ${siteConfig.jobTitle}`;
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
          padding: 80,
          background: "#111111",
          color: "#f5f5f2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36 }}>
          <div style={{ width: 20, height: 20, borderRadius: 999, background: "#ff4d00" }} />
          {siteConfig.shortName}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 700, lineHeight: 1 }}>
          <span>I DESIGN. I BUILD.</span>
          <span>I MAKE THE WEB BETTER.</span>
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#a1a19c" }}>
          {siteConfig.name} · {siteConfig.jobTitle}
        </div>
      </div>
    ),
    size,
  );
}
