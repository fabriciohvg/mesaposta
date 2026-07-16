import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #4b5a3c 0%, #b98f4a 55%, #c97b7b 100%)",
        }}
      />
    ),
    { ...size }
  );
}
