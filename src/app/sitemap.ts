import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/api";
import { caseStudies, exampleBuilds } from "@/lib/case-studies";
import { hubPages, routedTopicPaths, topicHubs } from "@/components/pages/topic/registry";

const origin = "https://bajwaa.dev";
// Date of the last substantive content change for the commercial pages.
const updated = "2026-11-21";
// Industry, integration, solution and pricing pages, their hubs and the missed-call calculator.
const topicUpdated = "2026-11-30";
// Merged posts that now redirect (see next.config.ts). Kept out even if the old file is still on disk.
const redirectedPosts = new Set([
  "ai-automation-stack-operators-2025", "n8n-vs-make-vs-zapier-ai-automation-2025", "why-operators-fail-ai-automation-mindset",
]);

// SEO round 2: home, /ai-implementation, business process automation and the city pages.
const round2 = "2026-12-01";

// [path, priority, lastModified when it differs from `updated`]
const pages: [string, number, string?][] = [
  ["/", 1, round2], ["/ai-implementation", 0.9, round2], ["/ai-operations-audit", 0.9], ["/how-it-works", 0.8],
  ["/work", 0.8], ["/ai-implementation-perth", 0.8, round2], ["/ai-implementation-sydney", 0.8, round2],
  ["/ai-implementation-melbourne", 0.8, round2], ["/ai-implementation-brisbane", 0.8, round2],
  ["/ai-implementation-adelaide", 0.8, round2], ["/solutions/crm-automation", 0.8],
  ["/solutions/business-process-automation", 0.8, round2], ["/about", 0.6], ["/contact", 0.7],
  ["/work/small-business-sales-os", 0.5], ["/blog", 0.7], ["/tools", 0.4], ["/workflows", 0.3],
  ["/privacy", 0.2], ["/terms", 0.2],
];
// Legacy free tools keep their URLs and stay indexable, but sit outside the agency journey.
const tools = [
  "discovery-question-bank", "email-openers", "lead-enrichment-script", "prompt-library",
  "readiness-quiz", "roi-calculator", "routing-logic-builder", "stack-builder", "workflow-finder",
];

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV === "preview") return [];
  return [
    ...pages.map(([path, priority, lastModified = updated]) => ({ url: origin + path, lastModified, priority })),
    ...caseStudies.map(c => ({ url: `${origin}/work/${c.slug}`, lastModified: updated, priority: 0.7 })),
    ...exampleBuilds.map(e => ({ url: `${origin}/work/${e.slug}`, lastModified: "2026-11-21", priority: 0.6 })),
    ...tools.map(slug => ({ url: `${origin}/tools/${slug}`, priority: 0.3 })),
    // A hub is listed only once it has pages. Fixed pages are listed only once their content exists.
    ...(["industry", "integration"] as const).filter(kind => hubPages(kind).length > 0)
      .map(kind => ({ url: origin + topicHubs[kind].path, lastModified: topicUpdated, priority: 0.7 })),
    ...routedTopicPaths().map(path => ({ url: origin + path, lastModified: topicUpdated, priority: 0.8 })),
    { url: `${origin}/tools/missed-call-calculator`, lastModified: topicUpdated, priority: 0.6 },
    ...getAllPosts().filter(post => !redirectedPosts.has(post.slug) && !post.noindex)
      .map(post => ({ url: `${origin}/blog/${post.slug}`, lastModified: post.updated || post.date || undefined, priority: 0.6 })),
  ];
}
