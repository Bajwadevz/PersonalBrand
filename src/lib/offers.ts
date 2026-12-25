import { COMMUNITY_URL, ORGANISATION_ID, SITE_ORIGIN } from "./site-identity";

/**
 * The one core offer and its path, said the same way on every page (docs/journey/GLOSSARY.md).
 * Pages and the schema read from here so the words and the prices cannot drift apart.
 *
 * Copy awaiting Shahzaib's approval (round 2 spec, section 9a) is kept in single constants marked
 * APPROVAL, so swapping in an alternate is a one-line change.
 */
/**
 * Zero-based rethink, 25 December 2026 (offer-reset/DECISION-2.md): one offer, said in the first person.
 * PREVIEW wording, awaiting Shahzaib's approval before it is published.
 */
export const OFFER_NAME = "Team AI Setup";
export const CORE_OFFER =
  "I set up Claude for your team, connect it to the software you already use, build your first three workflows on real work and train your staff. One fixed price, in accounts your business owns.";

/** What the promise covers and what it never covers. Printed wherever the promise is made. */
export const OFFER_LIMITS =
  "AI makes mistakes, so your staff check what it writes. I do not promise hours saved or revenue. Your Claude subscription is billed to you by Anthropic.";

/** What the fixed price buys, in the same words on every page. */
export const SETUP_INCLUDES = [
  "Claude set up for up to 10 staff, in accounts your business owns.",
  "Connected to up to two tools you already use, confirmed on the call.",
  "Three workflows built on your real work and tested against checks we agree first.",
  "One recorded 90-minute staff session and a one-page guide for each workflow.",
  "A one-page AI use policy for your staff. A starting point, not legal advice.",
] as const;

/** The unit any other build is priced on (work outside the core offer). */
export const BUILD_UNIT = "one workflow in one business area, such as enquiry to booked job or supplier bill to Xero, across one or two systems";
/** Short form, allowed anywhere. */
export const BUILD_UNIT_SHORT = "one workflow";

/** The home H1 as line-rise lines. The last line's first part is underlined. */
export const HOME_H1 = { lines: ["Get your team using AI"], em: "on real work", tail: "." } as const;

/** Is the audit required? No: the setup includes its own scoping. */
export const AUDIT_FIRST =
  "No. Team AI Setup includes its own scoping. The AI Operations Audit, A$1,000 fixed price, is for custom builds when you are not sure where to start.";

/** The members' room promise (the Whop headline). */
export const COMMUNITY_PROMISE = "Learn to use AI in your own business, starting with your enquiries";
/** The H1 on /community, which now leads with free material. */
export const LEARN_PROMISE = "Learn to use AI at work. Free to start.";

/** The niche, named softly in one place. Rendered by the KnowBest strip. */
export const KNOW_BEST =
  "Who I know best: trades, builders and clinics. Most of my examples come from them. The setup fits any team that works at a desk.";

/** Claude is named as the usual tool, never as a partner. Print this line wherever Claude is named in an offer. */
export const CLAUDE_NOTE = "Claude is made by Anthropic. bajwaa.dev is independent and is not affiliated with or endorsed by Anthropic.";

/** Schema.org Offer nodes for the prices shown on a page. Every value matches the glossary. */
export const offerSchema = {
  call: { "@type": "Offer", name: "Free 20-minute call", price: "0", priceCurrency: "AUD", url: `${SITE_ORIGIN}/contact` },
  audit: { "@type": "Offer", name: "AI Operations Audit", price: "1000", priceCurrency: "AUD", url: `${SITE_ORIGIN}/ai-operations-audit` },
  setup: { "@type": "Offer", name: "Team AI Setup", description: "Fixed price setup, including the first 30 days of weekly check-ins", price: "3500", priceCurrency: "AUD", url: `${SITE_ORIGIN}/pricing` },
  run: {
    "@type": "Offer",
    name: "Team AI Setup, monthly improvement",
    priceSpecification: { "@type": "UnitPriceSpecification", price: "490", priceCurrency: "AUD", unitCode: "MON", unitText: "a month" },
    url: `${SITE_ORIGIN}/pricing#running`,
  },
  build: {
    "@type": "Offer",
    name: "Build",
    description: `From A$3,500 for ${BUILD_UNIT}`,
    priceSpecification: { "@type": "PriceSpecification", minPrice: "3500", priceCurrency: "AUD" },
    url: `${SITE_ORIGIN}/pricing`,
  },
  support: {
    "@type": "Offer",
    name: "Support, optional",
    priceSpecification: { "@type": "UnitPriceSpecification", minPrice: "490", priceCurrency: "AUD", unitCode: "MON", unitText: "a month" },
    url: `${SITE_ORIGIN}/how-it-works#support`,
  },
  community: {
    "@type": "Offer",
    name: "bajwaa.dev Community",
    priceSpecification: { "@type": "UnitPriceSpecification", price: "29", priceCurrency: "AUD", unitCode: "MON", unitText: "a month" },
    url: COMMUNITY_URL,
  },
} as const;

/** The core service with its priced steps, for pages that show the whole path. */
export function ladderServiceSchema(path: string, extra: Record<string, unknown> = {}) {
  return {
    "@type": "Service",
    name: "AI setup and staff training for Australian small businesses",
    description: CORE_OFFER,
    url: SITE_ORIGIN + path,
    provider: { "@id": ORGANISATION_ID },
    areaServed: { "@type": "Country", name: "Australia" },
    serviceType: "AI implementation",
    offers: [offerSchema.call, offerSchema.setup, offerSchema.run],
    ...extra,
  };
}

/** The community as its own priced service (sold on Whop). */
export function communityServiceSchema() {
  return {
    "@type": "Service",
    name: "bajwaa.dev Community",
    description: "A members' room where owners, managers and staff of Australian businesses learn to use AI in real work, starting with enquiries.",
    url: `${SITE_ORIGIN}/community`,
    provider: { "@id": ORGANISATION_ID },
    areaServed: { "@type": "Country", name: "Australia" },
    offers: offerSchema.community,
  };
}
