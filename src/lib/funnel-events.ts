import { track } from "@vercel/analytics";
import { captureFirstTouch, FIRST_TOUCH_STORAGE_KEY, readStoredFirstTouch, resolveFirstTouch, serialiseFirstTouch, type FirstTouch } from "./first-touch";

export type FunnelEvent = "cta_click" | "booking_link_open" | "lead_form_start" | "lead_form_submit_success" | "lead_form_submit_error"
  | "callback_form_start" | "callback_form_submit_success" | "callback_form_submit_error"
  | "tool_used" | "optin_start" | "optin_submit_success" | "optin_submit_error"
  | "scorecard_start" | "scorecard_complete";
/**
 * Properties are limited to short non-personal labels (for example a CTA id or a
 * page path). Anything else is dropped so enquiry content can never leak in.
 */
export function funnelEvent(name: FunnelEvent, props?: Record<string, string>) {
  const safe = props && Object.fromEntries(Object.entries(props).filter(([, value]) => /^[a-z0-9/_-]{1,60}$/i.test(value)));
  // Analytics must never interrupt navigation, validation or delivery.
  try { track(name, safe && Object.keys(safe).length ? safe : undefined); } catch { /* Analytics may be blocked or unavailable. */ }
}

const LAST_CTA = "agency-last-cta";

/** Remembers the last CTA clicked outside /contact (id and path only) for lead attribution. */
export function rememberCta(cta: string, page: string) {
  if (page === "/contact") return;
  try { sessionStorage.setItem(LAST_CTA, JSON.stringify({ cta, page })); } catch { /* Browser storage is optional. */ }
}

/**
 * Labels for a lead success event: the page the form is on and, when known, the CTA
 * and page that brought the visitor there in this session. Labels only, never form content.
 */
export function leadSource(): Record<string, string> {
  const page = window.location.pathname;
  try {
    const stored = JSON.parse(sessionStorage.getItem(LAST_CTA) ?? "null");
    if (stored && typeof stored.cta === "string" && typeof stored.page === "string" && stored.page !== page) {
      return { page, from_cta: stored.cta, from_page: stored.page };
    }
  } catch { /* Browser storage is optional. */ }
  return { page };
}

/**
 * First touch (round 2 spec 6a): read from localStorage (30 days, first touch wins), with a
 * sessionStorage copy for browsers that block localStorage. Captures the current visit only when it
 * carries a UTM label, a click ID or an external referrer. Labels only; see src/lib/first-touch.ts.
 */
export function firstCampaign(): FirstTouch {
  const now = new Date();
  const current = captureFirstTouch({ search: window.location.search, referrer: document.referrer, pathname: window.location.pathname, now, ownHost: window.location.hostname });
  let stored: FirstTouch | null = null;
  try { stored = readStoredFirstTouch(localStorage.getItem(FIRST_TOUCH_STORAGE_KEY), now); } catch { /* Browser storage is optional. */ }
  if (!stored) {
    try { stored = readStoredFirstTouch(sessionStorage.getItem(FIRST_TOUCH_STORAGE_KEY), now); } catch { /* Browser storage is optional. */ }
  }
  const { touch, save } = resolveFirstTouch(stored, current);
  if (save) {
    const json = serialiseFirstTouch(touch, now);
    try { localStorage.setItem(FIRST_TOUCH_STORAGE_KEY, json); } catch { /* Browser storage is optional. */ }
    try { sessionStorage.setItem(FIRST_TOUCH_STORAGE_KEY, json); } catch { /* Browser storage is optional. */ }
  }
  return touch;
}
