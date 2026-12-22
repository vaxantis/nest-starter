import { ImageResponse } from "next/og";
import { site } from "@/site";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** The logo in the browser tab. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", justifyContent: "flex-end", background: "#0a0a0a" }}>
        <div style={{ width: 32, height: 32, background: site.accent }} />
      </div>
    ),
    size
  );
}
