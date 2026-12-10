import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import remarkGfm from "remark-gfm";
import { z } from "zod";
import { remarkCodeMeta } from "./src/lib/remark-code-meta";

const posts = defineCollection({
    name: "posts",
    directory: "content/blog",
    include: "**/*.mdx",
    schema: z.object({
        title: z.string(),
        publishedAt: z.string(),
        updatedAt: z.string().optional(),
        author: z.string().optional(),
        summary: z.string(),
        image: z.string().optional(),
        /** Drafts are built but hidden from the blog index, sitemap and static routes. */
        draft: z.boolean().optional(),
        content: z.string(),
    }),
    transform: async (document, context) => {
        const mdx = await compileMDX(context, document, {
            remarkPlugins: [remarkGfm, remarkCodeMeta],
        });
        return {
        ...document,
            mdx,
        };
    },
});

const caseStudies = defineCollection({
    name: "caseStudies",
    directory: "content/work",
    include: "**/*.mdx",
    schema: z.object({
        title: z.string(),
        /** Shorter title for search results; keep it under about 47 characters. */
        seoTitle: z.string().optional(),
        client: z.string(),
        summary: z.string(),
        publishedAt: z.string(),
        role: z.string(),
        stack: z.array(z.string()),
        results: z.array(z.string()),
        liveUrl: z.string().optional(),
        /** Lower numbers are listed first on /work. */
        order: z.number().default(100),
        /** Product screen for the link preview image; without it the plain text card is used. */
        preview: z
            .object({
                /** PNG in public/, shown at actual size: 354x544 for a phone, 482x508 for a browser. */
                image: z.string(),
                /** The project's colour, behind the screen. */
                color: z.string(),
                frame: z.enum(["phone", "browser"]),
            })
            .optional(),
        content: z.string(),
    }),
    transform: async (document, context) => {
        const mdx = await compileMDX(context, document, {
            remarkPlugins: [remarkGfm, remarkCodeMeta],
        });
        return {
            ...document,
            slug: document._meta.path.replace(/\.mdx$/, ""),
            mdx,
        };
    },
});

export default defineConfig({
    collections: [posts, caseStudies],
});
