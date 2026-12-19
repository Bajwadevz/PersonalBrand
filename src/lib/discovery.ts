import { PUBLIC_EMAIL } from "./site-identity";
import { campaignValue, firstTouchKeys } from "./first-touch";

export const agencyEmail = PUBLIC_EMAIL;
export const teamSizes = ["1 to 4", "5 to 20", "21 to 50", "More than 50"] as const;
/** One-tap alternative to picking 1 to 3 call windows. Sent as the only `times` value. */
export const anyTimeValue = "any";
export const anyTimeLabel = "Any time this week";

/** Optional "How did you hear about us?" answers. Only these keys are stored. */
export const heardFromOptions = [
  ["google", "Google or another search engine"],
  ["ai-assistant", "ChatGPT or another AI assistant"],
  ["linkedin", "LinkedIn"],
  ["referral", "Someone recommended you"],
  ["directory", "A directory or list of agencies"],
  ["other", "Somewhere else"],
] as const;
export const heardFromLabel = (key: string) => heardFromOptions.find(([value]) => value === key)?.[1] ?? "";

/** The first-touch keys the lead forms send and the server accepts (src/lib/first-touch.ts). Nothing else is read. */
export const campaignKeys = firstTouchKeys;
export { campaignValue };

/** Limits for the short call-back request, shared by the form and the server. */
export const callbackLimits = { name: 100, phone: 30, email: 254, need: [10, 300] } as const;

/**
 * A phone number someone can be called on: Australian (0412 345 678, 08 9123 4567,
 * +61 412 345 678) or international (+44 20 7946 0000). Spaces, brackets, dots and
 * hyphens are allowed between digits. Returns the number with spacing tidied, or "".
 */
export function cleanPhone(value: unknown): string {
  if (typeof value !== "string") return "";
  const phone = value.replace(/\s+/g, " ").trim();
  if (!phone || phone.length > callbackLimits.phone || !/^\+?[\d\s().-]+$/.test(phone)) return "";
  const digits = phone.replace(/\D/g, "");
  if (phone.startsWith("+")) return digits.length >= 8 && digits.length <= 15 ? phone : "";
  // Local numbers: 8 digits without an area code, 10 starting with 0 or 1 (1300, 1800),
  // or the Australian country code typed without the plus (61 412 345 678).
  const local = digits.length === 8 || (digits.length === 10 && /^[01]/.test(digits)) || (digits.length === 11 && digits.startsWith("61"));
  return local ? phone : "";
}


