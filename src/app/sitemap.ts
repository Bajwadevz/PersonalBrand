import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/api";
import { caseStudies, exampleBuilds } from "@/lib/case-studies";
import { hubPages, routedTopicPages, topicHubs } from "@/components/pages/topic/registry";

const origin = "https://bajwaa.dev";
// Date of the last substantive content change for pages not touched since the launch.
const updated = "2026-11-21";
// SEO round 2: city pages and the pages rewritten with them.
const round2 = "2026-12-01";
// SEO round 3, wave 1 deploy. Pages whose template or copy changed in this round use it.
const round3 = "2026-12-03";
// Merged or retired posts that now redirect (see next.config.ts). Kept out even if the old file is still on disk.
const redirectedPosts = new Set([
  "ai-automation-stack-operators-2025", "n8n-vs-make-vs-zapier-ai-automation-2025", "why-operators-fail-ai-automation-mindset",
  "automate-sales-outreach-ai-playbook", "ai-lead-research-system-make-openai", "ai-automation-for-sales-professionals-a-practical-guide",
]);

// [path, priority, lastModified when it differs from `updated`]
// Noindexed pages (/ai-implementation-os, /services/websites, the legacy sales tools, the readiness quiz)
// and redirected ones (/workflows) are left out on purpose.
const pages: [string, number, string?][] = [
  ["/", 1, "2026-12-20"], ["/ai-implementation", 0.9, round3], ["/ai-operations-audit", 0.9, round3], ["/how-it-works", 0.8, round3],
  ["/work", 0.8, round3], ["/ai-implementation-perth", 0.8, round3], ["/ai-implementation-sydney", 0.8, round3],
  ["/ai-implementation-melbourne", 0.8, round3], ["/ai-implementation-brisbane", 0.8, round3],
  ["/ai-implementation-adelaide", 0.8, round3], ["/solutions/crm-automation", 0.8, round3],
  ["/solutions/business-process-automation", 0.8, round3], ["/about", 0.6, round3], ["/contact", 0.7, round3],
  ["/work/small-business-sales-os", 0.5, round3], ["/blog", 0.7, round3], ["/tools", 0.4, round3],
  ["/tools/missed-call-calculator", 0.6, round3], ["/tools/roi-calculator", 0.3],
  ["/community", 0.5, "2026-12-20"],
  ["/privacy", 0.2], ["/terms", 0.2],
];

const months = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
/** "30 November 2026" to "2026-11-30". Falls back to `fallback` if the text is not a date in that form. */
function checkedDate(checked: string, fallback: string) {
  const match = /^(\d{1,2}) ([a-z]+) (\d{4})$/i.exec(checked.trim());
  const month = match ? months.indexOf(match[2].toLowerCase()) : -1;
  if (!match || month < 0) return fallback;
  return `${match[3]}-${String(month + 1).padStart(2, "0")}-${match[1].padStart(2, "0")}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV === "preview") return [];
  return [
    ...pages.map(([path, priority, lastModified = updated]) => ({ url: origin + path, lastModified, priority })),
    // Every case study page gained publication dates in its schema in round 3.
    ...caseStudies.map(c => ({ url: `${origin}/work/${c.slug}`, lastModified: round3, priority: 0.7 })),
    ...exampleBuilds.map(e => ({ url: `${origin}/work/${e.slug}`, lastModified: "2026-11-21", priority: 0.6 })),
    // A hub is listed only once it has pages. Fixed pages are listed only once their content exists.
    ...(["industry", "integration"] as const).filter(kind => hubPages(kind).length > 0)
      .map(kind => ({ url: origin + topicHubs[kind].path, lastModified: round3, priority: 0.7 })),
    ...routedTopicPages().map(page => ({ url: origin + page.path, lastModified: checkedDate(page.checked, round2), priority: 0.8 })),
    ...getAllPosts().filter(post => !redirectedPosts.has(post.slug) && !post.noindex)
      .map(post => ({ url: `${origin}/blog/${post.slug}`, lastModified: post.updated || post.date || undefined, priority: 0.6 })),
  ];
}
