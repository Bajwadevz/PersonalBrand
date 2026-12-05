# bajwaa.dev messaging and story: one journey, one name per step, one next step

Date: 5 December 2026
Scope: homepage (`src/app/page.tsx` and every component it imports), header, footer, site chrome, and the journey pages `/pricing`, `/how-it-works`, `/ai-operations-audit`, `/contact`, `/about`, `/work`, `/services/*`, `/ai-implementation` and `/solutions/ai-receptionist`. Live homepage fetched on 5 December 2026; the rendered order matches the source.
Status: research and copy only. No site file was changed.

---

## 1. What the owner is reacting to, in one paragraph

A business owner lands on the homepage and reads a 60-word identity paragraph (`ORGANISATION_SENTENCE`) instead of a promise. Then the page jumps between unrelated ideas: a system diagram, a tools marquee, four "walls", three service cards that do not match the three services named in the hero paragraph, a before and after table, case studies, six trust cards, three paragraphs of links, three blog cards, seven FAQs and a closing band. The same first step is called five things (discovery call, free call, fit call, 20-minute call, call back). The audit is described as compulsory on the homepage and optional on the pricing page. The business calls itself an agency, a consultant, a consultancy, a practice and "your build team", while /about speaks as "I". There are nine different CTA labels on the homepage and contact page. Nothing is wrong on its own. Together it reads as unclear, and a careful owner reads unclear as "hiding something".

## 2. Where "zero" comes from

The literal words "zero" and "$0" do not appear on the homepage or any core journey page (checked in source and on the live render). Three things are the most likely cause of the "somewhere zero, somewhere something else" feeling:

1. **The price of the first step is stated three different ways.** The homepage says the first step is free (`src/components/Agency.tsx:23`, `src/app/page.tsx:26`), then says "Every engagement starts the same way: a free 20-minute call, then a fixed-scope A$1,000 audit before any build is quoted" (`src/components/pages/home/BeforeAfter.tsx:31`). The pricing page says the opposite: "The audit is optional. If you can already show us the workflow and name the systems, we can quote the build directly" (`src/content/pages/pricing.ts:30`, repeated at `:105`, and "A$1,000 fixed, optional" at `src/content/pages/solutions.ts:379` and `src/content/pages/integrations.ts:542`). So an owner reads "free", then "you must pay A$1,000 first", then "you don't have to". That is the zero versus something else.
2. **Old offers with other prices are still live.** `src/lib/commercialConfig.ts` holds a second price list (a "Lead Flow & Website Audit" at $500 with a 50% "founding" rate of $250, credited to a build within 14 days, line 37 to 49; builds from $750; "System Care" at $500 a month, line 281; a 30-day course at $100 to $200, line 321). It still renders on `/ai-implementation-os` (noindexed but live) and in `src/components/sections/WorkWithMe.tsx`. `/services/websites` is also live (noindexed) and links into fictional demo sites that show "$0 trip fee" (`src/app/demos/plumbing/Client.tsx:36`), "$0 overtime" (`src/app/demos/hvac/Client.tsx:26`) and "$0 down, 0% for 18 months" (`src/app/demos/hvac/Client.tsx:329`). Anyone who finds these sees a different business with different prices.
3. **The worked example goes below zero.** The air conditioning case study shows a cautious case that "loses about A$300 a month" (`src/lib/case-studies.ts:87`), "A$307 short" and "Does not pay back" (`:100` to `:101`), quoted again on `/solutions/ai-receptionist`. This is honest and should stay, but two different figures (A$300 and A$307) for the same thing, next to an A$1,205 headline, make the numbers feel loose.

Smaller "free" and "$0" mentions that add noise: "free sync" in the homepage software paragraph (`src/app/page.tsx:101`), "$0/month (free only)" in the stack builder (`src/app/tools/stack-builder/StackBuilderClient.tsx:30`), "$0, must be free" in the readiness quiz (`src/app/tools/readiness-quiz/ReadinessQuizClient.tsx:72`), "zero delay" in `src/lib/commercialConfig.ts:160`.

**Fix:** state one rule everywhere: "The call is free. The A$1,000 audit is where most clients start. If you can already show us the workflow and name the systems, we quote the build directly." Retire or redirect every page that renders `commercialConfig` prices.

---

## 3. Every messaging inconsistency, with file and line

### 3.1 Prices and whether the audit is required

| # | What conflicts | Where |
|---|---|---|
| P1 | Audit required before any build | `src/components/pages/home/BeforeAfter.tsx:31`; `src/components/pages/process/ProcessTimeline.tsx:42` ("Fixed quote after the audit"); `src/app/ai-implementation/page.tsx:112` ("After the audit, we quote a fixed price"); `src/app/ai-implementation/page.tsx:115` ("Why we start with an audit"); `src/app/how-it-works/page.tsx:79` |
| P2 | Audit optional | `src/content/pages/pricing.ts:30`, `:105`; `src/content/pages/solutions.ts:379`; `src/content/pages/integrations.ts:542` |
| P3 | Legacy price list still rendering: $250 / $500 audit, builds from $750, "System Care" $250 to $500 a month, 14-day audit credit | `src/lib/commercialConfig.ts:25` to `:326`; rendered by `src/app/ai-implementation-os/page.tsx:5`, `src/components/sections/WorkWithMe.tsx:115`, `:155`; `src/app/work-with-me/page.tsx:61`, `:188` (route redirects, but file and config remain) |
| P4 | Support price written three ways: "A$490/mo", "A$490/month", "A$490 a month" | `src/components/Agency.tsx:26`; `src/app/how-it-works/page.tsx:94`, `:97`; `src/content/pages/pricing.ts:9` |
| P5 | Audit price written as "A$1,000", "A$1,000 fixed", "fixed-price A$1,000", "A$1,000 fixed-scope", "A$1,000 fixed, optional" | `src/components/Agency.tsx:24`; `src/content/pages/pricing.ts:26`; `src/app/ai-operations-audit/page.tsx:10`, `:13`; `src/content/pages/solutions.ts:379` |
| P6 | GST never stated. "Any applicable tax is confirmed before invoicing" leaves an owner unsure whether A$1,000 means A$1,000 or A$1,100 | `src/app/ai-operations-audit/page.tsx:17`, `:71`, `:108`; `src/app/how-it-works/page.tsx:79`; `src/app/ai-implementation/page.tsx:112` |
| P7 | Worked example loss stated as "about A$300" and "A$307" | `src/lib/case-studies.ts:87`, `:100`; `src/content/pages/solutions.ts` (When it pays section) |
| P8 | Pricing is not in the main navigation, only the footer | `src/components/Header.tsx:8` to `:14`; `src/components/Footer.tsx:7` |

