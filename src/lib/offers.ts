import { COMMUNITY_URL, ORGANISATION_ID, SITE_ORIGIN } from "./site-identity";

/**
 * The one core offer and its path, said the same way on every page (docs/journey/GLOSSARY.md).
 * Pages and the schema read from here so the words and the prices cannot drift apart.
 *
 * Copy awaiting Shahzaib's approval (round 2 spec, section 9a) is kept in single constants marked
 * APPROVAL, so swapping in an alternate is a one-line change.
 */
/** APPROVED 22 Dec 2026 (9a.1): round 2 spec 1a, recommended wording. */
export const CORE_OFFER =
  "We put AI to work in your business one workflow at a time, from enquiries and quotes to bookings, invoices, reports and staff questions, built inside the software you already use and handed over in your name.";

/** The unit a build is priced on, used wherever a page says what a build covers (round 2 spec 2b). */
export const BUILD_UNIT = "one workflow in one business area, such as enquiry to booked job or supplier bill to Xero, across one or two systems";
/** Short form, allowed anywhere. */
export const BUILD_UNIT_SHORT = "one workflow";

/** APPROVED 22 Dec 2026 (9a.1): the home H1, as its three line-rise lines. The last line's first part is underlined. */
export const HOME_H1 = { lines: ["Put AI to work", "in your business,"], em: "one workflow", tail: " at a time." } as const;

/** APPROVED 22 Dec 2026 (9a.3): replaces "Most clients start with the audit" (a recommendation, not a claim about clients). */
export const AUDIT_FIRST =
  "We usually recommend starting with the audit. If you can already show us the workflow and name the systems, we quote the build directly.";

/** APPROVED 22 Dec 2026 (9a.10): the community promise (H1 on /community and the Whop headline). */
export const COMMUNITY_PROMISE = "Learn to use AI in your own business, starting with your enquiries";

/** The niche, named softly in one place (round 2 spec 2c). Rendered by the KnowBest strip. */
export const KNOW_BEST =
  "Who we know best: trades, clinics and builders. Most of our examples come from them. The same method applies to any business with recurring admin.";

/** Schema.org Offer nodes for the prices shown on a page. Every value matches the glossary. */
export const offerSchema = {
  call: { "@type": "Offer", name: "Free 20-minute call", price: "0", priceCurrency: "AUD", url: `${SITE_ORIGIN}/contact` },
  audit: { "@type": "Offer", name: "AI Operations Audit", price: "1000", priceCurrency: "AUD", url: `${SITE_ORIGIN}/ai-operations-audit` },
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

/** The done-for-you service with its four priced steps, for pages that show the whole path. */
export function ladderServiceSchema(path: string, extra: Record<string, unknown> = {}) {
  return {
    "@type": "Service",
    name: "AI implementation for Australian businesses",
    description: CORE_OFFER,
    url: SITE_ORIGIN + path,
    provider: { "@id": ORGANISATION_ID },
    areaServed: { "@type": "Country", name: "Australia" },
    serviceType: "AI implementation",
    offers: [offerSchema.call, offerSchema.audit, offerSchema.build, offerSchema.support],
    ...extra,
  };
}

/** The community as its own priced service (sold on Whop). */
export function communityServiceSchema() {
  return {
    "@type": "Service",
    name: "bajwaa.dev Community",
    description: "A members' community where owners and managers of Australian businesses learn to use AI in their own business, starting with enquiries.",
    url: `${SITE_ORIGIN}/community`,
    provider: { "@id": ORGANISATION_ID },
    areaServed: { "@type": "Country", name: "Australia" },
    offers: offerSchema.community,
  };
}
