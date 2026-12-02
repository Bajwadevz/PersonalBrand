import { topicPagesOfKind } from "@/content/pages";
import { pricingPages } from "@/content/pages/pricing";
import { solutionsPages } from "@/content/pages/solutions";
import type { TopicPage } from "@/lib/topic-pages";

export type HubKind = "industry" | "integration";

/** The two kinds that have an index page. Solution and pricing pages sit directly under Home. */
export const topicHubs: Record<HubKind, { path: string; name: string }> = {
  industry: { path: "/industries", name: "Industries" },
  integration: { path: "/integrations", name: "Integrations" },
};

export const hubFor = (kind: TopicPage["kind"]) => (kind === "industry" || kind === "integration" ? topicHubs[kind] : undefined);

/**
 * Pages served by /industries/[slug] or /integrations/[slug].
 * The route comes from `slug` and the canonical URL from `path`, so the build stops if they disagree.
 */
export function hubPages(kind: HubKind): TopicPage[] {
  const pages = topicPagesOfKind(kind);
  const seen = new Set<string>();
  for (const page of pages) {
    const expected = `${topicHubs[kind].path}/${page.slug}`;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(page.slug) || page.path !== expected) {
      throw new Error(`Topic page "${page.name}": path "${page.path}" should be "${expected}" (slug "${page.slug}").`);
    }
    if (seen.has(page.slug)) throw new Error(`Topic page slug "${page.slug}" is used twice in ${topicHubs[kind].path}.`);
    seen.add(page.slug);
  }
  return pages;
}

export const AI_RECEPTIONIST_PATH = "/solutions/ai-receptionist";
export const PRICING_PATH = "/pricing";
export const getAiReceptionistPage = () => solutionsPages.find(page => page.path === AI_RECEPTIONIST_PATH);
export const getPricingPage = () => pricingPages.find(page => page.path === PRICING_PATH);

/** Every topic page that has a route, for the sitemap. */
export function routedTopicPages(): TopicPage[] {
  const fixed = [getAiReceptionistPage(), getPricingPage()].filter((page): page is TopicPage => Boolean(page));
  return [...hubPages("industry"), ...hubPages("integration"), ...fixed];
}

export function routedTopicPaths(): string[] {
  return routedTopicPages().map(page => page.path);
}