### 3.2 Names for the same step

| Step | Names in use | Where |
|---|---|---|
| Step 1 | "Free Discovery Call" | `src/components/Agency.tsx:11`, `src/components/Header.tsx:53` |
| | "free discovery call" | `src/app/page.tsx:76`, `src/app/ai-implementation-perth/page.tsx:27` |
| | "free call" | `src/app/page.tsx:26`, `:128`; `src/components/motion/PinnedProblems.tsx:56`; `src/app/about/page.tsx:139`; city pages (Sydney `:166`, Brisbane `:179`, Adelaide `:180`); `src/content/pages/solutions.ts:213`, `:221`, `:378` |
| | "Free 20-minute fit call" | `src/app/ai-operations-audit/page.tsx:60` |
| | "20-min discovery call" | `src/components/Agency.tsx:23` |
| | "Discover" | `src/components/pages/process/ProcessTimeline.tsx:19`, `EngagementGantt.tsx:7` |
| | "Discovery call with us" | `src/content/pages/integrations.ts:541` |
| | "Book a Free 20-Minute AI Discovery Call" | `src/app/contact/page.tsx:13` |
| | "Request your free 20-minute call", "Request my call", "Book your call", "Request a call time" | `src/components/ContactForm.tsx:72`, `:111`; `src/app/contact/page.tsx:44` |
| | "Call me back", "Request a call back", "Call back", "Rather we call you?" | `src/components/CallbackForm.tsx:78`, `:101`; `src/components/StickyCallback.tsx:31` to `:33`, `:71` |
| Step 2 | "AI Operations Audit" | `src/app/ai-operations-audit/page.tsx:11`; `src/content/pages/pricing.ts:26` |
| | "AI Readiness & Operations Audit" (page title) | `src/app/ai-operations-audit/page.tsx:9` |
| | "AI readiness audit" (H1) | `src/app/ai-operations-audit/page.tsx:12` |
| | "Fixed-scope audit", "paid audit", "the audit" | `src/components/Agency.tsx:24`; `src/app/page.tsx:26` |
| | "AI audit" | `src/content/pages/pricing.ts:104` |
| | "Operations audit" (footer) | `src/components/Footer.tsx:7` |
| | Deliverable called "roadmap", "written plan", "implementation plan", "30/60/90-day roadmap", "30, 60 and 90-day plan" | `src/app/ai-operations-audit/page.tsx:13`, `:25`, `:55`; `src/content/pages/pricing.ts:26`; `src/components/pages/process/ProcessTimeline.tsx:35` |
| Step 3 | "Implementation", "Implement", "Build", "Build and connect", "Implementation proposal", "AI implementation" | `src/content/pages/pricing.ts:27`; `ProcessTimeline.tsx:40`; `src/components/Agency.tsx:25`; `src/content/pages/solutions.ts:380`; `src/app/how-it-works/page.tsx:16`, `:17` |
| Step 4 | "Support", "Optional support", "monthly AI support retainer", "System Care" (legacy) | `src/content/pages/pricing.ts:28`, `:112`; `src/app/how-it-works/page.tsx:93`; `src/lib/commercialConfig.ts:281` |

### 3.3 Timings that disagree

| What | Says | Where |
|---|---|---|
| Audit length | "About 1 to 2 weeks" and "~1 to 2 wks" | `src/app/how-it-works/page.tsx:15`; `src/components/pages/process/EngagementGantt.tsx:8` |
| | "Target five business days" | `src/content/pages/pricing.ts:26`, `:117`; `src/app/ai-operations-audit/page.tsx:72`, `:108`; `ProcessTimeline.tsx:31` |
| Build length | "About 2 to 5 weeks" | `src/app/how-it-works/page.tsx:17` |
| | "About 2 to 6 weeks" | `src/content/pages/pricing.ts:27`; `EngagementGantt.tsx:9`; `src/components/pages/city/CityParts.tsx:73` |
| | "10 working days" (blog title linked from the AI receptionist page) | `src/content/pages/solutions.ts` (trades section, link to `/blog/ai-lead-response-service-businesses-10-day-build`) |
| First call | "Usually bookable within a week" | `src/app/how-it-works/page.tsx:14` |
| | "We aim to reply within one business day" | `src/app/contact/page.tsx:67` |
| Steps count | "Four steps" heading above a six-row timeline | `src/app/how-it-works/page.tsx:48` against `:13` to `:20` |

### 3.4 Who is speaking: "we" versus "I", agency versus consultant

| What | Where |
|---|---|
| "AI automation agency" | `src/app/page.tsx:16`, `:62`; `src/lib/site-identity.ts:12`, `:15` |
| "We act as your AI consultant and your build team" (implies a team) | `src/app/page.tsx:65`; `src/app/ai-implementation/page.tsx:13` |
| "AI consultant and implementation services" | `src/app/ai-implementation/page.tsx:9`, `:12`, `:79` |
| "small AI automation agency and consultancy" | `src/app/ai-implementation-melbourne/page.tsx:86` |
| "AI automation and consulting practice" | `src/app/ai-implementation-perth/page.tsx:150` |
| "AI consultant and automation agency" | `src/app/ai-implementation-sydney/page.tsx:11`, `:85`; `src/app/ai-implementation-adelaide/page.tsx:12`, `:95` |
| "AI implementation for Australian businesses" (footer tagline, site title) | `src/components/Footer.tsx:27`; `src/app/layout.tsx:38`, `:41` |
| First person "I", "me", "without me" | `src/app/about/page.tsx:24`, `:25`, `:32`, `:33`, `:119`, `:124`, `:145` |
| "with the person who would do the work" | `src/app/contact/page.tsx:42` |
| "Bajwaa Dev" and "Bajwa Dev" instead of "bajwaa.dev" | `src/components/Logo.tsx:9`, `:13`; `src/components/About.tsx:7`; `src/app/services/*/page.tsx` metadata (redirected routes) |

### 3.5 Audience

