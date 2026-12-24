import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#5C141E",
          borderRadius: "6px",
          border: "2px solid #F3ECE0",
          color: "#FAF5EC",
          fontSize: "15px",
          fontWeight: 700,
          fontFamily: "sans-serif",
          letterSpacing: "-0.5px",
        }}
      >
        MJ
      </div>
    ),
    {
      ...size,
    }
  );
}
