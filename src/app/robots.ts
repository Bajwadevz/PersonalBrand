import type { MetadataRoute } from "next";

// AI search and assistant crawlers are welcome on public pages. Each is named so a
// crawler that only reads its own group still gets the same rules as everyone else.
const namedCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV === "preview") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      ...namedCrawlers.map(userAgent => ({ userAgent, allow: "/", disallow: "/api/" })),
    ],
    sitemap: "https://bajwaa.dev/sitemap.xml",
  };
}
