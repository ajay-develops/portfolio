import { getPublishedPosts, postSlug } from "@/lib/content";
import { OG_BRAND, ogSize, renderOgCard } from "@/lib/og-card";

export const runtime = "edge";
export const alt = `Blog by ${OG_BRAND}`;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPublishedPosts().find((p) => postSlug(p) === slug);
  if (!post) return renderOgCard({ title: "Blog" });
  return renderOgCard({ title: post.title, footer: alt });
}
