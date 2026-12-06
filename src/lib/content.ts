import { allCaseStudies, allPosts } from "content-collections";

export const postSlug = (post: { _meta: { path: string } }) =>
  post._meta.path.replace(/\.mdx$/, "");

/** Published blog posts, newest first. Drafts (draft: true) are excluded everywhere. */
export function getPublishedPosts() {
  return allPosts
    .filter((post) => !post.draft)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
}

/** Case studies in display order. */
export function getCaseStudies() {
  return [...allCaseStudies].sort((a, b) => a.order - b.order);
}
