import { calendarLink } from "./lead-intake";

/**
 * The primary action's label. While DISCOVERY_CALENDAR_URL is unset the site takes requests, not
 * bookings, so every button says "Request" (round 2 spec 6c). Server only: it reads the environment.
 * Client components (Header, ContactForm) get the labels as props from the root layout.
 * Pages are built statically, so after the calendar URL is set in Vercel a redeploy switches the labels.
 */
export const CALL_LABEL_BOOK = "Book a free 20-minute call";
/** APPROVAL 9a.2: the label while no booking calendar is set. */
export const CALL_LABEL_REQUEST = "Request a free 20-minute call";
export const CALL_LABEL_BOOK_SHORT = "Book a free call";
export const CALL_LABEL_REQUEST_SHORT = "Request a call";

export type CallMode = "book" | "request";

/** "book" when a booking calendar URL is configured, otherwise "request". */
export function callMode(calendar: string | null = calendarLink()): CallMode {
  return calendar ? "book" : "request";
}

export function callLabel(short = false, mode: CallMode = callMode()) {
  if (mode === "book") return short ? CALL_LABEL_BOOK_SHORT : CALL_LABEL_BOOK;
  return short ? CALL_LABEL_REQUEST_SHORT : CALL_LABEL_REQUEST;
}
