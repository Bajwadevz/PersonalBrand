const months = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

/** A visible date such as "30 November 2026" as "2026-11-30". Returns undefined if the text is not a date in that form. */
export function isoFromDisplayDate(text: string): string | undefined {
  const match = /^(\d{1,2}) ([a-z]+) (\d{4})$/i.exec(text.trim());
  const month = match ? months.indexOf(match[2].toLowerCase()) : -1;
  if (!match || month < 0) return undefined;
  return `${match[3]}-${String(month + 1).padStart(2, "0")}-${match[1].padStart(2, "0")}`;
}
