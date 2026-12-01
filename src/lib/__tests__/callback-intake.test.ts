import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { POST } from "../../app/api/leads/route";
import { cleanPhone } from "../discovery";
import { hubspotCallbackNoteBody } from "../crm-hubspot";
import { notificationPayload, validateCallback } from "../lead-intake";
import { extractFaq, faqJsonLd } from "../post-faq";

const originalFetch = globalThis.fetch;
const keys = ["LEAD_REDIS_REST_URL", "LEAD_REDIS_REST_TOKEN", "HUBSPOT_ACCESS_TOKEN"] as const;
const original = keys.map(key => process.env[key]);
beforeEach(() => { for (const key of keys) delete process.env[key]; });
afterEach(() => {
  globalThis.fetch = originalFetch;
  keys.forEach((key, index) => {
    if (original[index] !== undefined) process.env[key] = original[index]; else delete process.env[key];
  });
});

const base = { kind: "callback", name: "Example Contact", phone: "0412 345 678", problem: "We miss calls while we are on jobs.", consent: "yes" };
const form = (fields: Record<string, string> = {}) => {
  const data = new FormData();
  for (const [key, value] of Object.entries({ ...base, ...fields })) data.append(key, value);
  return data;
};

function submit(visitor: string, fields: Record<string, string> = {}, headers: Record<string, string> = {}, path = "/api/leads?kind=callback") {
  // Each visitor sends a different note, so the in-memory duplicate guard only joins what a test means to join.
  const body = new URLSearchParams({ ...base, problem: `${base.problem} (${visitor})`, ...fields });
  return POST(new Request(`https://example.test${path}`, { method: "POST", body,
    headers: { origin: "https://example.test", "x-vercel-forwarded-for": visitor, ...headers },
  }));
}

test("phone numbers: Australian and international formats pass, anything else is rejected", () => {
  for (const phone of ["0412 345 678", "0412345678", "(08) 9123 4567", "08-9123-4567", "9123 4567", "1300 123 456", "+61 412 345 678", "61 412 345 678", "+44 20 7946 0000", "+1 (415) 555-0100"]) {
    assert.ok(cleanPhone(phone), phone);
  }
  for (const phone of ["", "12345", "0412 345", "phone me", "0412 345 678 ext 2", "+123", "+1234567890123456", "412 345 678 9", "0412.345.678.999"]) {
    assert.equal(cleanPhone(phone), "", phone);
  }
  assert.equal(cleanPhone("  0412   345 678 "), "0412 345 678");
});

test("call-back validation needs name, phone, a 10 to 300 character need and consent, and nothing from the long form", () => {
  const lead = validateCallback(form({ email: "Someone@Example.test", utm_source: "google" }));
  assert.ok(lead);
  assert.equal(lead.kind, "callback");
  assert.equal(lead.email, "someone@example.test");
  assert.equal(lead.campaign.utm_source, "google");
  assert.equal(lead.consent, "callback-v1");
  assert.equal("company" in lead || "preferredTimes" in lead || "timezone" in lead || "teamSize" in lead, false);
  assert.ok(validateCallback(form()), "email is optional");
  assert.equal(validateCallback(form({ problem: "  Too   much\n admin work " }))?.problem, "Too much admin work");
  const rejected: Record<string, string>[] = [
    { kind: "" }, { name: "" }, { name: "x".repeat(101) }, { phone: "" }, { phone: "12345" }, { problem: "short" },
    { problem: "x".repeat(301) }, { email: "broken" }, { consent: "" }, { fax: "filled" },
  ];
  for (const fields of rejected) assert.equal(validateCallback(form(fields)), null, JSON.stringify(fields).slice(0, 60));
});

test("a call-back is delivered once, labelled as a call-back request with the phone number", async () => {
  const bodies: Record<string, unknown>[] = [];
  globalThis.fetch = async (_input, init) => { bodies.push(JSON.parse(String(init?.body))); return Response.json({ ok: true }); };
  const results = await Promise.all([submit("cb-once"), submit("cb-once", { phone: "0412345678" })]);
  assert.deepEqual((await Promise.all(results.map(r => r.json()))).map(r => r.state).sort(), ["duplicate", "saved"]);
  assert.equal(bodies.length, 1);
  const [payload] = bodies;
  assert.equal(payload.subject, "Call-back request: Example Contact, 0412 345 678");
  assert.equal(payload._subject, payload.subject);
  assert.equal(payload.request, "Call-back request");
  assert.equal(payload.phone, "0412 345 678");
  assert.equal(payload.helpWith, `${base.problem} (cb-once)`);
  assert.equal("email" in payload, false, "an empty email is left out so it is not used as a reply-to");
  assert.equal("preferredTimes" in payload || "company" in payload, false);
});

test("call-backs get the same origin, size, honeypot and rate limits as the long form", async () => {
  globalThis.fetch = async () => { throw new Error("unexpected network call"); };
  assert.equal((await submit("cb-invalid", {}, { origin: "https://elsewhere.test" })).status, 403);
  assert.equal((await submit("cb-invalid", { problem: "x".repeat(20000) })).status, 413);
  assert.equal((await submit("cb-invalid", { fax: "filled" })).status, 422);
  assert.equal((await submit("cb-invalid", { phone: "not a phone" })).status, 422);
  // kind in the body is enough, without the query string.
  assert.equal((await submit("cb-invalid", { consent: "" }, {}, "/api/leads")).status, 422);
  globalThis.fetch = async () => Response.json({ ok: true });
  for (let i = 0; i < 10; i++) assert.equal((await submit("cb-busy", { problem: `Request number ${i} about missed calls.` })).status, 200);
  assert.equal((await submit("cb-busy", { problem: "One request too many this time." })).status, 429);
});

