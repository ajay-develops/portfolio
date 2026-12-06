import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";

/**
 * Shared Open Graph card (1200x630) used by the /work routes: avatar top-left,
 * title, summary and a small footer line. Matches the look of the older
 * opengraph-image.tsx files under src/app and src/app/blog.
 */
export const ogSize = { width: 1200, height: 630 };

async function loadFonts() {
  try {
    const [cabinetGrotesk, clashDisplay] = await Promise.all([
      fetch(
        new URL("../../public/fonts/CabinetGrotesk-Medium.ttf", import.meta.url),
      ).then((res) => res.arrayBuffer()),
      fetch(
        new URL("../../public/fonts/ClashDisplay-Semibold.ttf", import.meta.url),
      ).then((res) => res.arrayBuffer()),
    ]);
    return [
      { name: "Cabinet Grotesk", data: cabinetGrotesk, weight: 400 as const, style: "normal" as const },
      { name: "Clash Display", data: clashDisplay, weight: 600 as const, style: "normal" as const },
    ];
  } catch (error) {
    console.error("Failed to load OG fonts:", error);
    return undefined;
  }
}

export async function renderOgCard({
  title,
  description,
  footer,
}: {
  title: string;
  description?: string;
  footer?: string;
}) {
  const fonts = await loadFonts();
  const avatar = new URL(DATA.avatarUrl, DATA.url).toString();

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", padding: 40, backgroundColor: "#ffffff" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: 40,
            backgroundColor: "#fafafa",
            border: "1px solid #e5e5e5",
            borderRadius: 12,
            fontFamily: "Cabinet Grotesk",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatar}
            alt=""
            width={120}
            height={120}
            style={{ borderRadius: 24, border: "4px solid #e5e5e5", objectFit: "cover" }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontFamily: "Clash Display",
                fontSize: 52,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "#000000",
                marginBottom: 16,
                maxWidth: 1000,
              }}
            >
              {title}
            </div>
            {description && (
              <div style={{ fontSize: 22, lineHeight: 1.5, color: "#404040", maxWidth: 900, marginBottom: 16 }}>
                {description}
              </div>
            )}
            <div style={{ fontSize: 18, color: "#666666" }}>
              {footer ?? `${DATA.name} · ${DATA.role}`}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts },
  );
}