| What | Where |
|---|---|
| "Australian SMEs" | `src/app/page.tsx:16` (meta title) |
| "Australian small businesses" | `src/app/page.tsx:16` (meta description) |
| "Australian businesses with 5 to 50 staff" | `src/lib/site-identity.ts:12`; `src/app/ai-operations-audit/page.tsx:113` |
| "Most growing businesses" | `src/components/motion/PinnedProblems.tsx:53` |
| "Australian teams" | `src/app/about/page.tsx:25` |
| Case studies shown on /work include "B2B SaaS sales team, US mid-market", "15 sales reps", "three-person sales team" | `src/lib/case-studies.ts:190`, `:220`, `:250` |
| Contact form team sizes "2 to 10", "11 to 50", "51 to 200", "201+" do not map to 5 to 50 | `src/lib/discovery.ts:2` |
| Tools strip lists Salesforce, Gmail, Outlook, Make, Zapier but not simPRO, Cliniko; the identity sentence names ServiceM8, simPRO, Xero, MYOB, HubSpot, Cliniko | `src/components/pages/home/ToolsStrip.tsx:1` against `src/lib/site-identity.ts:12` |
| The three services in the hero paragraph (AI receptionists, enquiry follow-up, admin automation) are not the three homepage service cards (Admin and operations, CRM and customer workflows, Connected business systems) | `src/lib/site-identity.ts:12` against `src/app/page.tsx:17` to `:21` |

### 3.6 Calls to action that point to different places or name different steps

Homepage and contact page together carry these labels for what is one action:

1. "Book a Free Discovery Call" (`src/components/Header.tsx:53`, `src/components/Agency.tsx:11`), to `/contact#book`
2. "Recognise one? Talk it through on a free call" (`src/components/motion/PinnedProblems.tsx:56`)
3. "Not sure which fits? Bring it to a free discovery call" (`src/app/page.tsx:76`)
4. "Ask it on the free call" (`src/app/page.tsx:128`)
5. "Book your call" or "Request a call time" (`src/app/contact/page.tsx:44`), to `#enquiry`
6. "Open the booking calendar" (`src/components/inbound/BookingOptions.tsx:12`)
7. "Request my call" (`src/components/ContactForm.tsx:111`)
8. "Call me back" / "Request a call back" / "Call back" (`src/components/CallbackForm.tsx:101`, `src/components/StickyCallback.tsx:33`, `:71`)
9. "Get in touch" to `/contact` without `#book` (`src/components/Footer.tsx:36`)

Other CTA problems:

- "See how it works ↓" in the hero jumps to `#how-engagements-work` (`src/app/page.tsx:66`), which is the before and after example band, not the process (`src/components/pages/home/BeforeAfter.tsx:13`).
- "Start with the A$1,000 audit" (`src/app/how-it-works/page.tsx:112`) sends people to the audit page, which has no way to start an audit. Its only button is the free call. A dead end that looks like a buy button.
- Three different "learn more" labels go to `/how-it-works` from one homepage: "See how it works" (`BeforeAfter.tsx:32`), "See the delivery process" (`src/app/page.tsx` trust section), and the hero link.
- `/work` and `/about` call the same Loom video "Watch the implementation walkthrough" (`src/app/about/page.tsx:132`, `src/app/ai-operations-audit/page.tsx:40`) while `/work` calls it "Recorded walkthrough" of a "lead-response and booking system built earlier" (`src/app/work/page.tsx:133`, `:135`). An owner clicking "Watch the implementation walkthrough" lands at the top of a long page.

### 3.7 Claims a skeptical owner would doubt

| Claim | Why it is doubted | Where |
|---|---|---|
| "Your business, without the busywork." | Vague and total. Says nothing about what changes on Monday. | `src/app/page.tsx:62` |
| "We act as your AI consultant and your build team" | Reads as a team. /about and /contact say you deal with the founder. | `src/app/page.tsx:65` |
| "Most growing businesses hit the same four walls" | No source. | `src/components/motion/PinnedProblems.tsx:53` |
| "We ... hand over the accounts" versus "accounts your business owns from day one" versus "wherever possible" | Three levels of certainty about the same promise. | `PinnedProblems.tsx:10`; `src/content/pages/pricing.ts:97`, `:109`; `src/app/page.tsx` trust item "Your accounts, your system" |
| Handover: "playbooks and documentation" versus "a written map and a recorded walkthrough" versus "documentation and a handover session" | Three different deliverables for the same step. | `src/app/page.tsx` trust item "Your team, trained to run it"; `src/app/about/page.tsx:32`; `src/content/pages/pricing.ts:27` |
| "A defect window after launch" | The window is never defined. Elsewhere defects are "fixed before sign-off". | `src/app/page.tsx` trust item "Clear support boundaries"; `src/app/ai-implementation/page.tsx:54` |
| "One workflow, measured before and after" | No homepage case study shows a before and after measure. | `src/app/about/page.tsx:29` |
| "Work for businesses like yours." with no client names and no figures | Fair, but it needs one honest line saying why. | `src/app/page.tsx:80` to `:81` |
| "Free · 20 minutes · No sales sequence" | Good and true to the form, keep it, but it sits only on /contact. | `src/app/contact/page.tsx:45` |
| Hero map node "Reports: Answers, not spreadsheets" | Slogan, not a deliverable. | `src/components/pages/home/HeroSystemMap.tsx:20` |
| `/work` legend hard-codes "3 builds" for demos | Will drift. | `src/app/work/page.tsx:20` |

---

## 4. The one story

The story is the customer's journey through the client's business, and bajwaa.dev's own journey with the owner follows the same four beats. A customer rings, fills in a form or sends a message. That enquiry needs a fast reply, a quote, a follow-up and then a job and an invoice. Work goes missing at each handoff. We set up the system that carries the enquiry from first contact to invoice, in the software the owner already pays for, and we train the team to run it. The owner's own path with us is just as plain: a free call, a fixed-price audit, a build, optional support.

### 4.1 Message hierarchy

1. **One-line promise.** We set up AI that answers your enquiries, follows up your quotes and cuts the double entry, inside the software you already use.
2. **Who it is for.** Australian businesses with 5 to 50 staff, mostly trades and clinics, that run on ServiceM8, simPRO, Xero, MYOB, HubSpot or Cliniko.
3. **The problem, in their words.** These are the situations owners describe, written as headings, not as quotes from anyone:
   - "I'm on a roof and the phone rings out."
   - "The quote went out. Nobody chased it."
   - "We type the same job into three systems."
   - "We tried an AI tool. Nobody uses it."
