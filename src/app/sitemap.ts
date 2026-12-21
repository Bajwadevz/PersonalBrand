import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/api";
import { caseStudies, exampleBuilds } from "@/lib/case-studies";
import { routedTopicPages } from "@/components/pages/topic/registry";
import pageDates from "@/content/page-dates.json";

const origin = "https://bajwaa.dev";
// Merged or retired posts that now redirect (see next.config.ts). Kept out even if the old file is still on disk.
const redirectedPosts = new Set([
  "ai-automation-stack-operators-2025", "n8n-vs-make-vs-zapier-ai-automation-2025", "why-operators-fail-ai-automation-mindset",
  "automate-sales-outreach-ai-playbook", "ai-lead-research-system-make-openai", "ai-automation-for-sales-professionals-a-practical-guide",
]);

// lastmod comes from real content dates, never hand-typed constants:
// - fixed pages: src/content/page-dates.json, written by `npm run page-dates` from the git dates of each page's own files;
// - topic pages: the date their facts were last checked; case studies: their `modified` date; posts: frontmatter `updated`, else `date`.
// Noindexed pages (/services/websites, the legacy sales tools, the readiness quiz, /work/small-business-sales-os) and redirected ones
// (/workflows, /demo, /ai-implementation-os, /services/*) are left out on purpose.
const fixedPages = pageDates as Record<string, { priority: number; files: string[]; date: string }>;

const months = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
/** "30 November 2026" to "2026-11-30". Returns undefined if the text is not a date in that form. */
function checkedDate(checked: string) {
  const match = /^(\d{1,2}) ([a-z]+) (\d{4})$/i.exec(checked.trim());
  const month = match ? months.indexOf(match[2].toLowerCase()) : -1;
  if (!match || month < 0) return undefined;
  return `${match[3]}-${String(month + 1).padStart(2, "0")}-${match[1].padStart(2, "0")}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.VERCEL_ENV === "preview") return [];
  return [
    ...Object.entries(fixedPages).map(([path, { priority, date }]) => ({ url: origin + path, lastModified: date, priority })),
    ...caseStudies.map(c => ({ url: `${origin}/work/${c.slug}`, lastModified: c.modified, priority: 0.7 })),
    ...exampleBuilds.map(e => ({ url: `${origin}/work/${e.slug}`, priority: 0.6 })),
    // The pricing page is a topic page but is listed with the fixed pages above.
    ...routedTopicPages().filter(page => page.path !== "/pricing" && !(page.path in fixedPages))
      .map(page => ({ url: origin + page.path, lastModified: checkedDate(page.checked), priority: 0.8 })),
    ...getAllPosts().filter(post => !redirectedPosts.has(post.slug) && !post.noindex)
      .map(post => ({ url: `${origin}/blog/${post.slug}`, lastModified: post.updated || post.date || undefined, priority: 0.6 })),
  ];
}
