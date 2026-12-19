import { COMMUNITY_URL, ORGANISATION_ID, SITE_ORIGIN } from "./site-identity";

/**
 * The one core offer and its path, said the same way on every page (docs/journey/GLOSSARY.md).
 * Pages and the schema read from here so the words and the prices cannot drift apart.
 */
export const CORE_OFFER =
  "We set up the system that answers every enquiry, chases every quote and types each job in once, inside your own software.";

/** The unit a build is priced on, used wherever a page says what a build covers. */
export const BUILD_UNIT = "one workflow, such as enquiry to booked job, across one or two systems";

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
export function ladderServiceSchema(path: string) {
  return {
    "@type": "Service",
    name: "AI automation for Australian trades, clinics and builders",
    description: CORE_OFFER,
    url: SITE_ORIGIN + path,
    provider: { "@id": ORGANISATION_ID },
    areaServed: { "@type": "Country", name: "Australia" },
    serviceType: "AI implementation",
    offers: [offerSchema.call, offerSchema.audit, offerSchema.build, offerSchema.support],
  };
}

/** The community as its own priced service (sold on Whop). */
export function communityServiceSchema() {
  return {
    "@type": "Service",
    name: "bajwaa.dev Community",
    description: "A members' community where owners and managers of Australian trades, clinics and builders learn to use AI in their own business, starting with enquiries and quotes.",
    url: `${SITE_ORIGIN}/community`,
    provider: { "@id": ORGANISATION_ID },
    areaServed: { "@type": "Country", name: "Australia" },
    offers: offerSchema.community,
  };
}