4. **What we do.** Three things:
   - AI receptionist: answers calls you cannot take, or texts back the ones you miss, and turns them into booking requests.
   - Enquiry follow-up: every enquiry and quote gets an owner, a next step and a follow-up that stops when the customer replies.
   - Admin automation: details entered once, carried from enquiry to job to invoice.
5. **Proof.** Three client builds: an air conditioning business, a construction business and a clinic. What we built and what changed, in words. Client names are not published. Where a client has not shared figures, we do not show any.
6. **How it works, four steps, with prices.**
   1. Free 20-minute call. Free.
   2. AI Operations Audit. A$1,000, fixed price.
   3. Build. From A$3,500.
   4. Support. Optional, from A$490 a month.
7. **Risk reversal that is true** (each line already appears on the site and is sourced):
   - If a cheaper app or a setting in your software does the job, we tell you on the call. (`src/content/pages/pricing.ts:38`)
   - Every step has a fixed price or a fixed quote, in writing, before it starts. You can stop after any step. (`pricing.ts:14`, `:96`)
   - You keep the audit report whether or not you build with us. (`pricing.ts:42`)
   - It runs in accounts your business owns. (`pricing.ts:97`)
   - Defects found against the agreed tests are fixed before sign-off. (`src/app/ai-implementation/page.tsx:54`)
   - No refunds, guarantees or promised savings are offered, so none are claimed.
8. **Single primary next step.** Book a free 20-minute call.

### 4.2 Homepage outline with exact copy, in reading order

Rules for every section: one heading, at most one short line under it, at most one link. The only button on the page is "Book a free 20-minute call". The only other action allowed is the call-back link, because it books the same call.

---

**Section 0. Header**

- Nav: What we do · How it works · Pricing · Work · About
- Button: **Book a free 20-minute call**
- Change: add `/pricing` to `src/components/Header.tsx:8`. Move "Insights" to the footer (it is already there at `src/components/Footer.tsx:8`). This makes price one click away from every page, which is the most transparent single change on the site.

---

**Section 1. Hero** (replaces `src/app/page.tsx:62` to `:66`)

- Kicker (keep inside the H1 for search): AI automation agency for Australian businesses with 5 to 50 staff
- H1: **Answer every enquiry. Chase every quote. Type it once.**
- Subline (21 words): We set up AI receptionists, enquiry follow-up and admin automation in ServiceM8, simPRO, Xero, HubSpot and the tools you already use.
- Button: **Book a free 20-minute call**
- Price line under the button: Free 20-minute call. A$1,000 audit. Builds from A$3,500. Stop after any step.
- Text link: How it works, step by step (to `#how-it-works`, the new Section 6)
- Remove: the `ORGANISATION_SENTENCE` lead paragraph and the "We act as your AI consultant and your build team" note. Keep `ORGANISATION_SENTENCE` in the JSON-LD (`src/app/layout.tsx:63`) and on /about, and update the comment at `src/lib/site-identity.ts:2` to drop "the home lead".
- Keep the hero map, but rename its nodes to the customer journey (see Section 3), so the picture tells the same story as the words. Replace the "Reports: Answers, not spreadsheets" node with "Xero and MYOB: Invoice from the same record".

---

**Section 2. Software strip** (replaces `ToolsStrip.tsx` and the "Software we connect." paragraph at `src/app/page.tsx:99` to `:102`)

- Heading: Works inside the software you already pay for
- Linked names, in this order: [ServiceM8](/integrations/servicem8) · [simPRO](/integrations/simpro) · [Xero](/integrations/xero) · [MYOB](/integrations/myob) · [Cliniko](/integrations/cliniko) · [n8n](/integrations/n8n) · [HubSpot and Xero together](/blog/hubspot-xero-integration-guide)
- Note line: Tool names belong to their owners. No partnership is implied.
- Why: this keeps every software link from the old paragraph, turns them into the proof strip, and makes the strip match the identity sentence. Drop Salesforce, Gmail, Outlook, Make and Zapier from the homepage strip; they stay on their own pages. If the "Xero HubSpot integration" anchor text matters for search, use that exact text for the last link.

---

**Section 3. The problem: where work goes missing** (replaces `PinnedProblems.tsx` copy and `BeforeAfter.tsx`; keep the pinned scroll mechanic)

- Kicker: Where work goes missing
- H2: **A customer gets in touch. Here is where it slips.**
- Four pinned stages, each with "Now" and "With us":

1. **Enquiry**
   "I'm on a roof and the phone rings out."
   Now: Calls go to voicemail. Forms wait in the inbox until tonight.
   With us: Every call, form and message gets a fast reply and lands in one list.
2. **Reply and booking**
   "Urgent jobs sit behind routine quotes."
   Now: Someone has to read every message to find the breakdown.
   With us: AI sorts urgent from routine. Your office confirms the time.
3. **Quote follow-up**
   "The quote went out. Nobody chased it."
   Now: Follow-up depends on who remembers.
   With us: Follow-ups go out on a schedule and stop when the customer replies.
4. **Job and invoice**
   "We type the same job into three systems."
   Now: Details are retyped from email to job software to Xero.
   With us: Details are entered once and carried to the job and the invoice.

- Link under the stages: Ask us to call you (call-back form) is **not** used here. Use instead: **Book a free 20-minute call** as a text link only if the design needs one. Prefer none: the hero and Section 6 carry the button.
- Source check: every "With us" line is a restatement of a built outcome in `src/lib/case-studies.ts:64` to `:69`, `:133` to `:138`, `:165` to `:170`. Nothing new is claimed.
- The fourth old "wall" ("You've tried AI tools, but nothing changed") moves to Section 7 as "Your team is trained to run it", where it is answered.

---

**Section 4. What we set up** (replaces the three cards at `src/app/page.tsx:17` to `:21` and `:72` to `:76`)

