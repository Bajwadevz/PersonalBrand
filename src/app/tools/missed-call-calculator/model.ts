/** Missed-call cost model. Shared by the calculator (client) and the worked examples on the page (server). */

export type Inputs = {
  /** Missed calls per week. */
  calls: number;
  /** Percent of those that are new job enquiries you could still win. */
  share: number;
  /** Percent of those enquiries that book once you reach them. */
  booking: number;
  /** Average job value in AUD. */
  jobValue: number;
  /** Gross margin, percent. */
  margin: number;
  /** One-off build cost in AUD. */
  build: number;
  /** Monthly running cost in AUD. */
  running: number;
};

export const WORKING_WEEKS = 48;
export const DEFAULT_COSTS = { margin: 30, build: 3500, running: 523 } as const;

export const PRESETS = [
  { name: "Cautious", calls: 5, share: 30, booking: 30, jobValue: 400 },
  { name: "As good as a person answering", calls: 10, share: 40, booking: 40, jobValue: 900 },
] as const;

export const BASE_INPUTS: Inputs = { ...PRESETS[1], ...DEFAULT_COSTS };

export function calculate(i: Inputs) {
  const jobsPerWeek = i.calls * (i.share / 100) * (i.booking / 100);
  const revenuePerYear = jobsPerWeek * i.jobValue * WORKING_WEEKS;
  const grossProfitPerYear = revenuePerYear * (i.margin / 100);
  const monthlyNet = grossProfitPerYear / 12 - i.running;
  // Round to the cent first so floating point noise never turns a break-even into a payback.
  const paysBack = Math.round(monthlyNet * 100) > 0;
  return { jobsPerWeek, revenuePerYear, grossProfitPerYear, monthlyNet, paybackMonths: paysBack ? i.build / monthlyNet : null };
}

const whole = new Intl.NumberFormat("en-AU", { maximumFractionDigits: 0 });
const twoPlaces = new Intl.NumberFormat("en-AU", { maximumFractionDigits: 2 });
const onePlace = new Intl.NumberFormat("en-AU", { maximumFractionDigits: 1 });

/** A$1,205 or -A$307. */
export function money(value: number) {
  const rounded = Math.round(value);
  return `${rounded < 0 ? "-" : ""}A$${whole.format(Math.abs(rounded))}`;
}
export const jobs = (value: number) => twoPlaces.format(value);
export const NO_PAYBACK = "Does not pay back at these numbers";
export function payback(months: number | null) {
  if (months === null) return NO_PAYBACK;
  const text = onePlace.format(months);
  return `${text} ${text === "1" ? "month" : "months"}`;
}
