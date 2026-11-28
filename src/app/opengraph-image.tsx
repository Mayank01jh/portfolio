import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Mayank Jhajharia — B.Tech CSE (AI & ML) Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#D6D2CB",
          color: "#080808",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              backgroundColor: "#D9FF36",
              borderRadius: "3px",
            }}
          />
          <span style={{ fontSize: "22px", color: "#59554E" }}>
            PORTFOLIO // 2026
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <h1 style={{ fontSize: "72px", fontWeight: 700, margin: 0 }}>
            Mayank Jhajharia
          </h1>
          <p style={{ fontSize: "30px", color: "#59554E", margin: 0 }}>
            B.Tech CSE (AI &amp; ML) · IILM University, Gurugram
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid #B5B0A6",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#080808",
          }}
        >
          <span>Software Systems · AI/ML · Full-Stack Engineering</span>
          <span
            style={{
              backgroundColor: "#D9FF36",
              color: "#080808",
              padding: "4px 12px",
              borderRadius: "4px",
            }}
          >
            Gurugram, India
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
