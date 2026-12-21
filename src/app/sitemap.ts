import type { MetadataRoute } from "next";
import { DATA } from "@/data/resume";
import { getCaseStudies, getPublishedPosts, postSlug } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublishedPosts();
  return [
    { url: DATA.url, changeFrequency: "monthly", priority: 1 },
    { url: `${DATA.url}/work`, changeFrequency: "monthly", priority: 0.9 },
    ...getCaseStudies().map((study) => ({
      url: `${DATA.url}/work/${study.slug}`,
      lastModified: study.publishedAt,
      priority: 0.8,
    })),
    { url: `${DATA.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    ...(posts.length > 0
      ? [{ url: `${DATA.url}/blog`, changeFrequency: "weekly" as const, priority: 0.6 }]
      : []),
    ...posts.map((post) => ({
      url: `${DATA.url}/blog/${postSlug(post)}`,
      lastModified: post.updatedAt ?? post.publishedAt,
      priority: 0.6,
    })),
  ];
}