test("no-JavaScript call-backs return to the call-back panel on /contact without a call-times cookie", async () => {
  globalThis.fetch = async () => Response.json({ ok: true });
  const response = await submit("cb-native", {}, { accept: "text/html" });
  assert.equal(response.status, 303);
  assert.equal(response.headers.get("location"), "/contact?status=saved&request=callback#callback");
  const cookies = response.headers.get("set-cookie") ?? "";
  assert.match(cookies, /discovery-receipt=saved/);
  assert.doesNotMatch(cookies, /discovery-request=/);
  const rejected = await submit("cb-native", { phone: "" }, { accept: "text/html" });
  assert.equal(rejected.headers.get("location"), "/contact?status=invalid&request=callback#callback");
});

test("durable intake stores call-backs in the shared inbox under a phone-number key", async () => {
  process.env.LEAD_REDIS_REST_URL = "https://storage.example.test";
  process.env.LEAD_REDIS_REST_TOKEN = "fictional-token";
  let command: unknown[] = [];
  const destinations: string[] = [];
  globalThis.fetch = async (input, init) => {
    destinations.push(new URL(String(input)).hostname);
    if (String(input).includes("storage.example.test")) { command = JSON.parse(String(init?.body)); return Response.json({ result: "saved" }); }
    return Response.json({ ok: true });
  };
  assert.equal((await (await submit("cb-durable")).json()).state, "saved");
  assert.deepEqual(destinations, ["storage.example.test", "formspree.io"]);
  assert.match(String(command[3]), /^discovery:v1:limit:/);
  assert.match(String(command[4]), /^discovery:v1:callback:[0-9a-f]{64}$/);
  assert.equal(command[5], "discovery:v1:inbox");
  const stored = JSON.parse(String(command[7]));
  assert.equal(stored.kind, "callback");
  assert.equal(stored.phone, "0412 345 678");
  assert.ok(stored.receivedAt);
});

test("HubSpot: a call-back without email creates a contact with the phone; with email it upserts", async () => {
  process.env.HUBSPOT_ACCESS_TOKEN = "fictional-hubspot-token";
  const calls: { path: string; body: Record<string, unknown> }[] = [];
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    if (url.includes("formspree")) return Response.json({ ok: true });
    calls.push({ path: new URL(url).pathname, body: JSON.parse(String(init?.body)) });
    if (url.endsWith("/batch/upsert")) return Response.json({ results: [{ id: "101" }] });
    return Response.json({ id: url.endsWith("/contacts") ? "102" : "note-1" });
  };
  assert.equal((await (await submit("cb-crm")).json()).state, "saved");
  assert.deepEqual(calls.map(call => call.path), ["/crm/v3/objects/contacts", "/crm/v3/objects/notes"]);
  assert.deepEqual(calls[0].body, { properties: { firstname: "Example", lastname: "Contact", phone: "0412 345 678" } });
  calls.length = 0;
  assert.equal((await (await submit("cb-crm-email", { email: "contact@example.test" })).json()).state, "saved");
  assert.deepEqual(calls.map(call => call.path), ["/crm/v3/objects/contacts/batch/upsert", "/crm/v3/objects/notes"]);
  assert.deepEqual(calls[0].body, { inputs: [{ idProperty: "email", id: "contact@example.test",
    properties: { email: "contact@example.test", firstname: "Example", lastname: "Contact", phone: "0412 345 678" } }] });
});

test("call-back notes and notifications say it is a call-back and lead with the phone number", () => {
  const lead = validateCallback(form({ problem: "Quotes <script> get lost" }));
  assert.ok(lead);
  const note = hubspotCallbackNoteBody(lead, new Date("2026-12-01T00:00:00Z"));
  assert.match(note, /^<p><strong>Call-back request \(website\)<\/strong><\/p>/);
  assert.match(note, /<li><strong>Phone:<\/strong> 0412 345 678<\/li>/);
  assert.match(note, /&lt;script&gt;/);
  assert.equal(notificationPayload(lead).callRequest, "Call back on 0412 345 678");
});

test("FAQ extraction reads the questions section only, as plain text", () => {
  const markdown = [
    "Intro paragraph.", "", "## How it works", "", "### Not a question", "Body.", "",
    "## Questions people ask", "", "### Do I need a [CRM](/solutions/crm)?", "",
    "Usually **not**. See the [guide](https://example.test/a_(b)) for `details`.", "", "A second paragraph.", "",
    "### Can it run in Australia?", "", "- Yes, on a server in Sydney.", "",
    "```", "### not a heading", "```", "",
    "### Empty question", "", "## Sources", "", "### Also not a question", "Body.",
  ].join("\n");
  assert.deepEqual(extractFaq(markdown), [
    { question: "Do I need a CRM?", answer: "Usually not. See the guide for details. A second paragraph." },
    { question: "Can it run in Australia?", answer: "Yes, on a server in Sydney." },
  ]);
  assert.deepEqual(extractFaq("## Something else\n\n### Q?\nA."), []);
  assert.equal(faqJsonLd("https://bajwaa.dev/blog/x", []), null);
  const ld = faqJsonLd("https://bajwaa.dev/blog/x", [{ question: "Q?", answer: "A." }]);
  assert.deepEqual(ld?.mainEntity, [{ "@type": "Question", name: "Q?", acceptedAnswer: { "@type": "Answer", text: "A." } }]);
});
