import { DATA } from "@/data/resume";

/**
 * Open Graph fields every page needs. Next.js replaces the layout's `openGraph`
 * when a page sets its own, so spread these into each page's `openGraph`.
 */
export const ogDefaults = {
  siteName: DATA.brand,
  locale: "en_US",
};

/** Raise this when the image design changes, so apps fetch the new image instead of a saved one. */
const IMAGE_VERSION = 2;

/**
 * The generated image of a `[slug]` page, with its own alt text. A static `alt`
 * export in `opengraph-image.tsx` would be the same for every slug.
 */
export const ogImage = (path: string, alt: string) => ({
  url: `${DATA.url}${path}/opengraph-image?v=${IMAGE_VERSION}`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt,
});
