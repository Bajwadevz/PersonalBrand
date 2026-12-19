/**
 * First-touch attribution (round 2 spec 6a). Pure functions, shared by the browser and the server.
 *
 * What is kept, labels only: the five UTM labels, whether the link carried an ad click ID
 * (stored as "yes", never the ID itself), the hostname of an external referrer (never bajwaa.dev),
 * the landing path without its query string, and the ISO day of the visit.
 * A visit is captured only when it has a UTM label, a click ID or an external referrer.
 * The first touch wins for 30 days.
 */

export const FIRST_TOUCH_STORAGE_KEY = "bd-first-touch";
export const FIRST_TOUCH_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

export const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export const clickIdKeys = ["gclid", "fbclid", "li_fat_id"] as const;
export const firstTouchKeys = [...utmKeys, ...clickIdKeys, "ft_landing", "ft_referrer", "ft_at"] as const;
export type FirstTouchKey = (typeof firstTouchKeys)[number];
export type FirstTouch = Record<FirstTouchKey, string>;

/** A short campaign label: letters, digits, spaces, dots, underscores and hyphens, up to 100 characters. */
export function campaignValue(value: unknown): string {
  return typeof value === "string" && /^[a-z0-9 _.-]{1,100}$/i.test(value) ? value : "";
}
export function hostValue(value: unknown): string {
  return typeof value === "string" && /^[a-z0-9.-]{1,100}$/.test(value) ? value : "";
}
export function pathValue(value: unknown): string {
  return typeof value === "string" && /^\/[a-z0-9/_.-]{0,120}$/.test(value) ? value : "";
}
const dayValue = (value: unknown) => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : "";
const flagValue = (value: unknown) => value === "yes" ? "yes" : "";

/** Validates one key. Used by the server for every first-touch field it accepts. */
export function firstTouchValue(key: FirstTouchKey, value: unknown): string {
  if ((utmKeys as readonly string[]).includes(key)) return campaignValue(value);
  if ((clickIdKeys as readonly string[]).includes(key)) return flagValue(value);
  if (key === "ft_landing") return pathValue(value);
  if (key === "ft_referrer") return isOwnHost(String(value ?? "")) ? "" : hostValue(value);
  return dayValue(value);
}

/** Keeps only the known keys with valid values. Unknown keys are dropped. */
export function cleanFirstTouch(raw: unknown): FirstTouch {
  const source = raw && typeof raw === "object" ? raw as Record<string, unknown> : {};
  return Object.fromEntries(firstTouchKeys.map(key => [key, firstTouchValue(key, source[key])])) as FirstTouch;
}

export const emptyFirstTouch = () => cleanFirstTouch({});
export const hasFirstTouch = (touch: FirstTouch) => Object.values(touch).some(Boolean);

export function isOwnHost(host: string) {
  const h = host.toLowerCase().replace(/^www\./, "");
  return h === "bajwaa.dev" || h.endsWith(".bajwaa.dev");
}

/**
 * Reads the current visit. Returns null unless it carries a UTM label, a click ID or an external referrer.
 * `ownHost` is the host the site is being served from (a preview URL counts as internal too).
 */
export function captureFirstTouch({ search, referrer, pathname, now = new Date(), ownHost = "" }: {
  search: string; referrer: string; pathname: string; now?: Date; ownHost?: string;
}): FirstTouch | null {
  const params = new URLSearchParams(search);
  const touch = emptyFirstTouch();
  for (const key of utmKeys) touch[key] = campaignValue(params.get(key));
  for (const key of clickIdKeys) touch[key] = params.get(key) ? "yes" : "";
  let host = "";
  try { host = referrer ? new URL(referrer).hostname.toLowerCase() : ""; } catch { host = ""; }
  if (host && (isOwnHost(host) || host === ownHost.toLowerCase())) host = "";
  touch.ft_referrer = hostValue(host);
  const signal = utmKeys.some(key => touch[key]) || clickIdKeys.some(key => touch[key]) || Boolean(touch.ft_referrer);
  if (!signal) return null;
  // Path only: the query string and hash are never kept.
  touch.ft_landing = pathValue(pathname.split(/[?#]/)[0].toLowerCase()) || "/";
  touch.ft_at = now.toISOString().slice(0, 10);
  return touch;
}

/** Stored as {savedAt, touch}. */
export function serialiseFirstTouch(touch: FirstTouch, now = new Date()) {
  return JSON.stringify({ savedAt: now.getTime(), touch });
}

/** Returns the stored first touch, or null when missing, unreadable or older than 30 days. */
export function readStoredFirstTouch(json: string | null | undefined, now = new Date()): FirstTouch | null {
  if (!json) return null;
  try {
    const parsed = JSON.parse(json);
    const savedAt = Number(parsed?.savedAt);
    if (!Number.isFinite(savedAt) || now.getTime() - savedAt > FIRST_TOUCH_DAYS * DAY_MS || savedAt > now.getTime() + DAY_MS) return null;
    const touch = cleanFirstTouch(parsed?.touch);
    return hasFirstTouch(touch) ? touch : null;
  } catch { return null; }
}

/** The first touch wins: a valid stored touch is kept; otherwise the current visit is used (and should be saved). */
export function resolveFirstTouch(stored: FirstTouch | null, current: FirstTouch | null): { touch: FirstTouch; save: boolean } {
  if (stored) return { touch: stored, save: false };
  if (current) return { touch: current, save: true };
  return { touch: emptyFirstTouch(), save: false };
}

const labels: Record<FirstTouchKey, string> = {
  utm_source: "Source", utm_medium: "Medium", utm_campaign: "Campaign", utm_content: "Content", utm_term: "Term",
  gclid: "Google ad click", fbclid: "Meta ad click", li_fat_id: "LinkedIn ad click",
  ft_landing: "Landing page", ft_referrer: "Referrer", ft_at: "First visit",
};
/** Rows for the HubSpot note and the email: only the keys that have a value. */
export function firstTouchRows(touch: Partial<Record<string, string>>): [string, string][] {
  return firstTouchKeys.filter(key => touch[key]).map(key => [labels[key], String(touch[key])]);
}
