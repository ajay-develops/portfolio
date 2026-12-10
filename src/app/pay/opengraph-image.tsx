import { OG_BRAND, ogSize, renderOgCard } from "@/lib/og-card";

export const alt = `Pay an invoice from ${OG_BRAND}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    title: "Pay an invoice",
    tagline: "Use the secure link in your invoice email",
  });
}
