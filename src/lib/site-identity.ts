/**
 * One identity for bajwaa.dev and its founder. The schema in layout.tsx, the site footer
 * (visible on every page, including home), the /about page and the off-site profiles all use
 * these exact sentences. The home hero no longer carries it (docs/journey/PLAN.md, section 3).
 * Rules: docs/seo/round-3-plan.md, decision 7. Never name an employer other than bajwaa.dev.
 */

export const SITE_ORIGIN = "https://bajwaa.dev";
export const ORGANISATION_ID = `${SITE_ORIGIN}/#organisation`;
export const FOUNDER_ID = `${SITE_ORIGIN}/about#founder`;

export const ORGANISATION_SENTENCE =
  "bajwaa.dev is an AI automation agency for Australian businesses with 5 to 50 staff, founded by Shahzaib Bajwa. It sets up AI receptionists, enquiry follow-up and admin automation around the software a business already uses, such as ServiceM8, simPRO, Xero, MYOB, HubSpot and Cliniko, and delivers the work remotely across Australia.";

export const PERSON_SENTENCE =
  "Shahzaib Bajwa is the founder of bajwaa.dev, an AI automation agency for Australian businesses with 5 to 50 staff.";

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

/** Profiles that describe the business itself. Add Crunchbase and Clutch here once the owner creates them. No LinkedIn company page. */
export const ORGANISATION_SAME_AS: string[] = [
  "https://github.com/Bajwadevz",
];

/** Profiles that describe the founder. */
export const PERSON_SAME_AS: string[] = [
  "https://www.linkedin.com/in/shahzebbajwa/",
  "https://github.com/Bajwadevz",
];

export const ORGANISATION_KNOWS_ABOUT = [
  "AI implementation", "AI receptionists", "Business process automation", "CRM automation", "Workflow automation",
  "ServiceM8", "simPRO", "AroFlo", "Tradify", "Cliniko", "HubSpot", "Xero", "MYOB", "Salesforce", "n8n", "Make",
];

export const PERSON_KNOWS_ABOUT = [
  "AI automation", "AI receptionists", "CRM automation", "Business process automation",
  "ServiceM8", "simPRO", "Xero", "MYOB", "HubSpot", "Cliniko", "n8n", "Make",
];
