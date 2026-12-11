// Blog post queries and derived reading details (URLs, excerpts, reading time, archive pages).
import { getCollection, type CollectionEntry } from "astro:content";
import { site } from "../site";

export type Post = CollectionEntry<"posts">;

/** All posts, newest first. */
export async function getPostsNewestFirst(): Promise<Post[]> {
  const posts = await getCollection("posts");
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function postPath(post: Post): string {
  return `/${post.id}/`;
}

/**
 * The writing archive's pages: page 1 is "/blog/" and page N is "/blog/pageN/".
 * The Jekyll paginator's old "/pageN/" paths redirect here (see astro.config.mjs).
 */
export function blogPagePath(pageNumber: number): string {
  return pageNumber === 1 ? "/blog/" : `/blog/page${pageNumber}/`;
}

export function chunkIntoBlogPages(posts: Post[]): Post[][] {
  const pages: Post[][] = [];
  for (let start = 0; start < posts.length; start += site.postsPerPage) {
    pages.push(posts.slice(start, start + site.postsPerPage));
  }
  return pages;
}

/** Markdown reduced to readable words: code, images, HTML and link syntax removed. */
function proseFromMarkdown(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*_>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * A short plain-text summary: the first prose paragraph, skipping headings, quotes, images, code and HTML blocks.
 * Jekyll used the first paragraph verbatim; a quote-only opening paragraph made poor summaries, so those are skipped.
 */
export function postExcerpt(post: Post, maxLength = 220): string {
  const paragraphs = (post.body ?? "").split(/\n\s*\n/);
  const isProseParagraph = (block: string) => {
    const trimmed = block.trim();
    // A thematic break (---, ***, ___) slipped past the list-marker check below and became the whole
    // excerpt for posts that put one after an HTML subtitle, so rules are rejected explicitly.
    const isThematicBreak = /^([-*_])(\s*\1){2,}$/.test(trimmed);
    return trimmed.length > 0 && !isThematicBreak && !/^(#|>|!\[|```|<|\\-|- |\* |\d+\. |\|)/.test(trimmed);
  };
  const firstProse = paragraphs.find(isProseParagraph) ?? "";
  const text = proseFromMarkdown(firstProse);
  if (text.length <= maxLength) return text;
  return text.slice(0, text.lastIndexOf(" ", maxLength)) + "…";
}

export function readingMinutes(post: Post): number {
  const words = proseFromMarkdown(post.body ?? "").split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / site.wordsPerMinute));
}
