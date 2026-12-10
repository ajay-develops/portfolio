import { getPublishedPosts, postSlug } from "@/lib/content";
import { OG_BRAND, ogSize, renderOgCard } from "@/lib/og-card";

// The alt text is set per post in page.tsx.
const footer = `Blog by ${OG_BRAND}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: postSlug(post) }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPublishedPosts().find((p) => postSlug(p) === slug);
  if (!post) return renderOgCard({ title: "Blog" });
  return renderOgCard({ title: post.title, footer });
}
