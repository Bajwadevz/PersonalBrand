# Customer journey round: one story, one next step (5 December 2026)

Owner brief (5 Dec): the homepage paragraph was not needed; the site must tell one linked story; the message is not clear ("somewhere zero, somewhere something else"); every visitor needs a clear next step that the site captures. Also look at the markdown files sites publish for AI agents and how to check bot traffic.

Research (all in `docs/journey/research/`): messaging and story, frontend audit, inbound and retention, SEO guardrails, agent markdown and bot analytics.

## 1. Goals

1. **Five-second test.** A business owner landing on any page can say who it is for, what we do, what starting costs, and the one next step.
2. **One vocabulary.** One name per step, one price format, one button label, sitewide. Source of truth: `docs/journey/GLOSSARY.md`, enforced by `npm run check:copy`.
3. **One story on the homepage.** Promise, software, where work goes missing, what we set up, proof, how it works with prices, how we build, who you talk to, questions, close, links. No long paragraph in the hero. About 30% shorter.
4. **Every page ends with two choices.** The free 20-minute call, plus one "not ready yet" step matched to the page. Every capture confirms on screen and is measured with where it came from.
5. **No SEO loss.** Every item in the SEO guardrail checklist passes (`research/2026-12-05-seo-guardrails.md` section 4).
6. **Readable by agents, measurably.** Ship only what the agent-markdown research supports, with a 30-day measure.

## 2. Where "zero" came from

No page in the main journey says zero. The confusion is that step 1 to 3 is stated several ways: the homepage implies the audit is required, the pricing page says it is optional; step 1 has about nine names; support is written four ways; legacy pages still show old prices and demo sites advertise "$0". Fix: one story, one glossary, and retire or isolate legacy pages.

## 3. Decisions taken for this round (owner can reverse any)

| Question | Decision | Why |
| --- | --- | --- |
| Hero paragraph | Removed. The organisation sentence moves to the site footer, visible on every page, and stays in schema. | Owner asked; SEO wants it visible once; the footer keeps it visible without cluttering the story. |
| Is the audit required? | "Most clients start with the audit. If you can already show us the workflow and name the systems, we quote the build directly." | Matches the pricing page, which is the most specific source. |
| Step names | Free 20-minute call; AI Operations Audit (A$1,000 fixed price); Build (from A$3,500); Support (optional, from A$490 a month). | One name each. "AI implementation" stays as the service and URL for search; "AI readiness audit" stays in the audit page H1 (round 3). |
| Button | "Book a free 20-minute call" everywhere; "Ask us to call you" as the only alternative. | One label, one target. |
| Who runs the call | Shahzaib, as /contact and /about already say. | Already a site claim. |
| GST | Not stated yet. | Owner decision; nothing invented. |
| Defect window | Removed from the homepage until a number of days is defined. | Vague promise. |
| `/ai-implementation-os` | Left as it is (noindexed, unlinked). | Owner still deciding on the course. |

## 4. Work streams (each owned by one agent, separate files)

**A. Frontend engineer 1: homepage and site chrome.** `src/app/page.tsx`, `src/app/home.css`, `src/components/pages/home/*`, `src/components/motion/PinnedProblems.tsx`, `src/components/Agency.tsx` (CallLink, OfferPath, Closing), `Header.tsx`, `Footer.tsx`, `StickyCallback.tsx`, `Logo.tsx`, `src/lib/site-identity.ts` comment.

**B. Senior content writer: sitewide copy alignment.** Pricing, how-it-works, process components, audit page, `/ai-implementation`, about, the five city pages and `CityParts.tsx`, `solutions.ts`, `integrations.ts`, `case-studies.ts`, `/work`, posts that name the steps.

**C. Frontend engineer 2 with the retention specialist: inbound capture.** `/contact`, `ContactForm`, `CallbackForm`, `RequestReceived`, new `NotReady.tsx`, `InlineOptIn`, `/api/subscribe`, `funnel-events.ts`, calculator next steps, dead code (`/api/roi-lead`), `docs/inbound.md`.

**D. SEO specialist: agent-readable markdown and bot measurement.** Scope set by the research report.

**E. Me: glossary, copy checker, integration, tests, release.**

## 5. Outside the website (owner, not automated)

- Turn on an instant "we have your request" email (Formspree auto-response needs a paid plan) and decide the Kit plan for a monthly guide email. Never add form enquirers to Kit without a yes (Spam Act).
- Reply personally within one business day; use the stage names in `docs/inbound.md` in HubSpot.
- Decide GST wording, caller ID for call-backs, and review the privacy notice (HubSpot, Kit tags).
- Update off-site profiles (`docs/seo/offsite-round-3.md`) with the glossary wording so every description matches the site. LinkedIn stays out of this plan.

## 6. Alignment

- `docs/journey/GLOSSARY.md` is the single source; `check:copy` fails on retired names and price formats.
- The weekly content pipeline (`docs/seo/pipeline/BRIEF.md`) points writers at the glossary.
- Analytics: every button carries a `placement`, so leads can be traced to the page and section that produced them.

## 7. Testing and stress test

- Gates: `npm run check:copy`, `npm run lint`, unit tests, `npm run build`, dash grep, SEO checklist (links, H1, schema, sitemap unchanged), server HTML check with a GPTBot user agent.
- Browser journey test on a local production build, desktop and phone: five personas (tradie on a phone from a city page, clinic manager from a blog post, comparer on pricing, returning visitor ready to book, someone not ready). Each must reach one clear next step in three clicks or fewer, with every CTA label and target recorded.
- Journey map board for the stress test (Figma and Miro are not connected in this session; a Claude whiteboard is used instead).
- Final audit by a product manager agent against the goals above, then release.