- Kicker: What we set up
- H2: **Three systems. Each one fixes a step above.**
- Card 1: **AI receptionist.** Answers the calls you can't take, or texts back the ones you miss. Booking requests land in your job software for your office to confirm. Link: [AI receptionist](/solutions/ai-receptionist). Tags: Call answering · Missed-call text-back · Urgent jobs flagged
- Card 2: **Enquiry and quote follow-up.** Every enquiry gets an owner and a next step. Quotes are followed up on schedule. Link: [Lead follow-up](/solutions/lead-follow-up). Tags: One enquiry list · Quote follow-ups · CRM kept current
- Card 3: **Admin automation.** Job and customer details entered once and carried to the job, the invoice and the report. Link: [Business process automation](/solutions/business-process-automation). Tags: Quote to job · Job to invoice · Weekly reports
- Line under the cards (keeps the trade links, replaces the "Trades we work with." paragraph at `src/app/page.tsx:93` to `:97`): Built for [air conditioning](/industries/air-conditioning), [plumbing](/industries/plumbing), [electrical](/industries/electricians), [building](/industries/builders) and [clinic](/industries/clinics) businesses. Each page shows the workflows, the software and the cost.
- Remove: "Not sure which fits? Bring it to a free discovery call".

---

**Section 5. Proof** (keeps `CaseStudyCards`; replaces `src/app/page.tsx:79` to `:82`)

- Kicker: Client work
- H2: **What we built for three businesses like yours.**
- Line: An air conditioning business, a construction business and a clinic. Client names are not published. We show what changed in words, and figures only where a client has shared them.
- Cards: unchanged component, first three case studies.
- Link: See all client work

---

**Section 6. How it works** (new anchor `id="how-it-works"`; uses `OfferPath` full size, not compact)

- Kicker: How it works
- H2: **Four steps. A fixed price before each one.**
- Steps (exact labels for `src/components/Agency.tsx:22` to `:27`):

| Step | Name | Price | One line |
|---|---|---|---|
| 1 | Free 20-minute call | Free | One task, the software it touches, and whether it is worth fixing. |
| 2 | AI Operations Audit | A$1,000 fixed | We map up to two workflows and write a costed plan. You keep it either way. |
| 3 | Build | From A$3,500 | We build and test it in your accounts, then train your team. |
| 4 | Support | Optional, from A$490 a month | Monitoring and fixes when a connected tool changes. |

- Line under the steps: Most clients start with the audit. If you can already show us the workflow and name the systems, we quote the build directly.
- Risk reversal list (short, under a small heading "What you can count on"):
  - If a cheaper app or a setting in your software does the job, we tell you on the call.
  - Every step has a fixed price or a fixed quote in writing before it starts. You can stop after any step.
  - You keep the audit report whether or not you build with us.
- Button: **Book a free 20-minute call**
- Links: [See every step](/how-it-works) · [Full pricing and running costs](/pricing)
- Remove: the Before and After band (`BeforeAfter.tsx`) and its sentence "Every engagement starts the same way...". Its content now lives in Section 3, and its contradictory sentence goes.

---

**Section 7. How we build** (replaces the six trust items at `src/app/page.tsx:31` to `:38` with four)

- Kicker: How we build
- H2: **Built to be run by your team, not by us.**
- **Your accounts.** It runs in accounts your business owns. If you stop working with us, it keeps running.
- **A person approves what matters.** Anything that sends money, writes to Xero or MYOB, or messages a customer in your name waits for a named person.
- **Your team is trained to run it.** You get documentation and a handover session. We train the people who will use it.
- **Failures are caught.** Every run is logged. A failed step raises an alert instead of failing quietly.
- Link: See what support covers (to `/how-it-works#support`)
- Remove: "A defect window after launch" until the window is defined in writing. Remove "wherever possible" or replace it with one rule the owner confirms (see open question 3).

---

**Section 8. Who you talk to** (new, short)

- Kicker: Who you talk to
- H2: **You talk to Shahzaib, the founder.**
- Line: Shahzaib Bajwa founded bajwaa.dev after years in B2B software sales, watching good enquiries go quiet between the inbox and the CRM. He runs the free call. Everything is done remotely across Australia.
- Link: About Shahzaib
- Source: `src/app/about/page.tsx:14`, `:145`; `src/app/contact/page.tsx:42`. Owner must confirm he runs every call (open question 1).

---

**Section 9. Questions** (replaces `src/app/page.tsx:22` to `:30`; six questions, glossary names only)

- H2: **Before you book.**
1. **What happens on the free call?** Twenty minutes on one task: how it runs now, the software it touches and how often it happens. If a cheaper app or a setting in your software would do it, we say so.
2. **Do I have to do the audit?** No. Most clients start with it because it shows what is worth building first. If you can already show us the workflow and name the systems, we quote the build directly.
3. **How much does a build cost?** From A$3,500 for one workflow across one or two systems. More systems, approvals or a phone answering assistant cost more. You get a fixed quote before any work starts.
4. **What else will I pay each month?** Software and usage are billed to you directly by each vendor. For one text-based workflow that is often under A$100 a month. Support from us is optional, from A$490 a month.
5. **Do we have to change our software?** Usually not. We start with what you already use and check your plan and access during the audit.
6. **Who owns it after handover?** Your business. It runs in your accounts, and the documentation stays with you.
- Remove the line "Question not here? Ask it on the free call".
- Source check: Q3 from `src/content/pages/pricing.ts:16`, `:57`; Q4 from `pricing.ts:17`; Q6 from `pricing.ts:97`.

---

**Section 10. Closing** (replaces `Closing` defaults at `src/components/Agency.tsx:68`)

- H2: **Bring one task that eats your week.**
- Line: Twenty minutes, free, with the person who would build it. You'll know whether it is worth fixing.
- Button: **Book a free 20-minute call**
- Secondary link: Rather we call you? Ask us to call you
- Remove the compact `OfferPath` here (it already sits in Section 6) and remove "See what the A$1,000 audit includes" (one action per band).

---

**Section 11. Where we work and what to read** (replaces the "detail-list" paragraphs at `src/app/page.tsx:90` to `:111` and the Insights grid at `:113` to `:125`; link rows, no paragraphs)

