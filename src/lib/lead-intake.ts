import { createHmac } from "node:crypto";
import { anyTimeLabel, anyTimeValue, callbackLimits, campaignKeys, cleanPhone, heardFromLabel, heardFromOptions, teamSizes } from "./discovery";
import { firstTouchValue, pathValue } from "./first-touch";
import { callTimeLabel, callTimeValues, callTimeZones, frequencies, maxCallTimes, systemOptions, timeZoneLabel } from "./scheduling";

export function intakeConfig() {
  const url = process.env.LEAD_REDIS_REST_URL;
  const token = process.env.LEAD_REDIS_REST_TOKEN;
  if (!url && !token) return null;
  if (!url?.startsWith("https://") || !token) throw new Error("Incomplete shared intake configuration");
  return { url, token };
}

export function calendarLink() {
  try {
    const url = new URL(process.env.DISCOVERY_CALENDAR_URL || "");
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

/**
 * Inline embeds are limited to scheduler hosts that are designed to be framed.
 * Anything else is offered as a plain link only.
 */
export function calendarEmbed(link: string | null) {
  if (!link) return null;
  const url = new URL(link);
  const host = url.hostname.replace(/^www\./, "");
  if (host === "cal.com" || host === "app.cal.com") {
    url.searchParams.set("embed", "true");
    return url.href;
  }
  if (host === "calendly.com") {
    url.searchParams.set("hide_gdpr_banner", "1");
    return url.href;
  }
  if (host === "calendar.google.com" && url.pathname.includes("/appointments/")) return url.href;
  return null;
}

/** A requested call window, or "Any time this week". */
export const preferredTimeLabel = (value: string) => value === anyTimeValue ? anyTimeLabel : callTimeLabel(value);

/**
 * Discovery-call request. Required: name, email, the task, consent and either 1 to 3 call windows
 * or "any time this week". Company, region, team size and the rest are optional.
 */
/**
 * The CTA and page that brought the visitor to the form in this session (labels only, never form content),
 * so each saved enquiry records which page and button led to it without needing paid analytics.
 */
function leadPath(read: (name: string) => string) {
  const cta = read("from_cta");
  return { from_cta: /^[a-z0-9_-]{1,60}$/i.test(cta) ? cta : "", from_page: pathValue(read("from_page")) };
}

export function validateLead(data: FormData) {
  const read = (name: string) => String(data.get(name) ?? "").trim();
  const name = read("name");
  const email = read("email").toLowerCase();
  const company = read("company");
  const region = read("region");
  const software = read("software");
  const teamSize = read("teamSize");
  const problem = read("problem");
  const website = read("website");
  const heardFrom = read("heardFrom");
  const all = (name: string) => data.getAll(name).map(value => String(value).trim()).filter(Boolean);
  const ticked = all("times");
  // "Any time" stands alone. If windows were also ticked (possible without JavaScript), the windows win.
  const windows = ticked.filter(time => time !== anyTimeValue);
  const times = windows.length === 0 && ticked.includes(anyTimeValue) ? [anyTimeValue] : windows;
  const timezone = read("timezone");
  const timezoneOther = read("timezoneOther");
  const systems = all("systems");
  const frequency = read("frequency");
  const anyTime = times.length === 1 && times[0] === anyTimeValue;
  const invalidSchedule = times.length < 1 || times.length > maxCallTimes || new Set(times).size !== times.length ||
    !(anyTime || times.every(time => callTimeValues.includes(time))) || !callTimeZones.some(([key]) => key === timezone) ||
    timezoneOther.length > 60 || systems.length > systemOptions.length || new Set(systems).size !== systems.length ||
    !systems.every(system => systemOptions.some(option => option === system)) ||
    (frequency !== "" && !frequencies.some(([key]) => key === frequency));
  const invalid = invalidSchedule || !name || name.length > 100 || company.length > 150 ||
    region.length > 100 || software.length > 240 || website.length > 500 ||
    email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    (teamSize !== "" && !teamSizes.some(size => size === teamSize)) || problem.length < 10 || problem.length > 2000 ||
    (heardFrom !== "" && !heardFromOptions.some(([key]) => key === heardFrom)) ||
    read("consent") !== "yes" || read("fax");
  if (invalid) return null;
  if (website) {
    try {
      const parsed = new URL(website);
      if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) return null;
    } catch { return null; }
  }
  const campaign: Record<string, string> = { ...Object.fromEntries(campaignKeys.map(key => [key, firstTouchValue(key, read(key))])), ...leadPath(read) };
  // Store requested times in week order, whatever order they were ticked in.
  const preferredTimes = anyTime ? times : callTimeValues.filter(time => times.includes(time));
  return {
    name, email, company, region, software, teamSize, problem, website,
    preferredTimes, timezone, timezoneOther: timezone === "Other" ? timezoneOther : "", systems, frequency, heardFrom,
    campaign, consent: "enquiry-v2",
  };
}

export type Lead = NonNullable<ReturnType<typeof validateLead>>;

/**
 * The short "call me back" request: name, phone and one line about the need.
 * Email is optional. None of the discovery-call fields (times, time zone, company,
 * team size) apply. Sent with kind=callback.
 */
export function validateCallback(data: FormData) {
  const read = (name: string) => String(data.get(name) ?? "").trim();
  const name = read("name").replace(/\s+/g, " ");
  const phone = cleanPhone(read("phone"));
  const email = read("email").toLowerCase();
  const need = read("problem").replace(/\s+/g, " ");
  const [needMin, needMax] = callbackLimits.need;
  const invalid = read("kind") !== "callback" || !name || name.length > callbackLimits.name || !phone ||
    email.length > callbackLimits.email || (email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ||
    need.length < needMin || need.length > needMax || read("consent") !== "yes" || read("fax");
  if (invalid) return null;
  const campaign: Record<string, string> = { ...Object.fromEntries(campaignKeys.map(key => [key, firstTouchValue(key, read(key))])), ...leadPath(read) };
  return { kind: "callback" as const, name, phone, email, problem: need, campaign, consent: "callback-v1" };
}

export type CallbackLead = NonNullable<ReturnType<typeof validateCallback>>;
export type AnyLead = Lead | CallbackLead;
export const isCallback = (lead: AnyLead): lead is CallbackLead => "kind" in lead && lead.kind === "callback";
const phoneKey = (phone: string) => phone.replace(/\D/g, "");

/** Human-readable call request, used in notifications and the CRM note. */
export function describeCallRequest(lead: Pick<Lead, "preferredTimes" | "timezone" | "timezoneOther">) {
  const zone = lead.timezone === "Other" ? (lead.timezoneOther || "Other (not specified)") : timeZoneLabel(lead.timezone);
  return `${lead.preferredTimes.map(preferredTimeLabel).join("; ")}, in ${zone} time`;
}

type Config = NonNullable<ReturnType<typeof intakeConfig>>;

// The first enquiry keeps its original campaign. A changed enquiry from the same
// company/contact is appended to that record. Identical retries do not append.
export const storeScript = `
local count = redis.call('INCR', KEYS[1])
if count == 1 then redis.call('EXPIRE', KEYS[1], 600) end
if count > 10 then return 'limited' end
if redis.call('HEXISTS', KEYS[2], ARGV[1]) == 1 then return 'duplicate' end
redis.call('HSETNX', KEYS[2], 'first', ARGV[2])
redis.call('HSET', KEYS[2], ARGV[1], ARGV[2])
redis.call('EXPIRE', KEYS[2], 7776000)
redis.call('ZREMRANGEBYSCORE', KEYS[3], '-inf', tonumber(ARGV[3]) - 7776000)
redis.call('ZADD', KEYS[3], ARGV[3], KEYS[2])
redis.call('EXPIRE', KEYS[3], 7776000)
return 'saved'
`;

export async function storeLead(config: Config, lead: AnyLead, visitor: string) {
  const hash = (value: string) => createHmac("sha256", process.env.LEAD_HASH_SECRET || config.token).update(value).digest("hex");
  let record: string;
  let fingerprint: string;
  if (isCallback(lead)) {
    // Call-backs are keyed by phone number. They share the inbox and the per-visitor limit.
    record = `discovery:v1:callback:${hash(phoneKey(lead.phone))}`;
    fingerprint = hash(JSON.stringify(["callback", lead.name, lead.email, lead.problem]));
  } else {
    const companyKey = lead.company.replace(/\s+/g, " ").toLowerCase();
    record = `discovery:v1:contact:${hash(JSON.stringify([lead.email, companyKey]))}`;
    fingerprint = hash(JSON.stringify([lead.name, lead.region, lead.teamSize, lead.problem, lead.software, lead.website, lead.preferredTimes, lead.timezone, lead.timezoneOther, lead.systems, lead.frequency, lead.heardFrom]));
  }
  const receivedAt = new Date();
  const response = await fetch(config.url, {
    method: "POST", headers: { Authorization: `Bearer ${config.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(["EVAL", storeScript, 3, `discovery:v1:limit:${hash(visitor)}`, record,
      "discovery:v1:inbox", fingerprint, JSON.stringify({ ...lead, receivedAt: receivedAt.toISOString() }), Math.floor(receivedAt.getTime() / 1000)]),
    signal: AbortSignal.timeout(8000), cache: "no-store", redirect: "error",
  });
  if (!response.ok) throw new Error("Intake storage unavailable");
  const { result } = await response.json();
  if (!["saved", "duplicate", "limited"].includes(result)) throw new Error("Unexpected intake response");
  return result as "saved" | "duplicate" | "limited";
}

// Reuse the site's existing Formspree destination. A separate ID can be used for staging.
export function notificationPayload(lead: AnyLead) {
  if (isCallback(lead)) {
    const subject = `Call-back request: ${lead.name}, ${lead.phone}`;
    return {
      subject, _subject: subject, request: "Call-back request", callRequest: `Call back on ${lead.phone}`,
      name: lead.name, phone: lead.phone, email: lead.email || undefined, helpWith: lead.problem,
      ...lead.campaign, consent: lead.consent, kind: lead.kind,
    };
  }
  // Company is optional, so the subject falls back to the person's name.
  const subject = `Free call request: ${lead.company || lead.name}`;
  return {
    ...lead, campaign: undefined, ...lead.campaign,
    preferredTimes: lead.preferredTimes.map(preferredTimeLabel).join("; "), callRequest: describeCallRequest(lead),
    systems: lead.systems.join(", "), heardFrom: heardFromLabel(lead.heardFrom) || undefined, subject,
  };
}

export async function deliverLead(lead: AnyLead) {
  const formId = process.env.LEAD_FORMSPREE_ID || "xlgprbwd";
  if (!/^[a-z0-9]+$/i.test(formId)) throw new Error("Invalid form configuration");
  const response = await fetch(`https://formspree.io/f/${formId}`, {
    method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify(notificationPayload(lead)),
    signal: AbortSignal.timeout(8000), cache: "no-store", redirect: "error",
  });
  if (!response.ok) throw new Error("Enquiry delivery unavailable");
  const receipt: { ok?: unknown; next?: unknown; error?: unknown; errors?: unknown } | null = await response.json();
  // Formspree's SDK recognizes the next field. Also accept explicit AJAX acknowledgements.
  const acknowledged = receipt?.ok === true || (typeof receipt?.next === "string" && receipt.next.trim().length > 0);
  const rejected = receipt?.ok === false || typeof receipt?.error === "string" || Array.isArray(receipt?.errors);
  if (!acknowledged || rejected) throw new Error("Unconfirmed enquiry delivery");
}

// The existing Formspree-only deployment has provider spam protection. These
// bounded, short-lived guards also coalesce concurrent requests in one instance.
const recent = new Map<string, { until: number; delivery: Promise<void> }>();
const visits = new Map<string, { until: number; count: number }>();
const digest = (value: string) => createHmac("sha256", instanceSalt).update(value).digest("hex");
const instanceSalt = crypto.randomUUID();

export async function deliverOnce(lead: AnyLead, visitor: string) {
  const now = Date.now();
  for (const [key, entry] of recent) if (entry.until <= now) recent.delete(key);
  for (const [key, entry] of visits) if (entry.until <= now) visits.delete(key);
  const visitorKey = digest(visitor);
  let visit = visits.get(visitorKey);
  if (!visit) {
    if (visits.size >= 4096) return "limited";
    visit = { count: 0, until: now + 600_000 };
    visits.set(visitorKey, visit);
  }
  if (++visit.count > 10 || recent.size >= 4096) return "limited";
  const key = isCallback(lead)
    ? digest(JSON.stringify(["callback", phoneKey(lead.phone), lead.name, lead.email, lead.problem]))
    : digest(JSON.stringify([lead.email, lead.company.toLowerCase().replace(/\s+/g, " "), lead.name, lead.region, lead.software, lead.teamSize, lead.website, lead.problem, lead.preferredTimes, lead.timezone, lead.timezoneOther, lead.systems, lead.frequency, lead.heardFrom]));
  const existing = recent.get(key);
  if (existing) { await existing.delivery; return "duplicate"; }
  const delivery = deliverLead(lead);
  recent.set(key, { until: now + 600_000, delivery });
  try { await delivery; return "saved"; }
  catch (error) { recent.delete(key); throw error; }
}
