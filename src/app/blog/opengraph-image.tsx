import { OG_BRAND, ogSize, renderOgCard } from "@/lib/og-card";

export const runtime = "edge";
export const alt = `Blog by ${OG_BRAND}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    title: "Blog",
    tagline: "Notes from building web and mobile products",
    maxNameSize: 152,
  });
}
