import { ImageResponse } from "next/og";

export const alt = "Nikhil Pawar — Full-Stack Developer & CS Student";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 80% 25%, rgba(220, 38, 38, 0.16) 0%, #0E0E12 45%, #07070A 100%)",
          color: "#F4F1EA",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            fontSize: 18,
            letterSpacing: "0.2em",
            color: "#F87171",
            textTransform: "uppercase",
          }}
        >
          <span>SOFTWARE ENGINEERING PORTFOLIO</span>
          <span>INDORE, INDIA</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 0.95,
              color: "#F4F1EA",
            }}
          >
            Nikhil Pawar
          </div>
          <div
            style={{
              fontSize: 36,
              color: "#F87171",
              fontWeight: 500,
            }}
          >
            Full-Stack Developer building fast, practical web apps.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            fontSize: 20,
            color: "#A1A1AA",
          }}
        >
          <span>Next.js &bull; TypeScript &bull; PostgreSQL</span>
          <span style={{ color: "#F4F1EA" }}>
            Open to Software Engineering Internships
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
