import { getArea, isAreaKey, type Area } from "./areas";

/**
 * One consistent next step per post (round 2 spec 7d). Each post's frontmatter names its `area`
 * (an area key or "general") and its `nextStep` (a site path, or "none"). This module turns those
 * into the end-panel heading and the one secondary link. Labels live here so a path change is one line.
 */
const NEXT_STEP_LABELS: Record<string, string> = {
  "/tools/scorecard": "Take the free Enquiry Leak Scorecard",
  "/tools/missed-call-calculator": "Work out what missed calls cost",
  "/solutions/lead-follow-up": "See how quote follow-up works",
  "/ai-implementation#bookings": "See how we build bookings and jobs",
  "/integrations/xero": "Xero automation and integrations",
  "/solutions/crm-automation": "See how CRM automation works",
  "/ai-implementation#reporting": "See how we build reporting",
  "/ai-implementation#internal-knowledge": "See how we build internal knowledge",
  "/ai-implementation#customer-service": "See how we build customer service",
  "/ai-operations-audit": "What the A$1,000 audit covers",
  "/how-it-works": "How it works, step by step",
  "/pricing": "See pricing",
  "/tools/roi-calculator": "Try the automation ROI calculator",
  "/integrations/n8n": "n8n automation builds",
  "/ai-implementation-perth": "AI implementation in Perth and WA",
  "/community": "Learn it yourself, free to start",
  "/ai-implementation": "See the eight areas we build in",
};
export const nextStepTargets = Object.keys(NEXT_STEP_LABELS);

export type PostNextStep = { area: Area | null; heading: string; link: { href: string; label: string } | null };

export function postNextStep(post: { area?: string; nextStep?: string }): PostNextStep {
  const area = post.area && isAreaKey(post.area) ? getArea(post.area) : null;
  const heading = area ? `We build this: ${area.name}` : "Want this mapped for your business?";
  const href = post.nextStep && post.nextStep !== "none" ? post.nextStep : "";
  return { area, heading, link: href && NEXT_STEP_LABELS[href] ? { href, label: NEXT_STEP_LABELS[href] } : null };
}

/** A post is covered when it names an area and a known next step (or "none"). Checked by a test. */
export function postNextStepProblem(post: { slug: string; area?: string; nextStep?: string }): string | null {
  if (!post.area || (post.area !== "general" && !isAreaKey(post.area))) return `${post.slug}: area must be an area key or "general"`;
  if (!post.nextStep) return `${post.slug}: missing nextStep`;
  if (post.nextStep !== "none" && !NEXT_STEP_LABELS[post.nextStep]) return `${post.slug}: unknown nextStep ${post.nextStep}`;
  return null;
}
