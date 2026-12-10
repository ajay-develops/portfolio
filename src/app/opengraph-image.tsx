import { DATA } from "@/data/resume";
import { OG_BRAND, ogSize, renderOgFrame } from "@/lib/og-card";

export const runtime = "edge";
export const alt = `${OG_BRAND}, ${DATA.role}`;
export const size = ogSize;
export const contentType = "image/png";

/** Link preview for the home page: big brand name and photo, readable at chat size. */
export default function Image() {
  return renderOgFrame(
    <>
      <div
        style={{
          position: "absolute",
          left: 56,
          top: 72,
          display: "flex",
          flexDirection: "column",
          fontFamily: "Clash Display",
          fontSize: 176,
          lineHeight: 0.92,
          letterSpacing: "-0.02em",
        }}
      >
        {OG_BRAND.split(" ").map((word) => (
          <div key={word}>{word}</div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 500,
          fontSize: 56,
          lineHeight: 1.2,
        }}
      >
        {DATA.role}
      </div>
    </>,
  );
}
