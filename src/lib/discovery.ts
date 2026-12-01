export const agencyEmail = "shahzo@bajwaa.dev";
export const teamSizes = ["Just me", "2 to 10", "11 to 50", "51 to 200", "201+"] as const;
export const campaignKeys = ["utm_source", "utm_medium", "utm_campaign"] as const;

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

export function campaignValue(value: unknown): string {
  return typeof value === "string" && /^[a-z0-9 _.-]{1,100}$/i.test(value) ? value : "";
}
