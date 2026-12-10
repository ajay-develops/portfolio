import { DATA } from "@/data/resume";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactNode } from "react";

/** Shared look of every Open Graph image: white text and a round photo on near-black. */
export const ogSize = { width: 1200, height: 630 };

/** The brand name shown on the images, matching ajaydevelops.in. */
export const OG_BRAND = DATA.brand;

const pngDataUrl = async (path: string) =>
  `data:image/png;base64,${await readFile(join(process.cwd(), "public", path), "base64")}`;

const loadAssets = async () => {
  const [cabinetGrotesk, clashDisplay, photo] = await Promise.all([
    readFile(join(process.cwd(), "public/fonts/CabinetGrotesk-Medium.ttf")),
    readFile(join(process.cwd(), "public/fonts/ClashDisplay-Semibold.ttf")),
    pngDataUrl("my-profile.png"),
  ]);
  return { cabinetGrotesk, clashDisplay, photo };
};

/** Renders content on the shared background with the shared fonts. */
async function renderOgBase(content: (photo: string) => ReactNode) {
  const { cabinetGrotesk, clashDisplay, photo } = await loadAssets();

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
        {content(photo)}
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

/** Renders `children` on the shared background, with the photo top-right (from x=880 to y=320). */
export function renderOgFrame(children: ReactNode) {
  return renderOgBase((photo) => (
    <>
      {children}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo}
        alt=""
        width={256}
        height={256}
        style={{
          position: "absolute",
          // Not `right`: inside a fragment the renderer measures it from the wrong edge.
          left: 880,
          top: 64,
          borderRadius: 128,
          border: "6px solid #ffffff",
          objectFit: "cover",
        }}
      />
    </>
  ));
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

/** A product screen running off the bottom of the card, in a phone or browser frame. */
function ProductScreen({ src, site }: { src: string; site?: string }) {
  if (site) {
    return (
      <div
        style={{
          position: "absolute",
          left: 716,
          top: 72,
          width: 484,
          height: 558,
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#161616",
          borderTopLeftRadius: 18,
          overflow: "hidden",
        }}
      >
        <div style={{ height: 50, paddingLeft: 26, paddingTop: 11, fontSize: 24, lineHeight: 1.2 }}>
          {site}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={482} height={508} style={{ marginLeft: 2 }} />
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 745,
        top: 64,
        width: 370,
        height: 566,
        display: "flex",
        padding: "8px 8px 0",
        backgroundColor: "#161616",
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
      }}
    >
      <div
        style={{
          width: 354,
          height: 558,
          display: "flex",
          paddingTop: 14,
          backgroundColor: "#ffffff",
          borderTopLeftRadius: 32,
          borderTopRightRadius: 32,
          overflow: "hidden",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={354} height={544} />
      </div>
    </div>
  );
}

/** Case study card: name and tagline on the left, the product on a panel in its own colour. */
export async function renderOgCaseStudy({
  title,
  tagline,
  image,
  color,
  site,
}: {
  title: string;
  tagline?: string;
  /** PNG path inside `public/`. */
  image: string;
  color: string;
  /** Address shown in the browser bar. Without it the screen is shown in a phone. */
  site?: string;
}) {
  const screen = await pngDataUrl(image);
  const name = isName(title);
  const longest = Math.max(...title.split(" ").map((word) => word.length));
  // Nine wide letters fill the text side at 96px.
  const nameSize = longest <= 8 ? 124 : Math.floor((96 * 9) / longest);

  return renderOgBase((photo) => (
    <>
      <div
        style={{
          position: "absolute",
          left: 660,
          top: 0,
          width: 540,
          height: 630,
          backgroundColor: color,
        }}
      />
      <ProductScreen src={screen} site={site} />
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 68,
          width: 560,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Clash Display",
            fontSize: name ? nameSize : 64,
            lineHeight: name ? 0.96 : 1.05,
            letterSpacing: name ? "-0.02em" : "0em",
          }}
        >
          {(name ? title.split(" ") : [title]).map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>
        {tagline && (
          <div style={{ marginTop: 26, fontSize: 46, lineHeight: 1.15, textWrap: "balance" }}>
            {tagline}
          </div>
        )}
      </div>
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 478,
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo}
          alt=""
          width={96}
          height={96}
          style={{ borderRadius: 48, border: "4px solid #ffffff", objectFit: "cover" }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginLeft: 22,
            fontSize: 34,
            lineHeight: 1.2,
          }}
        >
          <div>Case study by</div>
          <div>{OG_BRAND}</div>
        </div>
      </div>
    </>
  ));
}
