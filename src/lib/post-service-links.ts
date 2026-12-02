/**
 * The commercial page each post points to in its "Related reading" list.
 * A slug override wins; otherwise the post's first tag with a mapping decides; otherwise the audit page.
 * Plan: docs/seo/round-3-plan.md, Engineer item 6.
 */

export type ServiceLink = { href: string; label: string };

const pages = {
  receptionist: { href: "/solutions/ai-receptionist", label: "AI receptionist for Australian businesses" },
  xero: { href: "/integrations/xero", label: "Xero automation and integrations" },
  servicem8: { href: "/integrations/servicem8", label: "ServiceM8 AI and automation" },
  n8n: { href: "/integrations/n8n", label: "n8n automation builds" },
  perth: { href: "/ai-implementation-perth", label: "AI consultant in Perth and WA" },
  integrations: { href: "/integrations", label: "Software we connect" },
  industries: { href: "/industries", label: "Industries we work with" },
  builders: { href: "/industries/builders", label: "AI and automation for builders" },
  crm: { href: "/solutions/crm-automation", label: "CRM automation" },
  pricing: { href: "/pricing", label: "Our pricing: audit, builds and support" },
  audit: { href: "/ai-operations-audit", label: "The A$1,000 AI Operations Audit" },
} satisfies Record<string, ServiceLink>;

const bySlug: Record<string, ServiceLink> = {
  "ai-receptionist-cost-australia": pages.receptionist,
  "virtual-receptionist-vs-ai-receptionist-australia": pages.receptionist,
  "missed-call-text-back-systems-home-services": pages.receptionist,
  "speed-to-lead-2026-service-businesses": pages.receptionist,
  "ai-lead-response-service-businesses-10-day-build": pages.receptionist,
  "christmas-january-call-cover-australia": pages.receptionist,
  "hubspot-xero-integration-guide": pages.xero,
  "xero-jax-explained": pages.xero,
  "servicem8-vs-tradify-vs-simpro-vs-aroflo": pages.servicem8,
  "n8n-vs-make-vs-zapier-australia": pages.n8n,
  "ai-booking-workflow-n8n-twilio-google-calendar": pages.n8n,
  "ai-for-wa-small-businesses": pages.perth,
  "ai-stack-selection-guide": pages.integrations,
  "quote-follow-up-automation-tradies": pages.builders,
  "clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach": pages.crm,
};

const byTag: Record<string, ServiceLink> = {
  Trades: pages.industries,
  Integrations: pages.integrations,
  CRM: pages.crm,
  Costs: pages.pricing,
  Compliance: pages.receptionist,
  "Getting started": pages.audit,
};

export function postServiceLink(slug: string, tags: string[] = []): ServiceLink {
  if (bySlug[slug]) return bySlug[slug];
  for (const tag of tags) if (byTag[tag]) return byTag[tag];
  return pages.audit;
}

/** Cost posts point their cost slot at /pricing instead of at the cost guide. */
export function isCostPost(slug: string, tags: string[] = []) {
  return tags[0] === "Costs" || /(^|-)cost(-|$)/.test(slug);
}

export const pricingLink = pages.pricing;
