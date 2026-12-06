import { getCaseStudies } from "@/lib/content";
import { renderOgCard, ogSize } from "@/lib/og-card";
import { DATA } from "@/data/resume";

export const runtime = "edge";
export const alt = "Case study";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudies().find((s) => s.slug === slug);
  if (!study) return renderOgCard({ title: "Case studies" });
  return renderOgCard({
    title: study.title,
    description: study.summary,
    footer: `Case study · ${DATA.name}, ${DATA.role}`,
  });
}
