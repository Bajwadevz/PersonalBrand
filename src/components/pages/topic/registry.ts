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
export const MISSED_CALL_TEXT_BACK_PATH = "/solutions/missed-call-text-back";
export const LEAD_FOLLOW_UP_PATH = "/solutions/lead-follow-up";
export const PRICING_PATH = "/pricing";
/** Solution pages rendered by the topic template, each with its own route under src/app/solutions. */
export const TOPIC_SOLUTION_PATHS = [AI_RECEPTIONIST_PATH, MISSED_CALL_TEXT_BACK_PATH, LEAD_FOLLOW_UP_PATH];
export const getSolutionPage = (path: string) => solutionsPages.find(page => page.path === path);
export const getAiReceptionistPage = () => getSolutionPage(AI_RECEPTIONIST_PATH);
export const getMissedCallTextBackPage = () => getSolutionPage(MISSED_CALL_TEXT_BACK_PATH);
export const getLeadFollowUpPage = () => getSolutionPage(LEAD_FOLLOW_UP_PATH);
export const getPricingPage = () => pricingPages.find(page => page.path === PRICING_PATH);

/** Every topic page that has a route, for the sitemap. A fixed page is left out until its content exists. */
export function routedTopicPages(): TopicPage[] {
  const fixed = [...TOPIC_SOLUTION_PATHS.map(getSolutionPage), getPricingPage()].filter((page): page is TopicPage => Boolean(page));
  return [...hubPages("industry"), ...hubPages("integration"), ...fixed];
}

export function routedTopicPaths(): string[] {
  return routedTopicPages().map(page => page.path);
}
