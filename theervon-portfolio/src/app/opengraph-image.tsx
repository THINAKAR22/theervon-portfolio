import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Theervon | Website & Custom Software Development";
export const size = { width: 1200, height: 630 };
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
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #07090F 45%, #16337A 100%)",
          color: "#F3F6FB",
        }}
      >
        <div style={{ fontSize: 40, color: "#7CC4FF" }}>Theervon</div>
        <div style={{ fontSize: 78, fontWeight: 700, marginTop: 20, lineHeight: 1.05 }}>
          We turn ideas into digital experiences.
        </div>
        <div style={{ fontSize: 30, marginTop: 30, opacity: 0.78 }}>
          Websites, web apps and custom software. Ideas into Digital Reality.
        </div>
      </div>
    ),
    size
  );
}