- Row "Where we work, remotely": [AI implementation for Perth and WA](/ai-implementation-perth) · [Sydney](/ai-implementation-sydney) · [Melbourne](/ai-implementation-melbourne) · [Brisbane](/ai-implementation-brisbane) · [Adelaide](/ai-implementation-adelaide)
- Row "Read first": [What AI implementation costs](/blog/ai-implementation-cost-australia) · [How to choose an AI automation agency](/blog/how-to-choose-ai-automation-agency-australia) · [Xero HubSpot integration](/blog/hubspot-xero-integration-guide) · [Missed-call calculator](/tools/missed-call-calculator) · [All insights](/blog)
- Every internal link from the old detail-list survives: trades (Section 4), software (Section 2), cities and the agency guide (here). Anchor texts that carry keywords ("AI implementation for Perth and WA", "how to choose an AI automation agency", "Xero HubSpot integration") are kept word for word.

---

**Page length after the change:** 11 bands instead of 15, one button label, one secondary action, and every price stated once in one format.

### 4.3 The inbound path, so every visitor has one clear next step

| Visitor state | What they see | Where it goes | What happens next (true today) | Suggested CRM stage name |
|---|---|---|---|---|
| Ready to talk | **Book a free 20-minute call** | `/contact#book` | Calendar booking if a calendar link is set (`src/lib/lead-intake.ts:13`), otherwise the request form. Reply target one business day (`src/app/contact/page.tsx:67`). Contact upserted in HubSpot with a note (`src/lib/crm-hubspot.ts:94`). | Call requested |
| Rather not book online | Ask us to call you | `#callback` on topic and city pages, sticky button on phones | A person rings within one business day, target only (`src/components/CallbackForm.tsx:73`) | Call requested |
| Not ready, wants numbers | Missed-call calculator, pricing page | `/tools/missed-call-calculator`, `/pricing` | Self-serve. Every one of these pages ends in the same button. | (none) |
| After the call | Audit offer by email | n/a | Fixed scope and invoice in writing before work (`src/app/terms/page.tsx`) | Audit proposed, then Audit booked |
| After the audit | Build quote | n/a | Written scope, acceptance tests, fixed quote | Build proposed, then Build live |
| After handover | Support offer | n/a | Optional | Support |

Recommendations for the capture side (no new claims, just consistency):
- Set a HubSpot lead status or deal stage on each submission using the names above, so the CRM uses the same words as the site. Today the sync only creates a contact and a note (`src/lib/crm-hubspot.ts:94` to `:110`).
- Change the email subject "Discovery call request" (`src/lib/lead-intake.ts:186`, `src/components/inbound/RequestReceived.tsx:26`) to "Free call request". Keep `data-cta="discovery"` and analytics event names as they are, so reporting history is not broken.
- The confirmation screen (`src/components/inbound/RequestReceived.tsx:24`) already points to the audit. Keep it, using the glossary name: "Curious what comes after the call? See what the A$1,000 AI Operations Audit includes."
- Change contact form team sizes (`src/lib/discovery.ts:2`) to "1 to 4", "5 to 20", "21 to 50", "More than 50", so the form qualifies against the stated audience.

---

## 5. Naming glossary (site-wide rules)

### 5.1 Who we are

| Use | Never use |
|---|---|
| **bajwaa.dev** (lower case, with the dot) | Bajwaa Dev, Bajwa Dev, BajwaDev |
| **AI automation agency** as the one self-description in body copy | consultancy, practice, studio, "your build team", "AI consultant and your build team" |
| "AI consultant" only as a search phrase in titles and H1s of the city and `/ai-implementation` pages, never as "we act as your AI consultant" | |
| **we** for the business on every page | "I" outside /about |
| **Shahzaib** (founder) when naming the person you speak to | Shahzeb, Shah |
| "I" only on /about, inside Shahzaib's own story and principles | |
| **Australian businesses with 5 to 50 staff** | SMEs, small businesses (in headings), growing businesses, teams |
| **Delivered remotely across Australia** | any office, local team, address or phone claim |

### 5.2 The four steps

| Step | Name (first mention) | Short name | Price format | Never |
|---|---|---|---|---|
| 1 | **Free 20-minute call** | the free call | Free | discovery call (in visible copy), fit call, strategy call, consultation, Discover |
| 2 | **AI Operations Audit** | the audit | A$1,000 fixed price | AI readiness audit, AI audit, Operations audit, assessment, fixed-scope audit (as a name) |
| 2 (deliverable) | **written plan** (contains workflow maps and a 30, 60 and 90-day plan) | the plan | | roadmap as the headline deliverable, implementation plan |
| 3 | **Build** | the build | from A$3,500 | Implement, Implementation (as a step name), Build and connect |
| 4 | **Support** | support | Optional, from A$490 a month | /mo, /month, retainer, System Care |

"AI implementation" stays as the service category and URL (`/ai-implementation`) for search. It is not a step name.

### 5.3 One CTA

| Purpose | Label | Target |
|---|---|---|
| Primary, every page | **Book a free 20-minute call** | `/contact#book` |
| Alternative for the same step | **Ask us to call you** | `#callback` (topic and city pages), callback form on /contact |
| Form submit on /contact | **Send my call request** | form action |
| Callback submit | **Call me back** (form button only) | form action |
| Sticky phone button | **Ask us to call you** | `#callback` |
| Footer | **Book a free 20-minute call** | `/contact#book` |

The audit, build and support are never buttons. They are text links that explain, for example "See what the audit includes".

### 5.4 One way to state prices and timings

- Always "A$" with a comma: A$1,000; A$3,500; A$490 a month.
- Always "from" for build and support, "fixed price" for the audit, "Free" for the call.
- Always "a month", never "/mo" or "/month".
- Audit timing: "about five business days once payment, intake and access are complete".
- Build timing: "usually 2 to 6 weeks".
- First call: "we reply within one business day to confirm a time" (keep "a target, not a guarantee" where it already appears).
- Tax: one sentence, used everywhere once the owner decides (open question 2): either "Prices exclude GST" or "Prices include GST".
- No ranges written with dashes. Use "to".

---

## 6. Other pages that must change, with exact replacements

