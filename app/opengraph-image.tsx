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
          padding: "0 100px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          background: site.accent,
          color: "#0a0a0a",
        }}
      >
        <div style={{ fontSize: 140, letterSpacing: "-0.055em" }}>{site.name}</div>
        <div style={{ marginTop: 24, fontSize: 36 }}>{site.description}</div>
      </div>
    ),
    size
  );
}
