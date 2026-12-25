/**
 * One identity for bajwaa.dev and its founder. The schema in layout.tsx, the site footer
 * (visible on every page, including home), the /about page and the off-site profiles all use
 * these exact sentences. The home hero no longer carries it (docs/journey/PLAN.md, section 3).
 * Rules: docs/seo/round-3-plan.md, decision 7. Never name an employer other than bajwaa.dev.
 */

export const SITE_ORIGIN = "https://bajwaa.dev";
export const ORGANISATION_ID = `${SITE_ORIGIN}/#organisation`;
export const FOUNDER_ID = `${SITE_ORIGIN}/about#founder`;

/** Zero-based rethink, 25 December 2026: founder-led, leads with Team AI Setup. Awaiting approval. */
export const ORGANISATION_SENTENCE =
  "bajwaa.dev is the AI implementation practice of Shahzaib Bajwa, who does the work himself for Australian businesses with 5 to 50 staff. Its core service is Team AI Setup: Claude set up for a small team, connected to the software it already uses, with three workflows built and the staff trained, for a fixed price. It also builds single workflows in enquiries and quoting, bookings and jobs, invoicing and admin, customer records, reporting, internal knowledge and customer service, in software such as ServiceM8, simPRO, Cliniko, Xero, MYOB and HubSpot, and delivers the work remotely across Australia. Trades, builders and clinics are the businesses it knows best. Claude is made by Anthropic; bajwaa.dev is independent and is not affiliated with or endorsed by Anthropic.";

/** Other names people and engines use for the business and the founder (schema alternateName). */
export const ORGANISATION_ALTERNATE_NAMES = ["bajwaadev"];
export const PERSON_ALTERNATE_NAMES = ["Shahzeb Bajwa"];

/** The public business email, shown on /contact and in the schema. */
export const PUBLIC_EMAIL = "shahzo@bajwaa.dev";

export const PERSON_SENTENCE =
  "Shahzaib Bajwa is the founder of bajwaa.dev, an AI implementation practice for Australian businesses with 5 to 50 staff, and does the client work himself.";

/**
 * The founder photo slot (round 2 spec 5.0). Empty until Shahzaib supplies a portrait: while `src` is
 * empty, FounderPhoto renders nothing (no box, no reserved space) and the Person schema has no image.
 * When set, use an AVIF or WebP under 80 KB in /public with its real width and height.
 */
export const FOUNDER_PHOTO: { src: string; alt: string; width: number; height: number } = { src: "", alt: "Shahzaib Bajwa", width: 0, height: 0 };

/**
 * Public phone number, for example "0412 345 678". Leave empty until the owner supplies one in writing:
 * while it is empty no tel: link, footer line or schema telephone is rendered anywhere.
 */
export const PHONE = "";

/** tel: href for PHONE, or null while no number is set. */
export function phoneHref(phone = PHONE): string | null {
  const digits = phone.replace(/[^\d+]/g, "");
  if (!digits) return null;
  return `tel:${digits.startsWith("0") ? `+61${digits.slice(1)}` : digits}`;
}

/**
 * The owner's public profiles, defined once. The floating social bar and the schema sameAs lists
 * below read from here. Instagram, YouTube and X are bajwaa.dev brand accounts; LinkedIn is
 * Shahzaib's personal profile. No TikTok and no LinkedIn company page.
 */
export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/bajwaadev/",
  youtube: "https://www.youtube.com/@bajwaadev",
  x: "https://x.com/bajwaadev",
  linkedin: "https://www.linkedin.com/in/shahzebbajwa/",
  linkInBio: "https://beacons.ai/bajwaadev",
  github: "https://github.com/Bajwadevz",
} as const;

/** The paid members' community: the "bajwaa.dev Community" product on the owner's Whop store (A$29 a month). */
export const COMMUNITY_URL = "https://whop.com/bajwaadev/bajwaadev-community/";

/** Profiles that describe the business itself. Add Crunchbase and Clutch here once the owner creates them. No LinkedIn company page. */
export const ORGANISATION_SAME_AS: string[] = [
  SOCIAL_LINKS.instagram,
  SOCIAL_LINKS.youtube,
  SOCIAL_LINKS.x,
  SOCIAL_LINKS.github,
];

/**
 * Profiles that describe the founder: his @bajwaadev accounts and GitHub. LinkedIn is left out on purpose:
 * it is Shahzaib's personal, career-safe profile and no bajwaa.dev surface links to it (brand strategy, decision D2).
 */
export const PERSON_SAME_AS: string[] = [
  SOCIAL_LINKS.instagram,
  SOCIAL_LINKS.youtube,
  SOCIAL_LINKS.x,
  SOCIAL_LINKS.github,
];

export const ORGANISATION_KNOWS_ABOUT = [
  "AI implementation", "AI receptionists", "Business process automation", "CRM automation", "Workflow automation",
  "Reporting automation", "Internal knowledge assistants", "Customer service automation",
  "ServiceM8", "simPRO", "AroFlo", "Tradify", "Cliniko", "HubSpot", "Xero", "MYOB", "Salesforce", "n8n", "Make",
];

export const PERSON_KNOWS_ABOUT = [
  "AI automation", "AI receptionists", "CRM automation", "Business process automation",
  "ServiceM8", "simPRO", "Xero", "MYOB", "HubSpot", "Cliniko", "n8n", "Make",
];
