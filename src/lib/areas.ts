import { ORGANISATION_ID, SITE_ORIGIN } from "./site-identity";

/**
 * The eight business areas bajwaa.dev implements AI in (round 2 spec, section 2a). The hub grid,
 * the home page, the footer, the blog end panel and the schema all read this list, so the words
 * cannot drift. Order rule: enquiries first everywhere (most proof), then the rest as listed.
 * Examples are labelled "Example" wherever they show; none is a client result unless `proof` is "case".
 */
export type AreaKey =
  | "enquiries" | "quoting" | "bookings" | "invoicing"
  | "customer-records" | "reporting" | "internal-knowledge" | "customer-service";

export type AreaProof = "case" | "example" | "guide";

export type Area = {
  key: AreaKey;
  /** Card title and the area's name everywhere. */
  name: string;
  /** Short name for the footer and other tight spaces. */
  short: string;
  /** One-line outcome in the owner's words. */
  outcome: string;
  /** One example, always labelled "Example" in the UI. */
  example: string;
  /** First link is the primary "How we build it" link; up to two more text links. */
  links: [href: string, label: string][];
  proof: AreaProof;
};

export const PROOF_LABEL: Record<AreaProof, string> = {
  case: "Client case study",
  example: "Example workflow",
  guide: "Guide",
};

export const AREAS: readonly Area[] = [
  {
    key: "enquiries",
    name: "Enquiries and the front desk",
    short: "Enquiries",
    outcome: "Every call, form and message gets a fast reply and lands in one list.",
    example: "A call missed during a job gets a text within minutes and is logged for the office.",
    links: [["/solutions/ai-receptionist", "AI receptionist"], ["/solutions/missed-call-text-back", "Missed call text back"], ["/work/hvac-enquiry-response-system", "Case study: air conditioning enquiries"]],
    proof: "case",
  },
  {
    key: "quoting",
    name: "Quoting and sales follow-up",
    short: "Quoting",
    outcome: "Quotes go out on time and get followed up until the customer answers.",
    example: "Follow-ups go out on a schedule and stop when the customer replies.",
    links: [["/solutions/lead-follow-up", "Lead and quote follow-up"], ["/blog/quote-follow-up-automation-tradies", "Quote follow-up guide"], ["/work/construction-crm", "Case study: construction CRM"]],
    proof: "case",
  },
  {
    key: "bookings",
    name: "Bookings and jobs",
    short: "Bookings and jobs",
    outcome: "Accepted work becomes a booked job without anyone retyping it.",
    example: "An approved quote creates the job in ServiceM8, simPRO or Cliniko.",
    links: [["/integrations/servicem8", "ServiceM8"], ["/integrations/simpro", "simPRO"], ["/integrations/cliniko", "Cliniko"]],
    proof: "example",
  },
  {
    key: "invoicing",
    name: "Invoicing and admin",
    short: "Invoicing and admin",
    outcome: "Invoices and supplier bills go into Xero or MYOB once, checked by a person.",
    example: "Supplier invoices are read and drafted in Xero for approval.",
    links: [["/solutions/business-process-automation", "Business process automation"], ["/integrations/xero", "Xero"], ["/integrations/myob", "MYOB"]],
    proof: "example",
  },
  {
    key: "customer-records",
    name: "Customer records and CRM",
    short: "Customer records",
    outcome: "One clean record per customer that the whole team can trust.",
    example: "Calls, forms and quotes update the same CRM record, with owner and next step.",
    links: [["/solutions/crm-automation", "CRM automation"], ["/blog/reduce-manual-crm-updates", "Cut manual CRM updates"], ["/work/salesforce-crm-hygiene-agent", "Case study: CRM hygiene"]],
    proof: "case",
  },
  {
    key: "reporting",
    name: "Reporting",
    short: "Reporting",
    outcome: "The weekly numbers are assembled before you sit down on Monday.",
    example: "Figures from the job, CRM and accounts software are pulled into one weekly report.",
    links: [["/blog/automated-weekly-report-system-make-notion", "Weekly report guide"], ["/work#examples", "Example: weekly report assembly"]],
    proof: "example",
  },
  {
    key: "internal-knowledge",
    name: "Internal knowledge",
    short: "Internal knowledge",
    outcome: "Staff find answers in your own procedures instead of interrupting you.",
    example: "A staff question is answered from the business's own how-to documents, with the source shown.",
    links: [["/blog/ai-productivity-systems-for-small-teams", "AI for small teams"], ["/blog/building-internal-ai-tools", "Building internal AI tools"]],
    proof: "guide",
  },
  {
    key: "customer-service",
    name: "Customer service",
    short: "Customer service",
    outcome: "Routine questions get answered and the rest reach the right person with the history attached.",
    example: "Calls and follow-ups are tracked so nobody is left waiting; review requests go out after the right event.",
    links: [["/work/clinic-call-tracking-crm", "Case study: clinic call tracking"], ["/blog/automate-google-review-requests", "Review request guide"], ["/work#examples", "Example: shared inbox triage"]],
    proof: "case",
  },
];

export const AREA_KEYS = AREAS.map(area => area.key);
export const isAreaKey = (value: unknown): value is AreaKey => typeof value === "string" && (AREA_KEYS as string[]).includes(value);
export const getArea = (key: AreaKey) => AREAS.find(area => area.key === key)!;

/** The hub anchor for an area, for example /ai-implementation#enquiries. */
export const areaHref = (key: AreaKey) => `/ai-implementation#${key}`;

/** The area names in one sentence: "enquiries and the front desk, quoting and sales follow-up, ... and customer service". */
export function areaListSentence() {
  const names = AREAS.map(area => area.name.charAt(0).toLowerCase() + area.name.slice(1));
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

/** OfferCatalog for the /ai-implementation Service node: one Offer per area, each from A$3,500. */
export function areaOfferCatalog() {
  return {
    "@type": "OfferCatalog",
    name: "What we implement",
    itemListElement: AREAS.map(area => ({
      "@type": "Offer",
      priceSpecification: { "@type": "PriceSpecification", minPrice: "3500", priceCurrency: "AUD" },
      itemOffered: {
        "@type": "Service",
        name: area.name,
        description: area.outcome,
        url: `${SITE_ORIGIN}${areaHref(area.key)}`,
        provider: { "@id": ORGANISATION_ID },
        areaServed: { "@type": "Country", name: "Australia" },
        serviceType: "AI implementation",
      },
    })),
  };
}
