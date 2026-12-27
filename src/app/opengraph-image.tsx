import { ImageResponse } from "next/og";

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
          background: "#110F1E",
          color: "#F4F1FF",
          padding: "80px",
        }}
      >
        <div
          style={{
            width: 96,
            height: 6,
            background: "#FF9A63",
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
            color: "#A9A3C2",
          }}
        >
          Information Technology student and developer
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            paddingTop: 28,
            borderTop: "1px solid rgba(244, 241, 255, 0.18)",
            fontSize: 26,
            color: "#A9A3C2",
          }}
        >
          Davao City, Philippines
        </div>
      </div>
    ),
    size,
  );
}
