import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import pageDates from "../../content/page-dates.json";
import { PERSON_SAME_AS, ORGANISATION_SAME_AS, SOCIAL_LINKS } from "../site-identity";
import { offerSchema } from "../offers";

const root = join(__dirname, "..", "..", "..");
const dates = pageDates as Record<string, { priority: number; files: string[]; date: string }>;

test("every fixed sitemap page has a real ISO date and existing source files", () => {
  const today = new Date().toLocaleDateString("en-CA");
  for (const [route, entry] of Object.entries(dates)) {
    assert.match(entry.date, /^\d{4}-\d{2}-\d{2}$/, `${route} has no date; run npm run page-dates`);
    assert.ok(entry.date <= today, `${route} is dated in the future`);
    assert.ok(entry.files.length > 0, `${route} lists no source files`);
    for (const file of entry.files) assert.ok(existsSync(join(root, file)), `${route}: missing ${file}`);
  }
});

test("redirected pages stay out of the sitemap", () => {
  for (const route of ["/ai-implementation-os", "/demo", "/services/system-care", "/workflows"]) {
    assert.equal(route in dates, false, route);
  }
});

test("the overhaul redirects are permanent and point where the plan says", () => {
  const config = readFileSync(join(root, "next.config.ts"), "utf8");
  const expected: [string, string][] = [
    ["/ai-implementation-os", "/community"],
    ["/demo", "/work"],
    ["/services/system-care", "/how-it-works#support"],
  ];
  for (const [from, to] of expected) {
    assert.ok(config.includes(`{ source: '${from}', destination: '${to}', permanent: true }`), `${from} -> ${to}`);
  }
});

test("no bajwaa.dev schema links to the founder's LinkedIn", () => {
  assert.equal(PERSON_SAME_AS.includes(SOCIAL_LINKS.linkedin), false);
  assert.equal(ORGANISATION_SAME_AS.includes(SOCIAL_LINKS.linkedin), false);
});

test("schema offers match the glossary prices", () => {
  assert.equal(offerSchema.call.price, "0");
  assert.equal(offerSchema.setup.price, "3500");
  assert.equal(offerSchema.run.priceSpecification.price, "490");
  assert.equal(offerSchema.audit.price, "1000");
  assert.equal(offerSchema.build.priceSpecification.minPrice, "3500");
  assert.equal(offerSchema.support.priceSpecification.minPrice, "490");
  assert.equal(offerSchema.community.priceSpecification.price, "29");
  for (const offer of Object.values(offerSchema)) {
    const currency = "priceCurrency" in offer ? offer.priceCurrency : offer.priceSpecification.priceCurrency;
    assert.equal(currency, "AUD");
  }
});

test("the core offer keeps its limits and its four steps", async () => {
  const offers = await import("../offers");
  assert.match(offers.OFFER_LIMITS, /do not promise customer replies, jobs won or revenue/);
  assert.match(offers.CLAUDE_NOTE, /not affiliated with or endorsed by Anthropic/);
  assert.equal(/claude/i.test(offers.OFFER_NAME), false, "no vendor in the offer name");
  const agency = readFileSync(join(root, "src/components/Agency.tsx"), "utf8");
  for (const price of ['price: "Free"', 'price: "A$3,500"', 'price: "Included"', 'price: "A$490 a month"']) assert.ok(agency.includes(price), price);
});
