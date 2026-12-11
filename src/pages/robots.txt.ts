// robots.txt: lets every crawler read the whole site and points them at the sitemap.
// AI crawlers are named explicitly (search and training alike), per owner direction to be found in AI answers;
// to opt a crawler out, change its "Allow: /" to "Disallow: /".
import type { APIRoute } from "astro";
import { site } from "../site";

// ChatGPT (OAI-SearchBot, ChatGPT-User, GPTBot), Gemini and AI Overviews training (Google-Extended),
// Claude, Perplexity, Apple Intelligence, and Common Crawl, which many models are trained on.
const aiCrawlers = [
  "OAI-SearchBot", "ChatGPT-User", "GPTBot", "Google-Extended", "ClaudeBot", "Claude-SearchBot",
  "PerplexityBot", "Applebot-Extended", "CCBot"];

export const GET: APIRoute = () => {
  const groups = ["*", ...aiCrawlers].map((agent) => `User-agent: ${agent}\nAllow: /`).join("\n\n");
  const body = `${groups}\n\nSitemap: ${new URL("/sitemap.xml", site.url).href}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
};