### `src/components/Agency.tsx`
- `:11` label default: "Book a Free Discovery Call" becomes **"Book a free 20-minute call"**.
- `:23`: `["Free", "20-min discovery call", "/contact#book"]` becomes `["Free", "Free 20-minute call", "/contact#book"]`.
- `:24`: `["A$1,000", "Fixed-scope audit", ...]` becomes `["A$1,000 fixed price", "AI Operations Audit", ...]`.
- `:25`: `["From A$3,500", "Build · priced to your systems", ...]` becomes `["From A$3,500", "Build", ...]`.
- `:26`: `["Optional", "Support from A$490/mo", ...]` becomes `["Optional, from A$490 a month", "Support", ...]`.
- `:68` Closing defaults: title "Know a process that’s taking too much time?" becomes **"Bring one task that eats your week."**; copy becomes "Twenty minutes, free, with the person who would build it. You'll know whether it is worth fixing."
- `:77`: replace "See what the A$1,000 audit includes" with "Rather we call you? Ask us to call you" (link to `/contact#callback`).

### `src/components/Header.tsx`
- `:8` to `:14`: navigation becomes What we do, How it works, Pricing, Work, About.
- `:53`: "Book a Free Discovery Call" becomes "Book a free 20-minute call".

### `src/components/Footer.tsx`
- `:7`: "Operations audit" becomes "AI Operations Audit".
- `:27`: "AI implementation for Australian businesses." becomes "AI automation agency for Australian businesses with 5 to 50 staff. Delivered remotely."
- `:36`: "Get in touch" to `/contact` becomes "Book a free 20-minute call" to `/contact#book`.

### `src/components/StickyCallback.tsx`
- `:31` to `:33`: "Want us to call you? Request a call back" becomes "Rather we call you? Ask us to call you".
- `:71`: "Call back" becomes "Ask us to call you".

### `src/components/CallbackForm.tsx`
- `:77`: kicker "Call-back request" becomes "Free 20-minute call".
- `:78`: "Rather we call you?" stays.

### `src/app/contact/page.tsx`
- `:13` title: "Book a Free 20-Minute AI Discovery Call" becomes "Book a free 20-minute call about AI and automation".
- `:14` description: "Request a free 20-minute discovery call about..." becomes "Book a free 20-minute call about one admin task, enquiry or quote follow-up in your Australian business. We confirm by email within one business day."
- `:21`: "If it fits, what the A$1,000 fixed-scope audit would cover. No obligation." becomes "If it is worth fixing, what the A$1,000 AI Operations Audit would cover. You decide after the call."
- `:40` kicker: "Free 20-minute discovery call" becomes "Free 20-minute call".
- `:44`: "Book your call" / "Request a call time" becomes "Book a free 20-minute call" in both states.
- `:68` mail subject `Discovery%20call%20request` becomes `Free%20call%20request`.

### `src/components/ContactForm.tsx`
- `:72`: "Request your free 20-minute call" stays.
- `:111`: "Request my call" becomes "Send my call request".

### `src/components/inbound/BookingOptions.tsx`
- `:16` iframe title: "Book a 20-minute discovery call" becomes "Book a free 20-minute call".

### `src/content/pages/pricing.ts`
- `:13` h1: "bajwaa.dev pricing: audit, builds and support" becomes "bajwaa.dev pricing: free call, audit, build and support".
- `:25`: "Discovery call" becomes "Free 20-minute call".
- `:27`: "Implementation" becomes "Build".
- `:30` note: becomes "Most clients start with the audit. If you can already show us the workflow and name the systems, we quote the build directly. See [how it works](/how-it-works) for each step in order."
- `:37`: "Discovery call, free" becomes "Free 20-minute call".
- `:41`: "Audit, A$1,000" becomes "AI Operations Audit, A$1,000 fixed price".
- `:45`: "Implementation, from A$3,500" becomes "Build, from A$3,500".
- `:104`: "Do I need an AI audit first?" becomes "Do I need the audit first?".
- `:112`: "What does a monthly AI support retainer cover?" becomes "What does support cover?" (check search intent first; this question may target the phrase "AI support retainer").

### `src/app/how-it-works/page.tsx`
- `:10` meta: "From a free 20-minute call to an A$1,000 audit, a scoped build from A$3,500 and optional support from A$490/month." becomes "...and optional support from A$490 a month."
- `:14`: "Discovery call" becomes "Free 20-minute call"; "Usually bookable within a week." becomes "We reply within one business day to confirm a time."
- `:15`: "About 1 to 2 weeks" becomes "About 5 business days".
- `:16` to `:17`: merge into one row: "Build", "Usually 2 to 6 weeks", "Written scope, acceptance tests and a fixed quote first. Length depends on systems, access and how quickly your team can test."
- `:94`: "Keeping it running, from A$490/month." becomes "Keeping it running, from A$490 a month."
- `:97`: `<small>/month</small>` becomes `<small> a month</small>`.
- `:112`: "Start with the A$1,000 audit" becomes "See what the audit includes".

### `src/components/pages/process/ProcessTimeline.tsx`
- `:19`: "Discover" becomes "Free 20-minute call".
- `:39` to `:42`: "Implement" becomes "Build"; timing "Fixed quote after the audit" becomes "Fixed quote before work starts".
- `:52`: "From A$490/month" becomes "Optional, from A$490 a month".
- `:24`: "Say plainly if an audit isn’t worth it for you" stays.

### `src/components/pages/process/EngagementGantt.tsx`
- `:7`: "Discover" becomes "Free call".
- `:8`: "~1 to 2 wks" becomes "~5 days"; adjust `span`.
- `:9`: "Implement" becomes "Build".

### `src/app/ai-operations-audit/page.tsx`
- `:9` title: "AI Readiness & Operations Audit, A$1,000" becomes "AI Operations Audit, A$1,000 fixed price". (If "AI readiness audit" is a target query, keep it in the meta description only.)
- `:12` H1: "An AI readiness audit that shows where AI will help before you pay for a build." becomes "An AI Operations Audit that shows what is worth building before you pay for a build."
- `:13` lead: "...gives you a written implementation plan you can keep..." becomes "...gives you a written plan you can keep..."
- `:60`: "Free 20-minute fit call" becomes "Free 20-minute call"; "Optional implementation quote" becomes "Optional build quote".
- `:137`: "The discovery call is free and short." becomes "The free 20-minute call is short."
- `:40` link label: "Watch the implementation walkthrough" becomes "See client work and a recorded walkthrough".

### `src/app/ai-implementation/page.tsx`
- `:13` lead: "We act as your AI consultant and your build team. We map, build and test..." becomes "We map, build and test one workflow with your team, whether it routes enquiries into a CRM, sends documents for review or prepares a report from several tools."
- `:112`: "After the audit, we quote a fixed price for the agreed scope" becomes "Once the scope is agreed, we quote a fixed price".
- `:115`: "Why we start with an audit" becomes "See what the audit includes".

