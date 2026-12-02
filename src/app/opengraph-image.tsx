import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Jerald James Patiag, Information Technology student and developer";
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
          justifyContent: "flex-end",
          background: "#0f1714",
          color: "#e6ece2",
          padding: "80px",
        }}
      >
        <div
          style={{
            width: 96,
            height: 6,
            background: "#4fd1b4",
            marginBottom: 40,
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 112,
            lineHeight: 1.02,
            letterSpacing: -3,
          }}
        >
          <span>Jerald James</span>
          <span>Patiag</span>
        </div>
        <div
          style={{
            marginTop: 28,
            maxWidth: 900,
            fontSize: 38,
            lineHeight: 1.3,
            color: "#a3b2a8",
          }}
        >
          Information Technology student and developer
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            paddingTop: 28,
            borderTop: "1px solid rgba(230, 236, 226, 0.18)",
            fontSize: 26,
            color: "#a3b2a8",
          }}
        >
          Davao City, Philippines
        </div>
      </div>
    ),
    size,
  );
}
