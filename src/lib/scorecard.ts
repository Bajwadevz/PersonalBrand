/**
 * Enquiry Leak Scorecard (round 2 spec 6b). Pure scoring, shared by the client component and
 * the no-JS server render. The rule below is printed on the page under "How the score works".
 */

export type ScoredQuestion = {
  id: `q${1 | 2 | 3 | 4 | 5 | 6 | 7}`;
  leak: string;
  /** One line describing the leak, shown in the result. */
  leakLine: string;
  question: string;
  /** Answers in points order: 0, 1, 2. */
  answers: readonly [string, string, string];
};

export const scoredQuestions: readonly ScoredQuestion[] = [
  { id: "q1", leak: "The missed call", leakLine: "Calls missed during a job wait until someone can ring back.", question: "When you miss a call during a job, what usually happens?",
    answers: ["Nothing until someone calls back that night", "Someone calls back when they can", "The caller gets a reply within minutes and the enquiry is logged"] },
  { id: "q2", leak: "The slow form reply", leakLine: "Website enquiries wait hours or days for a first reply.", question: "When someone fills in your website form, how fast do they hear back?",
    answers: ["Next day or later", "Same day", "Within minutes, with a useful question or next step"] },
  { id: "q3", leak: "The closed office", leakLine: "Enquiries that arrive after hours get no next step until morning.", question: "An enquiry comes in after hours. What happens?",
    answers: ["It waits for the morning", "Voicemail or an auto-reply with no next step", "They get a reply and a callback slot or booking option"] },
  { id: "q4", leak: "The routing gap", leakLine: "Urgent and routine jobs land in the same pile for whoever sees them first.", question: "Who picks up an urgent job versus a routine one?",
    answers: ["Whoever sees it first", "One person sorts them by hand", "Each type goes to a named person or queue with a deadline"] },
  { id: "q5", leak: "The booking handoff", leakLine: "Booking a time takes rounds of calls and texts.", question: "When a customer wants to book, how is the time confirmed?",
    answers: ["Back and forth by phone or text", "Someone checks the calendar and confirms", "They see real availability and get one confirmation"] },
  { id: "q6", leak: "The forgotten quote", leakLine: "Quotes go out and are chased only when someone remembers.", question: "After a quote goes out, how is it followed up?",
    answers: ["Only if the customer calls", "Someone chases when they remember", "Follow-ups go out on a schedule and stop on a reply"] },
  { id: "q7", leak: "The invisible lead", leakLine: "Open enquiries are spread across places, with no clear owner or next step.", question: "Can you see every open enquiry, who owns it and the next step?",
    answers: ["No", "Partly, across a few places", "Yes, in one list"] },
];

export const teamOptions = [["solo", "Just me"], ["2-4", "2 to 4"], ["5-20", "5 to 20"], ["21-50", "21 to 50"], ["50plus", "More than 50"]] as const;
export const systemOptions = [["servicem8", "ServiceM8"], ["simpro", "simPRO"], ["cliniko", "Cliniko"], ["xero", "Xero only"], ["hubspot", "HubSpot"], ["sheets", "Spreadsheets or paper"], ["other", "Other"]] as const;
export type TeamKey = (typeof teamOptions)[number][0];
export type SystemKey = (typeof systemOptions)[number][0];

export const fitQuestions = [
  { id: "q8", question: "How many people work in the business?", options: teamOptions },
  { id: "q9", question: "Where do jobs or bookings live today?", options: systemOptions },
] as const;

export const QUESTION_COUNT = scoredQuestions.length + fitQuestions.length;
export const MAX_SCORE = scoredQuestions.length * 2;

export type Answers = { scores: number[]; team: TeamKey; system: SystemKey };
export type Band = "a" | "b" | "c";
export type Result = {
  score: number;
  band: Band;
  bandText: string;
  /** Extra line for teams over 50. */
  note?: string;
  leaks: { leak: string; line: string }[];
};

export const BAND_TEXT: Record<Band, string> = {
  a: "Several leaks, and big enough to be worth fixing properly.",
  b: "A few leaks.",
  c: "You are in good shape, or small enough to fix this yourself.",
};
export const OVER_50_NOTE = "We work with 5 to 50 staff; ask on the call whether we are the right fit.";

/**
 * The published rule. Score = sum of Q1 to Q7 (0 to 14). Top two leaks = the two lowest-scoring
 * questions, ties broken by question order. Bands are checked in order:
 * 1. score 11 to 14, or "Just me": C. 2. score 0 to 6 with 5 to 20 or 21 to 50: A.
 * 3. score 0 to 6 with more than 50: A plus the fit note. 4. everything else: B.
 */
export function scoreAnswers({ scores, team }: Pick<Answers, "scores" | "team">): Result {
  const score = scores.reduce((sum, value) => sum + value, 0);
  const leaks = scoredQuestions
    .map((q, i) => ({ q, i, points: scores[i] }))
    .sort((x, y) => x.points - y.points || x.i - y.i)
    .slice(0, 2)
    .map(({ q }) => ({ leak: q.leak, line: q.leakLine }));
  let band: Band = "b";
  let note: string | undefined;
  if (score >= 11 || team === "solo") band = "c";
  else if (score <= 6 && (team === "5-20" || team === "21-50")) band = "a";
  else if (score <= 6 && team === "50plus") { band = "a"; note = OVER_50_NOTE; }
  return { score, band, bandText: BAND_TEXT[band], note, leaks };
}

/**
 * Reads q1 to q9 from search params (the no-JS form). Returns null unless every answer is present and valid.
 * Q1 to Q7 accept "0", "1" or "2"; Q8 and Q9 accept only the option keys above.
 */
export function parseAnswers(params: Record<string, string | string[] | undefined>): Answers | null {
  const one = (key: string) => { const v = params[key]; return Array.isArray(v) ? v[0] : v; };
  const scores: number[] = [];
  for (const q of scoredQuestions) {
    const value = one(q.id);
    if (value !== "0" && value !== "1" && value !== "2") return null;
    scores.push(Number(value));
  }
  const team = one("q8");
  const system = one("q9");
  if (!teamOptions.some(([key]) => key === team) || !systemOptions.some(([key]) => key === system)) return null;
  return { scores, team: team as TeamKey, system: system as SystemKey };
}

export const hasAnyAnswer = (params: Record<string, unknown>) => Object.keys(params).some(key => /^q[1-9]$/.test(key));
