# Inbound system and retention journey for bajwaa.dev

Prepared 5 December 2026. Research and recommendations only: no site files were changed. Items marked **[Owner]** need the founder to act, pay for something or send an email personally. Items marked **[Dev]** are code changes for the next build session.

Offer ladder this document assumes: free 20-minute call, A$1,000 fixed-scope AI Operations Audit, implementation from A$3,500, optional support from A$490 a month. Booking stays a request-a-time form (no calendar link, by the owner's choice). No phone number is published. Traffic is dozens of visits a week, so nothing here depends on split tests.

---

## 1. What the inbound system is today

### Where each lead goes

| Capture point | Where it appears | Endpoint | Where the data goes | What the visitor sees | What email follows |
|---|---|---|---|---|---|
| Discovery request form (`src/components/ContactForm.tsx`) | `/contact#enquiry` | `POST /api/leads` (`src/app/api/leads/route.ts`) | Upstash Redis inbox if `LEAD_REDIS_REST_*` is set, then a Formspree notification to the owner. Otherwise Formspree only. If `HUBSPOT_ACCESS_TOKEN` is set, a HubSpot contact is upserted and a Note added after the response (`src/lib/crm-hubspot.ts`). | `RequestReceived.tsx`: "Your call request is in", chosen times echoed, three numbered next steps, a link to the A$1,000 audit page, the email fallback. Works without JavaScript via a 2-minute receipt cookie. | **None to the visitor.** The owner gets a Formspree notification and replies by hand. The page says "A person (not an automated sequence) reads your note" and the contact hero says "No sales sequence". |
| Call-back form (`src/components/CallbackForm.tsx`) | End of blog posts (`placement="blog"`), topic pages (`TopicPageView.tsx`), city pages; also `/contact` after a no-JS call-back submit | `POST /api/leads?kind=callback` | Same storage, Formspree and HubSpot path as above | "We'll call you back", target one business day (AEST/AWST) | **None to the visitor.** Email is optional on this form. |
| Sticky "Call back" button (`src/components/StickyCallback.tsx`) | Phones only, on pages that render the call-back form | Jumps to `#callback` | n/a | n/a | n/a |
| Inline email opt-in (`src/components/InlineOptIn.tsx`) | Bottom of `/tools/roi-calculator` and all eight noindexed legacy tools | `POST /api/subscribe` | Kit (ConvertKit v3) form `CONVERTKIT_FORM_ID`. The component sends `tags: ["blog-optin"]` but the route ignores `tags`, so every subscriber lands in one undifferentiated form. | "On its way. Check your inbox." | Whatever the Kit form is set to send. Nothing in the repo defines a welcome email or sequence. Copy still says "AI Implementation OS Insights", an old product name. |
| Waitlist forms (`WaitlistForm.tsx`, `KitFormButton.tsx`, `KitEmbedForm.tsx`) | `/ai-implementation-os` (noindexed) | `/api/subscribe` or Kit's embed script | Kit | "You're on the AI Operator List" / "50% founding access ($100)" | Kit form default. Legacy offer that no longer matches the ladder. |
| `/api/roi-lead` | Not referenced anywhere in `src` | Kit | n/a | Dead route. |
| Email link `shahzo@bajwaa.dev` | Every error state and confirmation | Owner inbox | n/a | Personal reply |

### The free tools

- Indexed and listed on `/tools`: `missed-call-calculator` (no capture and no next step after the result, only the hero `CallLink`) and `roi-calculator` (InlineOptIn under the result).
- Noindexed legacy tools (`readiness-quiz`, `stack-builder`, `workflow-finder`, `prompt-library`, `email-openers`, `discovery-question-bank`, `lead-enrichment-script`, `routing-logic-builder`) all end with InlineOptIn. The readiness quiz's "Automation Builder" result tells the visitor to "Book a discovery call" but its button reads "Join the Waitlist" and points to `/product`, which redirects to `/ai-implementation`.
- `roi-calculator` states "Most teams save 55% to 80% of the time..." with no source. That conflicts with the no-invented-numbers rule and should be sourced or removed.

### Is there nurture for people not ready to book?

No working nurture exists. The only "not ready" capture is the Kit opt-in on the ROI calculator and legacy tools, with stale copy, no source tagging and no defined follow-up. Blog posts, the audit page, pricing and city pages offer only "book a call" or "call me back". There is no checklist, guide or email series offered as a smaller step, even though a suitable asset already exists: `src/content/posts/ai-operations-audit-checklist-australia.md`.

### What is measured

Vercel Web Analytics pageviews plus custom events from `src/lib/funnel-events.ts` and `src/app/ClientAnalytics.tsx`:

- `cta_click {cta, page}` for any `[data-cta]` element or link to `/contact`; `callback_jump` and `callback_sticky` come from `StickyCallback.tsx` with `page_type`
- `booking_link_open {page}` (only fires if a calendar URL is ever configured)
- `lead_form_start`, `lead_form_submit_success`, `lead_form_submit_error {reason}`
- `callback_form_start`, `callback_form_submit_success`, `callback_form_submit_error {placement, reason}`

Not measured: tool use, opt-in starts or successes, clicks inside the confirmation panels, return visits, and everything after the form (reply time, call held, audit paid). The later stages live only in the CRM stage table in `docs/inbound.md`, kept by hand.

### Inconsistencies to fix

1. `docs/inbound.md` still says "A$750 audit" (flow diagram and CRM table). The site and offer say A$1,000. **[Dev]** update the doc.
2. The site's own post `speed-to-lead-2026-service-businesses.md` advises "An acknowledgement within minutes, by text or email, saying what happens next", but the site sends no acknowledgement email. The on-screen confirmation is good, but the visitor has nothing in their inbox. Gartner (June 2025, below) found buyers notice when a seller's website and its people say different things.
3. `src/app/privacy/page.tsx` names Vercel, Formspree, Upstash and Kit but not HubSpot. If the HubSpot token is live, the notice is incomplete. **[Owner]** review.
4. InlineOptIn has no express-consent wording or privacy link, only "No spam. Unsubscribe anytime."

---

## 2. Research (current evidence, with publisher and date)

Most published "conversion" numbers on this topic come from vendors selling the tool being measured. Where that is the case it is said below. Nothing here is a benchmark bajwaa.dev should promise to clients.

### Speed to lead

- **Harvard Business Review, March 2011** (Oldroyd, McElheran, Elkington, "The Short Life of Online Sales Leads"): an audit of 2,241 US companies sent each a web test lead. 37% responded within an hour; the average among companies that responded within 30 days was 42 hours. Firms that made contact within an hour were "nearly seven times as likely to qualify the lead" as those that waited an hour longer. Figures as reported by SmartCompany, July 2011. Old, US, but the original study.
- **RevenueHero, 20 March 2024** (vendor): demo-request forms on 1,000 B2B SaaS sites. 635 did not respond at all; average response among the 365 that did was 1 day, 5 hours and 17 minutes; 172 replied in under 2 minutes; 113 had a scheduler.
- **Invoca, B2C Buyer Experience Report 2026, released 9 June 2026** (vendor, US consumers, 693 respondents): 56% expect a response within one hour of submitting a form; 36% say they get one in that window.
- **No 2026 study** was found that measures what B2B buyers of a small agency expect after a contact form. The consumer figure is a proxy only.

What this means here: the owner's honest "one business day" human reply is fine for a considered A$1,000 purchase, but an **instant factual acknowledgement email** closes the gap between submit and reply at almost no cost, and it is what the site's own blog recommends.

### What buyers want to do without a person

- **Gartner press release, 25 June 2025**: 61% of B2B buyers prefer a rep-free buying experience (632 buyers, surveyed August to September 2024). For tasks such as judging whether a service fits their company, buyers prefer seller input. 69% reported inconsistencies between a seller's website and what its sellers told them.
- **Gartner press release, 9 March 2026**, reported by Digital Commerce 360 on 17 March 2026: 67% prefer a rep-free experience (646 buyers, August to September 2025); 45% used AI tools in a recent purchase; buyers who reach "value clarity" are twice as likely to report a high-quality purchase.
- **Gartner press release, 20 May 2026**: 69% of B2B buyers prefer to validate AI-generated insights with sales reps.

What this means here: most visitors will want to self-serve first (calculators, checklist, pricing on the page) and only talk when they need a fit judgement. The site should make the self-serve step obvious and make the 20-minute call clearly about fit, which the contact page already does.

### Confirmation and thank-you pages

Guidance from CXL ("Creating the perfect thank you page"), Chili Piper (B2B thank-you pages), the NSW Digital Service Toolkit ("Confirm and wrap up"), Opquast rule 85 and W3C WCAG technique G199 agrees on: confirm explicitly that it worked, say exactly what happens next and when, put the most important information first, and offer **one** relevant secondary action rather than several. No 2025 or 2026 survey data was found; these are practice guides. `RequestReceived.tsx` already does most of this. The gaps are an inbox copy and one prep instruction.

### Low-friction secondary offers

- **Calculators:** the only numbers found are vendor claims (Outgrow 2025 benchmark of interactive forms; a Brixon article citing a "B2B Benchmark Report 2025" that could not be located). Direction is consistent, size is not reliable. Use calculators because they help the visitor decide, not because of a benchmark.
- **Checklist versus short email course:** no independent head-to-head study was found (searched December 2026). Practitioner sources lean towards a checklist as the first, fastest step and a course as a slower relationship builder. With dozens of visits a week, start with the checklist that already exists and add a course only if the owner wants to pay for automation.
- **Email benchmark:** Omnisend's 2025 dataset (published in its email marketing benchmarks) reports welcome emails averaging a 35.53% open rate. Open rates are inflated by Apple Mail privacy features, as HubSpot notes, so treat it as rough.

### Returning visitors

- **Contentsquare, 2026 Digital Experience Benchmark, published 24 November 2026**: returning visitors converted at 2.9% versus 1.7% for new visitors (99 billion sessions, 6,500+ sites, Q4 2024 to Q4 2025, mostly retail, finance and travel). Different industry and scale, but it supports giving returning visitors a clear "pick up where you left off" step.

### Australian email rules (Spam Act 2003)

From business.gov.au ("Promoting your business by email or text messages") and the ACMA's "Avoid sending spam" guidance: commercial messages need consent (express consent must be recorded: who, when, how), must identify the sender with contact details, and need a working unsubscribe actioned within 5 working days. The ACMA lists adding people to marketing lists after a one-off enquiry or purchase as a common mistake. Consequence for this design: **never add form enquirers to Kit automatically.** The current code already keeps them separate; keep it that way. Not legal advice; the owner should read the ACMA page.

### Tool costs that shape the design (checked 5 December 2026)

- **Formspree** auto-response to the submitter is "Available on: Professional, Business plans" and needs a field named `email` (Formspree help centre). The discovery payload already includes `email`; the call-back email is optional, so call-back requests without an email get no copy.
- **Kit** pricing page: the free plan (up to 10,000 subscribers) does **not** include the visual automation builder or automated email sequences. Creator is listed at US$33 a month for 1,000 subscribers billed monthly. Broadcasts (one-off emails) are possible on free.

---

## 3. The journey by visitor stage

Principle: one founder, no automated sales sequence, one obvious next step per stage, and every automated email is factual. Personal emails carry the selling.

| Stage | Likely landing page | Single next step we offer | Capture point | What they get immediately | Follow-up (who, what, when) |
|---|---|---|---|---|---|
| **1. Just looking** | Blog posts, city pages, `/tools`, AI-assistant referrals | Use the matching calculator, or read the audit checklist. No email needed. | None required. Optional opt-in: "Email me new guides and calculators" | Calculator result on screen; checklist page | **[Owner]** At most one Kit broadcast a month when a new guide or calculator ships. No sequence. |
| **2. Comparing** | `/pricing`, `/ai-operations-audit`, `/how-it-works`, `/work/*`, "how to choose an agency" post | Request the free 20-minute call. Secondary, for "not yet": the audit checklist. | Discovery request form (`/contact`) | On-screen confirmation, plus new instant factual email copy | **[Owner]** Personal reply within one business day (AEST/AWST) |
| **3. Ready to talk** | `/contact` | Send the request (or the call-back form on content pages) | `/api/leads` | `RequestReceived` panel + email copy (new) | **[Owner]** Reply confirming one of their windows with a video link and a calendar invite. If the prospect does not answer, one nudge 2 business days later, then mark "No response" and stop. |
| **4. Booked** | Their inbox / calendar | Turn up with three facts: how often the task happens, roughly how long it takes, which tools it touches | Calendar invite | Invite with the four-point agenda from `/contact` pasted in | Calendar's own reminder. Nothing else. |
| **5. After the call** | Inbox; may revisit `/ai-operations-audit` | Fit: agree the audit scope in writing. Not a fit: a plain note on what to do instead. | Reply email | **[Owner]** Recap within one business day: what we heard, recommendation, audit boundary (one team, up to two workflows), invoice only once they say yes | One check-in after 7 days if silent, then stop. Ask in that email (not by default) whether they want the occasional guide; add to Kit only on a yes. |
| **6. After the audit** | Report and readout | Implementation quote (from A$3,500), or keep the plan and build it themselves | Readout meeting | Written report, maps, roadmap, first-build scope (as the audit page promises) | **[Owner]** Quote at the agreed time. Check-in 14 days after the readout: "Questions about the plan?" If they build it themselves, one more check-in at 60 days. |
| **7. Client** | Shared project channel / email | Go live, then decide on support | Handover | Handover note: what was built, how to request a change, who to contact | **[Owner]** Check 1 week after go-live; 30-day review using the measures the client chose at the audit; offer support from A$490 a month at handover, not before. Support clients get a short monthly summary email. |
| **8. Past client** | Inbox; occasionally the blog | The next workflow, or a referral | Reply email | n/a | **[Owner]** Personal check-in once a quarter at most. Ask permission for an anonymised case study. Ask for a referral only if they say the work helped. No incentives. |

### Retention on the site itself ("they have a clear thing to do next")

- **Every page ends with exactly two choices**: the call (primary) and one "not ready yet" step matched to the page (calculator on trades and receptionist pages, checklist on audit, pricing and general posts).
- **Returning visitors** (optional, phase 2): store only a date and a state in the visitor's own browser (`localStorage`), never personal data.
  - After a successful request: returning to `/contact` shows "You sent a request on 3 December. We aim to reply within one business day. Not heard back? Email shahzo@bajwaa.dev." above the form, instead of silently showing an empty form.
  - After a calculator: "Your last estimate is saved on this device. Bring it to a free 20-minute call."
  - **[Owner]** mention device storage in the privacy notice if this ships.

### Draft emails (plain, short, no dashes)

**Instant acknowledgement (automated, factual, via Formspree auto-response) [Owner sets up]**
> Subject: We have your call request
> Hi {name}, thanks for your request. This is an automatic copy so you know it arrived. Shahzaib reads every request and aims to reply within one business day (AEST/AWST) to confirm a time and send a video-call link. Before the call, jot down how often the task happens, roughly how long it takes and which tools it touches. Need to change something? Reply to this email. Bajwaa.dev, shahzo@bajwaa.dev

**Time confirmation [Owner, personal]**
> Thanks {name}. {Day, time, zone} works. The link is in the calendar invite. We'll spend 20 minutes on {task they named}. If it turns out AI is not worth it there, I'll say so.

**Post-call recap [Owner, personal]**
> Thanks for the time today. What I heard: {task, frequency, tools}. My view: {fit or not}. If you want the audit, it covers {team} and up to two workflows: {names}. It is A$1,000 fixed, paid by invoice before work starts, with any applicable tax confirmed first. Reply "go ahead" and I'll send the invoice.

**One nudge (stage 3 or 5) [Owner, personal]**
> Just checking this reached you. If now is not the right time, no problem; I won't follow up again unless you reply.

---

## 4. Concrete site changes

Priority order. File paths are relative to the repo root. Event names extend the existing `FunnelEvent` union in `src/lib/funnel-events.ts`, and wherever possible reuse `cta_click` with a new `data-cta` id instead of a new event, so the Vercel dashboard stays small.

### A. Confirmations

1. **[Owner]** Turn on Formspree auto-response (Professional plan) with the acknowledgement text above, from name "Bajwaa.dev". Test with a staging form.
2. **[Dev]** `src/components/inbound/RequestReceived.tsx`: once auto-response is live, add "A copy is on its way to your inbox. Not there in 10 minutes? Check spam or email us." Add one inline prep line (how often, how long, which tools). Keep the audit link as the only secondary link and give it `data-cta="confirmation-audit"`. Put the "change something" email link last.
3. **[Dev]** `src/components/CallbackForm.tsx` success state: say who will call and what to expect if the call is missed. **[Owner]** decides whether calls come from a withheld or visible number and whether a missed call is followed by a text or email; the copy must match.
4. **[Dev]** `docs/inbound.md`: replace the two "A$750" mentions with A$1,000 and add a line on the auto-response.

### B. A "not ready yet" path

5. **[Dev]** New `src/components/inbound/NotReady.tsx`: heading "Not ready to talk yet?", two links (a calculator and `/blog/ai-operations-audit-checklist-australia`), each with `data-cta="not-ready-calculator"` or `data-cta="not-ready-checklist"`, plus the optional opt-in below. Place it under the form in `src/app/contact/page.tsx`, at the end of `src/app/ai-operations-audit/page.tsx`, `src/app/pricing`, `src/app/blog/[slug]/page.tsx` (after `CallbackForm`) and `src/components/pages/topic/TopicPageView.tsx`.
6. **[Dev]** `src/app/tools/missed-call-calculator/MissedCallCalculator.tsx` (or its `page.tsx`): after the result, add "Bring this number to a free 20-minute call" (`data-cta="tool-result-call"`) and the checklist link. Fire `tool_used {tool: "missed-call"}` once per page view on the first valid change.
7. **[Dev]** `src/app/tools/roi-calculator/ROICalculatorClient.tsx`: same next-step block and `tool_used {tool: "roi"}`; remove or source the "55% to 80%" sentence.
8. **[Dev]** `src/app/tools/readiness-quiz/ReadinessQuizClient.tsx`: point the "Automation Builder" button at `/contact` with matching text, or retire the quiz. Low priority (noindexed).

### C. The email opt-in

9. **[Dev]** `src/components/InlineOptIn.tsx`: new copy, for example "Get new guides and calculators by email. About once a month, from Shahzaib. Unsubscribe any time." plus a privacy link; success text "Check your inbox to confirm." (if Kit double opt-in is on) instead of "On its way". Add a `placement` prop and fire `optin_start`, `optin_submit_success {placement}`, `optin_submit_error {placement, reason}`.
10. **[Dev]** `src/app/api/subscribe/route.ts`: accept `placement` and map it to a Kit tag id from an environment variable so the owner can see which page a subscriber came from. Check Kit's current API version before building (the route uses the v3 endpoint).
11. **[Dev]** Delete unused `src/app/api/roi-lead/route.ts`. Consider retiring `WaitlistForm.tsx`, `KitFormButton.tsx`, `KitEmbedForm.tsx` and the "50% founding access ($100)" copy with the noindexed `/ai-implementation-os` page. **[Owner]** confirm.
12. **[Owner]** Kit decision. Phase 1 (free plan): monthly-at-most broadcasts only. Phase 2 (Creator, listed at US$33 a month): a four-email course, "Find your first task to automate", one email every few days: (1) pick one recurring task, (2) measure how often and how long, (3) list the systems and who owns them, (4) decide: fix it yourself, get an audit, or leave it. Each email ends with the same two choices as the site.

### D. Returning visitors (phase 2)

13. **[Dev]** New `src/components/inbound/ResumeNotice.tsx` reading a `localStorage` key set by `ContactForm.tsx` on `saved` (date only) and by the calculators (inputs only). Event `return_resume_view {kind}` once per page view; clicks use `data-cta="resume-email"` or `"resume-call"`.
14. **[Owner]** Update `src/app/privacy/page.tsx` for HubSpot (if live), device storage (if shipped) and Kit tags.

### E. Measurement

New events (add to `FunnelEvent` in `src/lib/funnel-events.ts`): `tool_used`, `optin_start`, `optin_submit_success`, `optin_submit_error`, `return_resume_view`. New `cta_click` ids: `confirmation-audit`, `not-ready-calculator`, `not-ready-checklist`, `tool-result-call`, `resume-email`, `resume-call`.

**[Owner]** Weekly five-minute scorecard (a sheet or HubSpot free is enough). From Vercel: visitors, `cta_click`, `lead_form_start`, `lead_form_submit_success`, `callback_form_submit_success`, `tool_used`, `optin_submit_success`. From the inbox or CRM: requests received, time to first personal reply, calls held, audits proposed, audits paid, builds won, support clients. With this little traffic, read it as a list of people, not percentages.

**[Owner]** CRM: keep the stage table in `docs/inbound.md`; add "No response", "Opted in to guides" and "Past client" so stages 3, 5 and 8 have a home.

### What needs the owner (summary)

- Formspree Professional plan and the auto-response text
- Kit plan decision; any broadcasts or course emails
- HubSpot token and pipeline stages, if used
- Every personal email in the journey table, and the one-business-day reply
- Call-back caller ID and missed-call behaviour
- Privacy notice review

Sources: Harvard Business Review (March 2011) via SmartCompany (July 2011); RevenueHero (20 March 2024); Invoca press release via Marketing Dive (9 June 2026); Gartner press releases (25 June 2025, 9 March 2026, 20 May 2026) and Digital Commerce 360 (17 March 2026); CXL, Chili Piper, NSW Digital Service Toolkit, Opquast, W3C WCAG G199 (practice guides, undated or older); Omnisend email benchmarks (2025 data); HubSpot email benchmarks; Contentsquare 2026 Digital Experience Benchmark (24 November 2026); business.gov.au and ACMA spam guidance; Formspree help centre and Kit pricing page (both checked 5 December 2026).
