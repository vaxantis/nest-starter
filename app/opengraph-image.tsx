import { ImageResponse } from "next/og";
import { site } from "@/site";

/** The picture people see when they share a link to the site. */
export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          padding: 80,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#EEF3FF",
          color: "#0F0F11",
        }}
      >
        <svg width="140" height="140" viewBox="0 0 100 100">
          <path fill="#2E62F0" d="M0 0A100 100 0 0 1 100 100A100 100 0 0 1 0 0Z" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, letterSpacing: "-0.04em" }}>{site.name}</div>
          <div style={{ marginTop: 16, fontSize: 36, color: "#52525B" }}>{site.description}</div>
        </div>
      </div>
    ),
    size
  );
}
