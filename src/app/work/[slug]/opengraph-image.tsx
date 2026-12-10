import { DATA } from "@/data/resume";
import { getCaseStudies } from "@/lib/content";
import {
  OG_BRAND,
  ogSize,
  renderOgCard,
  renderOgCaseStudy,
} from "@/lib/og-card";

// The alt text is set per case study in page.tsx.
const footer = `Case study by ${OG_BRAND}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getCaseStudies().map((study) => ({ slug: study.slug }));
}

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

  const text = splitTitle(study.title);
  const { preview, liveUrl } = study;
  if (!preview) return renderOgCard({ ...text, footer });
  return renderOgCaseStudy({
    ...text,
    image: preview.image,
    color: preview.color,
    site:
      preview.frame === "browser"
        ? new URL(liveUrl ?? DATA.url).host
        : undefined,
  });
}
