import { DATA } from "@/data/resume";
import { ImageResponse } from "next/og";
import type { ReactNode } from "react";

/** Shared look of every Open Graph image: white text and a round photo on near-black. */
export const ogSize = { width: 1200, height: 630 };

/** The brand name shown on the images, matching ajaydevelops.in. */
export const OG_BRAND = "Ajay Develops";

const loadFonts = () =>
  Promise.all([
    fetch(
      new URL("../../public/fonts/CabinetGrotesk-Medium.ttf", import.meta.url),
    ).then((res) => res.arrayBuffer()),
    fetch(
      new URL("../../public/fonts/ClashDisplay-Semibold.ttf", import.meta.url),
    ).then((res) => res.arrayBuffer()),
  ]);

/** Renders `children` on the shared background, with the photo top-right (from x=880 to y=320). */
export async function renderOgFrame(children: ReactNode) {
  const [cabinetGrotesk, clashDisplay] = await loadFonts();

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          backgroundColor: "#0a0a0a",
          color: "#ffffff",
          fontFamily: "Cabinet Grotesk",
        }}
      >
        {children}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={new URL(DATA.avatarUrl, DATA.url).toString()}
          alt=""
          width={256}
          height={256}
          style={{
            position: "absolute",
            right: 64,
            top: 64,
            borderRadius: 128,
            border: "6px solid #ffffff",
            objectFit: "cover",
          }}
        />
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Cabinet Grotesk", data: cabinetGrotesk, weight: 400, style: "normal" },
        { name: "Clash Display", data: clashDisplay, weight: 400, style: "normal" },
      ],
    },
  );
}

/** Widest text that stays clear of the photo. */
const TEXT_WIDTH = 800;

/** One or two short words are shown as a big name, one word per line. */
const isName = (title: string) => {
  const words = title.split(" ");
  return words.length <= 2 && words.every((word) => word.length <= 12);
};

function titleSize(title: string, maxNameSize: number) {
  if (isName(title)) {
    // Nine wide letters fill the space beside the photo at 136px.
    const longest = Math.max(...title.split(" ").map((word) => word.length));
    return Math.min(maxNameSize, Math.floor((136 * 9) / longest));
  }
  if (title.length <= 40) return 88;
  return title.length <= 75 ? 76 : 60;
}

/** Card for the blog and case study pages: title, optional tagline and a footer line. */
export function renderOgCard({
  title,
  tagline,
  footer = OG_BRAND,
  maxNameSize = 136,
}: {
  title: string;
  tagline?: string;
  footer?: string;
  maxNameSize?: number;
}) {
  const name = isName(title);
  // The non-breaking space keeps a long title from ending on a single word.
  const lines = name ? title.split(" ") : [title.replace(/ (\S+)$/, "\u00a0$1")];

  return renderOgFrame(
    <>
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 68,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: TEXT_WIDTH,
            fontFamily: "Clash Display",
            fontSize: titleSize(title, maxNameSize),
            lineHeight: name ? 0.96 : 1.05,
            letterSpacing: name ? "-0.02em" : "0em",
          }}
        >
          {lines.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
        {tagline && (
          <div
            style={{
              // Below a two-line name the tagline clears the photo and can run wider.
              width: lines.length > 1 ? 1072 : TEXT_WIDTH - 20,
              marginTop: 28,
              fontSize: 52,
              lineHeight: 1.15,
              textWrap: "balance",
            }}
          >
            {tagline}
          </div>
        )}
      </div>
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 522,
          fontSize: 40,
          lineHeight: 1.2,
        }}
      >
        {footer}
      </div>
    </>,
  );
}
