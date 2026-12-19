import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { callLabel, callMode, CALL_LABEL_BOOK, CALL_LABEL_REQUEST } from "../call-label";
import { MAX_SCORE, parseAnswers, scoreAnswers, scoredQuestions, hasAnyAnswer, OVER_50_NOTE } from "../scorecard";
import {
  captureFirstTouch, cleanFirstTouch, FIRST_TOUCH_DAYS, readStoredFirstTouch, resolveFirstTouch, serialiseFirstTouch, firstTouchRows,
} from "../first-touch";
import { getAllPosts } from "../api";
import { postNextStep, postNextStepProblem } from "../post-next-step";
import { AREAS, areaOfferCatalog } from "../areas";
import { validateCallback, validateLead } from "../lead-intake";
import pageDates from "../../content/page-dates.json";

const root = join(__dirname, "..", "..", "..");

// ---------- 6c: call labels ----------
test("call labels say Request while no calendar is set, and Book once one is", () => {
  assert.equal(callMode(null), "request");
  assert.equal(callMode("https://cal.example.test/shahzaib"), "book");
  assert.equal(callLabel(false, "request"), CALL_LABEL_REQUEST);
  assert.equal(callLabel(false, "book"), CALL_LABEL_BOOK);
  assert.equal(callLabel(true, "request"), "Request a call");
  assert.equal(callLabel(true, "book"), "Book a free call");
});

// ---------- 6b: scorecard ----------
const all = (points: number) => scoredQuestions.map(() => points);

test("scorecard: score is the sum of Q1 to Q7, out of 14", () => {
  assert.equal(MAX_SCORE, 14);
  assert.equal(scoreAnswers({ scores: all(2), team: "5-20" }).score, 14);
  assert.equal(scoreAnswers({ scores: [0, 1, 2, 0, 1, 2, 0], team: "5-20" }).score, 6);
});

test("scorecard: bands follow the published order", () => {
  // 1. 11 to 14, or just me: C (just me wins even with a low score).
  assert.equal(scoreAnswers({ scores: all(2), team: "21-50" }).band, "c");
  assert.equal(scoreAnswers({ scores: all(0), team: "solo" }).band, "c");
  assert.equal(scoreAnswers({ scores: [2, 2, 2, 2, 2, 1, 0], team: "5-20" }).band, "c"); // 11
  // 2. 0 to 6 with 5 to 20 or 21 to 50: A.
  assert.equal(scoreAnswers({ scores: all(0), team: "5-20" }).band, "a");
  assert.equal(scoreAnswers({ scores: [1, 1, 1, 1, 1, 1, 0], team: "21-50" }).band, "a"); // 6
  // 3. 0 to 6 with more than 50: A with the fit note.
  const big = scoreAnswers({ scores: all(0), team: "50plus" });
  assert.equal(big.band, "a");
  assert.equal(big.note, OVER_50_NOTE);
  // 4. Everything else: B (7 to 10, or 2 to 4 staff with a low score).
  assert.equal(scoreAnswers({ scores: all(1), team: "5-20" }).band, "b"); // 7
  assert.equal(scoreAnswers({ scores: all(0), team: "2-4" }).band, "b");
  assert.equal(scoreAnswers({ scores: [2, 2, 2, 2, 2, 0, 0], team: "50plus" }).band, "b"); // 10
  assert.equal(scoreAnswers({ scores: all(0), team: "5-20" }).note, undefined);
});

test("scorecard: top two leaks are the lowest scores, ties broken by question order", () => {
  const result = scoreAnswers({ scores: [2, 1, 0, 2, 0, 1, 2], team: "5-20" });
  assert.deepEqual(result.leaks.map(l => l.leak), ["The closed office", "The booking handoff"]);
  const tied = scoreAnswers({ scores: all(1), team: "5-20" });
  assert.deepEqual(tied.leaks.map(l => l.leak), ["The missed call", "The slow form reply"]);
});

test("scorecard: the no-JS form only accepts complete, valid answers", () => {
  const good = { q1: "0", q2: "1", q3: "2", q4: "0", q5: "1", q6: "2", q7: "0", q8: "5-20", q9: "servicem8" };
  assert.deepEqual(parseAnswers(good)?.scores, [0, 1, 2, 0, 1, 2, 0]);
  assert.equal(parseAnswers({ ...good, q1: "3" }), null);
  assert.equal(parseAnswers({ ...good, q8: "lots" }), null);
  assert.equal(parseAnswers({ ...good, q9: undefined }), null);
  assert.equal(parseAnswers({ ...good, q2: ["1", "2"] })?.scores[1], 1);
  assert.equal(hasAnyAnswer({ q3: "1" }), true);
  assert.equal(hasAnyAnswer({ utm_source: "x" }), false);
});

// ---------- 6a: first touch ----------
const day = 24 * 60 * 60 * 1000;
const now = new Date("2026-12-20T03:00:00Z");

test("first touch: captured only with a UTM, a click ID or an external referrer", () => {
  assert.equal(captureFirstTouch({ search: "", referrer: "", pathname: "/", now }), null);
  assert.equal(captureFirstTouch({ search: "?ref=abc", referrer: "https://bajwaa.dev/pricing", pathname: "/", now }), null);
  const ad = captureFirstTouch({ search: "?utm_source=google&utm_medium=cpc&gclid=Cj0KCQ-secret", referrer: "", pathname: "/pricing", now });
  assert.equal(ad?.utm_source, "google");
  assert.equal(ad?.gclid, "yes", "click IDs are stored as yes, never the value");
  assert.equal(ad?.ft_at, "2026-12-20");
  const ref = captureFirstTouch({ search: "", referrer: "https://www.google.com/search?q=private", pathname: "/blog/x", now });
  assert.equal(ref?.ft_referrer, "www.google.com", "hostname only");
  assert.equal(ref?.ft_landing, "/blog/x");
});