### `src/app/about/page.tsx`
- `:32`: "so your team can run it without me" stays (first person is allowed on /about), but make the deliverable match the glossary: "Every workflow ships with documentation and a handover session, so your team can run it without me." Only keep "recorded walkthrough" if every build really includes one (open question 4).
- `:29`: "One workflow, measured before and after, beats a roadmap of ten." becomes "Fix one workflow properly before starting the next."
- `:132`: "Watch the implementation walkthrough" becomes "See client work".
- `:139`: "Free call, A$1,000 fixed-scope audit, then implementation from A$3,500 if it’s worthwhile." becomes "Free 20-minute call, A$1,000 AI Operations Audit, then a build from A$3,500 if it is worth it."

### `src/app/page.tsx` (beyond the outline)
- `:16` meta: title "AI automation agency for Australian SMEs" becomes "AI automation agency for Australian businesses with 5 to 50 staff"; description becomes "We set up AI receptionists, enquiry follow-up and admin automation in ServiceM8, simPRO, Xero and HubSpot. Free 20-minute call, A$1,000 audit, builds from A$3,500."

### `src/components/motion/PinnedProblems.tsx`
- `:6` to `:11` and `:51` to `:56`: replace with the Section 3 copy. Remove the "Recognise one? Talk it through on a free call" link.

### `src/components/pages/home/BeforeAfter.tsx`
- Remove from the homepage. If kept anywhere, delete `:31` ("Every engagement starts the same way...").

### `src/components/pages/home/ToolsStrip.tsx`
- `:1`: list becomes ServiceM8, simPRO, Xero, MYOB, HubSpot, Cliniko, n8n, each linked as in Section 2.

### `src/components/pages/home/HeroSystemMap.tsx`
- `:14` to `:21`: sources become "Calls" (missed and after hours), "Forms and email" (enquiries), "Quotes" (sent, awaiting reply); hub "AI and your rules" stays; destinations become "Job software" (ServiceM8, simPRO), "Xero or MYOB" (invoice from the same record), "Your office" (confirms times and prices). `:73` caption becomes "Illustration: calls, forms and quotes go through AI and your rules. A person confirms what matters, and the job and invoice are created from the same record."

### City pages (`src/app/ai-implementation-{perth,sydney,melbourne,brisbane,adelaide}/page.tsx`) and `src/components/pages/city/CityParts.tsx`
- Self-description: "AI consultant and automation agency" (Sydney `:11`, `:85`; Adelaide `:12`, `:95`), "small AI automation agency and consultancy" (Melbourne `:86`), "AI automation and consulting practice" (Perth `:150`) all become "an AI automation agency". Keep "AI consultant" in the page title and H1 where it is the search phrase.
- Perth `:27`: "The free discovery call establishes fit." becomes "The free 20-minute call tells you whether it is worth fixing."
- `CityParts.tsx:71`: "20-minute call" becomes "Free 20-minute call"; `:73` "Implementation" becomes "Build"; `:74` "From A$490 a month" stays, "Support (optional)" stays.

### `src/content/pages/solutions.ts` and `src/content/pages/integrations.ts`
- `solutions.ts:221`, `:378`: "Free call" becomes "Free 20-minute call"; price cell "Free, 20 minutes" becomes "Free".
- `solutions.ts:379`: "A$1,000 fixed, optional" becomes "A$1,000 fixed price".
- `integrations.ts:541`: "Discovery call with us" becomes "Free 20-minute call with us".
- AI receptionist "When it pays" section and `case-studies.ts:87`: use one figure for the cautious case, "about A$307 a month short", in both places.

### `src/lib/case-studies.ts`
- `:87`: "In the cautious case it loses about A$300 a month, and we say so" becomes "In the cautious case it falls about A$307 a month short, and we say so".

### `src/app/work/page.tsx`
- `:20`: compute the demo count instead of hard-coding "3 builds".
- `:67`: add the same honest line as the homepage: "Client names are not published."

### Legacy pages and config (retire)
- `/ai-implementation-os` (`src/app/ai-implementation-os/page.tsx`) and `/services/websites` (`src/app/services/websites/page.tsx`): redirect to `/ai-implementation` and `/work` like the other `/services/*` routes in `next.config.ts:25` to `:30`. Both are live, render other prices or fictional "$0" offers, and are reachable by anyone with an old link.
- `src/lib/commercialConfig.ts`, `src/components/sections/WorkWithMe.tsx`, `src/components/Hero.tsx` (`:77` "Book a Free Lead-Response Audit"), `src/components/About.tsx` (`:7` "Bajwa Dev"): delete once nothing imports them.
- `src/components/Logo.tsx:9`, `:13`: "Bajwaa Dev Home" becomes "bajwaa.dev home"; "Bajwaa Dev wave logo" becomes "bajwaa.dev logo".
- `src/lib/discovery.ts:2`: team sizes as in 4.3.

---

## 7. Open questions only the owner can answer

1. **Does Shahzaib run every free call?** /contact and /about already say so. If yes, Section 8 stands. If not, change it to "Calls are run by the person who would build it."
2. **Are prices plus GST or including GST?** The site never says. Pick one sentence and use it everywhere.
3. **Accounts.** Is it always in client-owned accounts, or "wherever possible"? The site says both. Pick one.
4. **Handover.** Does every build include a recorded walkthrough, or documentation and a live session? The site says both.
5. **Defect window.** If there is a fixed period after launch for free fixes, state the number of days. If not, remove "defect window" from the homepage.
6. **Audit as default.** This report recommends "most clients start with the audit; we quote directly if the workflow is clear". If the owner wants the audit to be compulsory, the pricing, solutions and integrations pages must change instead of the homepage.

## 8. Writing check on the proposed copy

- No em dashes or en dashes. Ranges use "to".
- No "unlock", "seamless", "leverage", "empower", "game-changer" or similar.
- No invented client, number, quote or review. The problem lines in Section 3 and 4.1 are written as headings for situations, not attributed to anyone; do not wrap them in quote styling that suggests a testimonial.
- No office, address or phone claims. "Delivered remotely across Australia" only.
- Every factual line in the new copy is traced to an existing source line in section 4 and 6.
