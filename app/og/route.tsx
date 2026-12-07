import { ImageResponse } from "next/og";

export const runtime = "edge";

/** Dynamic Open Graph image: /og?title=...&eyebrow=... (1200×630). */
export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get("title") || "Social, content & ads that turn scrolls into sales.").slice(0, 110);
  const eyebrow = (searchParams.get("eyebrow") || "AcrossMedia").slice(0, 40);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(70% 90% at 85% 0%, #1E4FD8 0%, #111634 38%, #0A0A0F 75%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 100 100">
            <g transform="translate(50 60) rotate(-20)">
              <path d="M -46 0 A 46 14 0 0 1 46 0" fill="none" stroke="#1E4FD8" strokeWidth="5" />
            </g>
            <path d="M17.4 90 L50 20 L82.6 90" fill="none" stroke="#FFFFFF" strokeWidth="15" />
            <g transform="translate(50 60) rotate(-20)">
              <path d="M 46 0 A 46 14 0 0 1 -46 0" fill="none" stroke="#5B86FF" strokeWidth="5" />
              <circle cx="37.7" cy="8" r="5.5" fill="#5B86FF" />
            </g>
          </svg>
          <div style={{ display: "flex", fontSize: 38, fontWeight: 700, letterSpacing: -1 }}>
            Across<span style={{ color: "#5B86FF" }}>Media</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 24, letterSpacing: 5, textTransform: "uppercase", color: "#5B86FF" }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 60 ? 58 : 70, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            {title}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
