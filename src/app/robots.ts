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
  // /agent-md/ is the internal target of the /blog/<slug>.md rewrite. The public .md URLs stay crawlable.
  const disallow = ["/api/", "/agent-md/"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      ...namedCrawlers.map(userAgent => ({ userAgent, allow: "/", disallow })),
    ],
    sitemap: "https://bajwaa.dev/sitemap.xml",
  };
}
