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
          paddingTop: 130,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "#2E62F0",
          color: "white",
        }}
      >
        <div style={{ fontSize: 108, letterSpacing: "-0.04em" }}>{site.name}</div>
        <div style={{ marginTop: 20, width: 800, justifyContent: "center", textAlign: "center", fontSize: 34 }}>
          {site.description}
        </div>
        <svg width="1200" height="170" viewBox="0 0 1200 170" style={{ position: "absolute", bottom: 0, left: 0 }}>
          {[60, 230, 410, 600, 800, 980, 1150].map((x, index) => (
            <circle key={x} cx={x} cy={170} r={index % 2 ? 150 : 115} fill="white" />
          ))}
        </svg>
      </div>
    ),
    size
  );
}
