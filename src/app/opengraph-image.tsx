import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";

export const runtime = "edge";

/** The brand name shown on the image, matching ajaydevelops.in. */
const BRAND = ["Ajay", "Develops"];

export const alt = `${BRAND.join(" ")}, ${DATA.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const loadFonts = () =>
  Promise.all([
    fetch(
      new URL("../../public/fonts/CabinetGrotesk-Medium.ttf", import.meta.url),
    ).then((res) => res.arrayBuffer()),
    fetch(
      new URL("../../public/fonts/ClashDisplay-Semibold.ttf", import.meta.url),
    ).then((res) => res.arrayBuffer()),
  ]);

/** Link preview for the home page: big brand name and photo, readable at chat size. */
export default async function Image() {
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
        }}
      >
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
          {BRAND.map((word) => (
            <div key={word}>{word}</div>
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            left: 64,
            top: 500,
            fontFamily: "Cabinet Grotesk",
            fontSize: 56,
            lineHeight: 1.2,
          }}
        >
          {DATA.role}
        </div>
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
      ...size,
      fonts: [
        { name: "Cabinet Grotesk", data: cabinetGrotesk, weight: 400, style: "normal" },
        { name: "Clash Display", data: clashDisplay, weight: 400, style: "normal" },
      ],
    },
  );
}
