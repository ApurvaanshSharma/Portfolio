import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0f0f12",
        }}
      >
        <div
          style={{
            width: 92,
            height: 92,
            borderRadius: 9999,
            border: "8px solid #cbff3f",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ width: 22, height: 22, borderRadius: 9999, background: "#cbff3f" }} />
        </div>
      </div>
    ),
    size,
  );
}
