import { getCaseStudies } from "@/lib/content";
import { OG_BRAND, ogSize, renderOgCard } from "@/lib/og-card";

export const runtime = "edge";
export const alt = `Case study by ${OG_BRAND}`;
export const size = ogSize;
export const contentType = "image/png";

/** Case study titles read "Name: what it is", so the name becomes the big text. */
function splitTitle(title: string) {
  const [name, ...rest] = title.split(": ");
  const tagline = rest.join(": ");
  return {
    title: name,
    tagline: tagline && tagline[0].toUpperCase() + tagline.slice(1),
  };
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudies().find((s) => s.slug === slug);
  if (!study) return renderOgCard({ title: "Case studies" });
  return renderOgCard({ ...splitTitle(study.title), footer: alt });
}
