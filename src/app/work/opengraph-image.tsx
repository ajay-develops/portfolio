import { OG_BRAND, ogSize, renderOgCard } from "@/lib/og-card";

export const runtime = "edge";
export const alt = `Case studies by ${OG_BRAND}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    title: "Case studies",
    tagline: "Web and mobile products I've built",
    maxNameSize: 152,
  });
}
