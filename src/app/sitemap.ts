import type { MetadataRoute } from "next";
import { DATA } from "@/data/resume";
import { getCaseStudies, getPublishedPosts, postSlug } from "@/lib/content";
import { lastModified } from "@/lib/last-modified";

/**
 * Each page's date is when its content last changed in git, so search engines
 * know what to recrawl. The IndexNow workflow (.github/workflows/indexing.yml)
 * also reads these dates to find the pages each deploy changed.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublishedPosts();
  const studies = getCaseStudies();
  const studyFile = (study: (typeof studies)[number]) => `content/work/${study._meta.filePath}`;
  const postFile = (post: (typeof posts)[number]) => `content/blog/${post._meta.filePath}`;

  return [
    {
      url: DATA.url,
      lastModified: lastModified("src/app/page.tsx", "src/components/section", "src/data/resume.tsx"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${DATA.url}/work`,
      lastModified: lastModified("src/app/work/page.tsx", ...studies.map(studyFile)),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...studies.map((study) => ({
      url: `${DATA.url}/work/${study.slug}`,
      lastModified: lastModified(studyFile(study)) ?? study.publishedAt,
      priority: 0.8,
    })),
    {
      url: `${DATA.url}/privacy`,
      lastModified: lastModified("src/app/privacy/page.tsx"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    ...(posts.length > 0
      ? [
          {
            url: `${DATA.url}/blog`,
            lastModified: lastModified("src/app/blog/page.tsx", ...posts.map(postFile)),
            changeFrequency: "weekly" as const,
            priority: 0.6,
          },
        ]
      : []),
    ...posts.map((post) => ({
      url: `${DATA.url}/blog/${postSlug(post)}`,
      lastModified: lastModified(postFile(post)) ?? post.updatedAt ?? post.publishedAt,
      priority: 0.6,
    })),
  ];
}
