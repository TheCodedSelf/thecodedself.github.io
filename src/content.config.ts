// Defines the blog post collection: Markdown files whose front matter fixes each post's public URL.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  // The `slug` front matter becomes the entry id verbatim, preserving the mixed-case URLs from the Jekyll site.
  loader: glob({ pattern: "*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    slug: z.string().regex(/^[A-Za-z0-9-]+$/, "Post slugs are URL path segments: letters, digits and hyphens only"),
  }),
});

export const collections = { posts };
