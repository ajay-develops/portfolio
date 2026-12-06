import { renderOgCard, ogSize } from "@/lib/og-card";

export const runtime = "edge";
export const alt = "Case studies";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    title: "Case studies",
    description:
      "Web and mobile products I've built for clients: the problem, what I built and the results.",
  });
}