test("first touch: ignores bajwaa.dev and the serving host as referrers", () => {
  assert.equal(captureFirstTouch({ search: "", referrer: "https://www.bajwaa.dev/", pathname: "/", now }), null);
  assert.equal(captureFirstTouch({ search: "", referrer: "https://preview-123.vercel.app/x", pathname: "/", now, ownHost: "preview-123.vercel.app" }), null);
  assert.equal(cleanFirstTouch({ ft_referrer: "bajwaa.dev" }).ft_referrer, "");
});

test("first touch: strips the query string from the landing path", () => {
  const touch = captureFirstTouch({ search: "?utm_source=x", referrer: "", pathname: "/pricing?email=a@b.test#top", now });
  assert.equal(touch?.ft_landing, "/pricing");
});

test("first touch: persists, the first touch wins, and it expires after 30 days", () => {
  const first = captureFirstTouch({ search: "?utm_source=newsletter", referrer: "", pathname: "/", now })!;
  const json = serialiseFirstTouch(first, now);
  const later = captureFirstTouch({ search: "?utm_source=google", referrer: "", pathname: "/", now })!;
  const stored = readStoredFirstTouch(json, new Date(now.getTime() + 10 * day));
  assert.equal(stored?.utm_source, "newsletter");
  assert.equal(resolveFirstTouch(stored, later).touch.utm_source, "newsletter");
  assert.equal(resolveFirstTouch(stored, later).save, false);
  assert.equal(readStoredFirstTouch(json, new Date(now.getTime() + (FIRST_TOUCH_DAYS + 1) * day)), null);
  const fresh = resolveFirstTouch(null, later);
  assert.equal(fresh.touch.utm_source, "google");
  assert.equal(fresh.save, true);
  assert.equal(readStoredFirstTouch("not json", now), null);
});

test("first touch: invalid values and unknown keys are dropped", () => {
  const clean = cleanFirstTouch({
    utm_source: "<script>", utm_campaign: "summer_sale-2026", gclid: "Cj0-real-id", fbclid: "yes",
    ft_landing: "/Pricing?x=1", ft_referrer: "evil.test/path", ft_at: "yesterday", email: "a@b.test",
  });
  assert.equal(clean.utm_source, "");
  assert.equal(clean.utm_campaign, "summer_sale-2026");
  assert.equal(clean.gclid, "");
  assert.equal(clean.fbclid, "yes");
  assert.equal(clean.ft_landing, "");
  assert.equal(clean.ft_referrer, "");
  assert.equal(clean.ft_at, "");
  assert.equal("email" in clean, false);
  assert.deepEqual(firstTouchRows(clean), [["Campaign", "summer_sale-2026"], ["Meta ad click", "yes"]]);
});

test("first touch: the lead endpoints accept only the first-touch keys, validated", () => {
  const lead = new FormData();
  for (const [k, v] of Object.entries({ name: "Test Person", email: "test@example.test", problem: "We retype every job into Xero by hand.", times: "any", timezone: "Australia/Perth", consent: "yes",
    utm_source: "google", utm_term: "ai help", gclid: "yes", ft_landing: "/pricing", ft_referrer: "www.google.com", ft_at: "2026-12-20", utm_extra: "x" })) lead.append(k, v);
  const valid = validateLead(lead);
  assert.ok(valid, "lead with first touch is valid");
  assert.equal(valid.campaign.utm_term, "ai help");
  assert.equal(valid.campaign.ft_referrer, "www.google.com");
  assert.equal("utm_extra" in valid.campaign, false);
  const callback = new FormData();
  for (const [k, v] of Object.entries({ kind: "callback", name: "Test Person", phone: "0412 345 678", problem: "Call me about quotes", consent: "yes", ft_landing: "/x?y", li_fat_id: "abc" })) callback.append(k, v);
  const cb = validateCallback(callback);
  assert.ok(cb);
  assert.equal(cb.campaign.ft_landing, "");
  assert.equal(cb.campaign.li_fat_id, "");
});

// ---------- 7d: every post has an area and a next step ----------
test("every blog post names an area and a known next step", () => {
  const posts = getAllPosts();
  assert.ok(posts.length >= 40);
  const problems = posts.map(postNextStepProblem).filter(Boolean);
  assert.deepEqual(problems, []);
  for (const post of posts) {
    const next = postNextStep(post);
    if (post.area && post.area !== "general") assert.match(next.heading, /^We build this: /);
  }
});

// ---------- 2 and 7b: areas ----------
test("eight areas in the spec order, each in the offer catalog", () => {
  assert.deepEqual(AREAS.map(a => a.key), ["enquiries", "quoting", "bookings", "invoicing", "customer-records", "reporting", "internal-knowledge", "customer-service"]);
  const catalog = areaOfferCatalog() as { itemListElement: unknown[] };
  assert.equal(catalog.itemListElement.length, 8);
});

// ---------- 7e: redirects and sitemap ----------
test("round 2 redirects are permanent 308s", () => {
  const config = readFileSync(join(root, "next.config.ts"), "utf8");
  for (const [from, to] of [
    ["/tools/readiness-quiz", "/tools/scorecard"], ["/services/websites", "/work"], ["/tools/discovery-question-bank", "/tools"],
    ["/tools/email-openers", "/tools"], ["/tools/lead-enrichment-script", "/tools"], ["/tools/routing-logic-builder", "/tools"],
  ]) {
    assert.ok(config.includes(`{ source: '${from}', destination: '${to}', permanent: true }`), `${from} -> ${to}`);
  }
  assert.ok("/tools/scorecard" in pageDates, "the scorecard is in the sitemap");
});
