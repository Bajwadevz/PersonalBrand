# Frontend audit: homepage story, capture points and CTAs

Date: 5 December 2026. Scope: read-only audit of the Next.js 16 app. Only this file was written. Files with " 2" in the name (iCloud duplicates) were ignored.

## Summary

- The homepage has 11 body sections, 12 H2s, 88 links and 8 links to `/contact#book` with 5 different labels. Estimated length: about 12,000px on a 390px phone (about 14 screens) and about 9,800px on desktop (about 11 screens). Three sections restate problem and fix, three list software, and the trades/software/cities paragraphs plus the Insights cards break the run into the FAQ and close.
- The hero lead is `ORGANISATION_SENTENCE` (55 words). SEO round 3, decision 7 (`docs/seo/round-3-plan.md` line 128) asks for that exact sentence as the first paragraph under the H1. Removing it from the hero needs an SEO sign-off. The plan below keeps it word for word on the homepage, moved into the "Who we work with" section, and keeps it in the Organization schema.
- The two lead forms (`ContactForm`, `CallbackForm` → `/api/leads` → Redis, Formspree, HubSpot) are solid. They confirm on the page, move focus and fire funnel events. The email capture path (`InlineOptIn` → `/api/subscribe` → Kit) is weak: off-brand copy, tags ignored, no analytics, success and errors not announced, and a 2.47:1 contrast line. `/api/roi-lead`, `WaitlistForm` and `KitFormButton` are unused. `OfferCard` only renders on routes that `next.config.ts` redirects away.
- Analytics cannot tell which CTA produced a lead. Every `CallLink` sends `cta=discovery`, and `lead_form_submit_success` carries no source page.
- `npm run build` passes (exit 0, 125 pages, `/` prerendered static). No homepage-specific warnings.

## 1. Homepage structure (`src/app/page.tsx`, 130 lines, server component)

Heights are estimates from the CSS (padding, font clamps, grid columns at 390px and 1440x900). They were not measured in a browser, so treat them as ±20%. `.agency-section` padding is 54px top and bottom on mobile and 104px on desktop.

| # | Section | Purpose | Lines | Server/client | Motion | Mobile height | Desktop height |
|---|---|---|---|---|---|---|---|
| 1 | Hero (inline in page.tsx) + `GlobalGridBackground` (3 lines) + `HeroSystemMap` (76 lines) | H1 with keyword kicker inside it, 55-word lead (`ORGANISATION_SENTENCE`), `CallLink`, hero-note paragraph with "AI consultant" link, "See how it works ↓" (#how-engagements-work), SVG system map | page + 76 | Server | `hero-seq` line rise, underline draw, lead/CTA rise; blobs drift; map wire draw plus infinite beam pulses (4.4s loop), paused off-screen via `data-ambient` | ~1,450px (map alone ~600px) | ~1,100px |
| 2 | `ToolsStrip` (22) | "Works with the tools you already use": 10 plain names, disclaimer | 22 | Server | Infinite 38s marquee with a duplicate track; pauses on hover or off-screen | ~150px | ~120px |
| 3 | `PinnedProblems` (71) | "AI should take work off your plate": 4 problem → "How we help" statements, secondary CTA "Recognise one? Talk it through on a free call" | 71 | Client | Desktop (≥821px, motion ok): band is 280vh tall with a sticky crossfade driven by a scroll listener; mobile renders a plain list | ~1,400px | ~2,500px (280vh) |
| 4 | Capabilities (inline) + `SpotlightGroup` (20) | "We find the bottleneck": 3 linked cards (BPA, CRM, /ai-implementation) with tags, secondary CTA "Not sure which fits? Bring it to a free discovery call" | page + 20 | Server; SpotlightGroup is client | Reveal stagger; pointer spotlight and border glow (hover devices only) | ~1,250px | ~800px |
| 5 | `BeforeAfter` (37) | Dark blueprint band, id `how-engagements-work`: 4 before/after rows, offer sentence, `CallLink` light + "See how it works" → /how-it-works | 37 | Server | Reveal; connector line scale-in | ~1,450px | ~900px |
| 6 | Selected work + `CaseStudyCards` (22) | 3 case cards, link "See all work and example builds" | page + 22 | Server | Reveal stagger, hover lift | ~1,100px | ~730px |
| 7 | Trust "How we build" (inline) | 6 spec-sheet items, link "See the delivery process" → /how-it-works | page | Server | Reveal | ~1,750px (6 stacked) | ~850px |
| 8 | Trades, software, cities (`.detail-list`, 3 sub-sections each with its own H2) | Long link paragraphs: 5 trades, 6 integrations, HubSpot-Xero guide, 5 cities, how-to-choose guide | page | Server | Reveal | ~1,100px | ~660px |
| 9 | Insights | 3 insight guide cards, "Browse all insights" | page | Server | Reveal stagger | ~800px | ~630px |
| 10 | FAQ "Before we talk" | 7 `<details>`, secondary CTA "Ask it on the free call" | page | Server | Open/close icon rotate | ~820px | ~840px |
| 11 | `Closing` (in `Agency.tsx`, 108 lines total) | "Next step": `CallLink`, "See what the A$1,000 audit includes", `OfferPath` compact (4 steps) | shared | Server | Reveal; grid background | ~850px | ~650px |

Totals: about 12,100px mobile and 9,800px desktop, before the footer.

Build output for `/`: HTML 106 KB, page chunk 9 KB (3 KB gzip), about 190 KB gzip of shared JS including 38 KB of polyfills. Client islands on the homepage: `PinnedProblems`, `SpotlightGroup`, and the site chrome (`SiteChrome` is `"use client"`, so `Header`, `Footer` and `WavePath` ship as client code even though `Footer` needs no state).

### Repetition and interruptions

- **Problem and fix said three times.** PinnedProblems (4 walls plus "How we help"), the capability cards (3 problem areas plus fix) and BeforeAfter (4 before/after rows). "Disconnected systems" (pin 03) and "Connected business systems" (card 03) are the same point.
- **Handover and ownership said four times.** The hero note ("handed over with training"), the hero map node "Your team: trained to run and extend it", pin 04 "Dependence", and trust items "Your accounts, your system" and "Your team, trained to run it".
- **Software listed three times.** The hero lead names 6 tools, ToolsStrip names 10 (unlinked, and missing simPRO and Cliniko), and "Software we connect" links 6. Only the last one links anywhere.
- **Offer stated three times.** The BeforeAfter foot ("free 20-minute call, then a fixed-scope A$1,000 audit"), the FAQ answers about the free call and build cost, and the Closing `OfferPath`.
- **Same label, different targets.** The hero "See how it works ↓" goes to `#how-engagements-work`, and the BeforeAfter "See how it works" goes to `/how-it-works`. /how-it-works is also linked as "See the delivery process".
- **Story interruptions.**
  - Section 8 (three more H2s of link prose) and section 9 (blog cards) sit between proof and the FAQ/close. They send visitors off the page just before the decision point.
  - ToolsStrip between the hero and the problem is acceptable, but the marquee and the "no partnership implied" note make it noisy.
- **Too many asks.** There are 6 in-body links to `/contact#book` (hero, pin, capabilities, BeforeAfter, FAQ, closing) plus the sticky header button. They use 5 labels: "Book a Free Discovery Call", "Recognise one? Talk it through on a free call", "Not sure which fits? Bring it to a free discovery call", "Ask it on the free call", and the OfferPath step "20-min discovery call".
- **Dead code.** `home.css` has unused rules (`.home-pin-flow`, `.home-pin-chip`, `.home-pin-gap`, `.home-pin-dash`, `.home-pin-note`, `home-ants`). It also sets the pin band height twice (230vh in agency-motion.css, overridden to 280vh in home.css). The `PinnedProblems` comment says "three handoff statements", but there are four.

## 2. Capture points

### Lead intake (the paths that matter)

**`ContactForm`** (115 lines, client)
- **Where:** `/contact` only, id `enquiry`.
- **Fields.** Required:
  - call time: "any time this week" or 1 to 3 windows
  - time zone
  - name
  - email
  - the task (10 to 2,000 characters)
  - consent
  
  Optional: how they heard about us, plus a collapsible block with company, region, team size, website, systems (checkboxes), frequency (radio) and other software. Also a honeypot field (`fax`).
- **Posts to:** `/api/leads` (URL-encoded, plus first-touch UTM fields from sessionStorage). A no-JS POST also works: 303 back to `/contact?status=…` with a short-lived receipt cookie.
- **After submit:** `RequestReceived`. It shows "Your call request is in", echoes the chosen times, explains "what happens next" and links the audit page (and the calendar if configured). Focus moves to the heading. Errors appear in a `role="alert"` region with a mailto fallback.
- **Events:** `lead_form_start` on first focus, `lead_form_submit_success`, and `lead_form_submit_error {reason}`. A duplicate submission fires nothing.

**`CallbackForm`** (106 lines, client)
- **Where:**
  - blog posts (`placement="blog"`)
  - topic pages, including /pricing, /industries/*, /integrations/* and three solutions (`placement="topic"`)
  - all 5 city pages (placement = city)
  - /contact, but only when a no-JS call-back submission returns
- **Fields:** name, phone (validated with `cleanPhone`), "What do you need help with?" (10 to 300 characters), optional email, consent, honeypot.
- **Posts to:** `/api/leads?kind=callback`.
- **After submit:** "We'll call you back" with a one-business-day target. The panel height is held so the page does not jump, and focus moves to the heading.
- **Events:** `callback_form_start`, `callback_form_submit_success` and `callback_form_submit_error`, each with `{placement}`.

**`StickyCallback` / `CallbackJump`** (74 lines, client)
- **Where:**
  - `CallbackJump` ("Want us to call you? Request a call back ↓") sits after the first section on topic pages, city pages (via `DetailPage`) and blog posts.
  - `StickyCallback` is a fixed "Call back ↓" button. It shows on phones only, on any page that has `#callback`, after the hero has scrolled away, and it hides while the form is visible.
- **Fields:** none. These are jump links.
- **After click:** scrolls to `#callback`.
- **Events:** `cta_click {cta: callback_jump | callback_sticky, page, page_type}`.

**`/api/leads`** (70 lines)
- **Checks:** same-origin check, URL-encoded only, 16 KB limit.
- **Validation:** `validateLead` or `validateCallback` in `src/lib/lead-intake.ts`.
- **Storage:**
  - If `LEAD_REDIS_REST_URL`/`TOKEN` are set, the lead goes to the Upstash Redis inbox with an HMAC key per email/company or phone, a 90-day TTL, duplicate detection and a 10-per-10-minute per-visitor limit. A Formspree notification follows (best effort).
  - Otherwise it goes to Formspree only (`LEAD_FORMSPREE_ID`, default hard-coded `xlgprbwd`), with in-memory de-duplication and rate limiting.
- **HubSpot hand-off (`src/lib/crm-hubspot.ts`):** for new leads only, after the response. It upserts the contact by email (or creates a phone-only contact) and adds a note.
- **Gaps:**
  - No confirmation email goes to the visitor. The page says a person will reply. Any Formspree autoresponse would be configured outside the code and cannot be verified here.
  - Which env vars are set in production could not be checked: there are no local `.env` files, so check Vercel.

### Email capture (weak or legacy)

**`InlineOptIn`** (104 lines, client)
- **Where:** 9 tool pages:
  - roi-calculator (indexed)
  - discovery-question-bank, email-openers, lead-enrichment-script, prompt-library, readiness-quiz, routing-logic-builder, stack-builder, workflow-finder (all `noindex`)
- **Fields:** email only.
- **Posts to:** `/api/subscribe` with `tags: ["blog-optin"]`. The route ignores `tags`.
- **After submit:** "On its way. Check your inbox." No specific item was promised, so this is vague. Error text is the server message.
- **Events:** none.
- **Issues:**
  - The heading "Get AI Implementation OS Insights" names a noindexed legacy product.
  - It hard-codes colours and loads its own Syne and DM Sans fonts.
  - Success and error are not announced (no `role="status"` or `role="alert"`).
  - The "No spam" line and the placeholder are 2.47:1 contrast.
  - The input uses `focus:outline-none` with only a 1px ring.

**`/api/subscribe`** (58 lines)
- **What it does:** posts `{api_key, email}` to the Kit v3 endpoint `api.convertkit.com/v3/forms/{CONVERTKIT_FORM_ID}/subscribe`.
- **What it lacks:** no origin check, rate limit, honeypot or consent record. It never returns 409.
- **Shared by:** InlineOptIn and the unused WaitlistForm.

**`/api/roi-lead`** (58 lines)
- **What it does:** an identical copy of `/api/subscribe` with different log text.
- **Where:** no caller anywhere in `src`. It is orphaned.

**`KitEmbedForm`** (24 lines, client)
- **Where:** `/ai-implementation-os` (noindex, linked from nowhere) at two positions.
- **Fields and data:** Kit-hosted form `83fb0dd633`. Fields and success state are set in Kit, and data goes straight to Kit.
- **Events:** none.

**`KitFormButton`** (108 lines, client)
- **Where:** unused.
- **What it would do:** a modal ("Join AI Implementation OS Waitlist", "$100 founding access") that loads the same Kit script.
- **Issues:** no focus trap, no initial focus and no focus return.

**`WaitlistForm`** (71 lines, client)
- **Where:** unused.
- **What it would do:** post email to `/api/subscribe`. Its 409 "already on the list" branch can never fire.

**`OfferCard`** (156 lines, server)
- **Where:** `/work-with-me`, `/services/automations` and `/services/system-care`. All three are 301-redirected in `next.config.ts`, so the card is unreachable.
- **What it would do:** link to `/contact?offer=…`. The contact page ignores `offer`.
- **Issues:** legacy labels "Get Started →" and "Select Package →", "50% OFF" founding pricing, and a `pulse-glow` animation.

### Tool pages (other than InlineOptIn)

**`/tools`**
- `CallLink` plus "Open a calculator" in the hero, then `Closing`.
- Lists only 2 calculators.

**`/tools/missed-call-calculator`**
- `CallLink` plus "How we work it out", then `Closing`.
- There is no way to save or email the result.
- No event fires on calculate.

**`/tools/roi-calculator`**
- There is no discovery-call CTA anywhere on the page. The only next step is the off-brand InlineOptIn, followed by SEO copy.
- Its visual style (Tailwind, `#0F172A`) differs from the agency system.

### Analytics (`src/app/ClientAnalytics.tsx`, `src/lib/funnel-events.ts`)

`ClientAnalytics.tsx` sets up one global click listener that sends:
- `booking_link_open {page}` for `[data-discovery-calendar]`
- `cta_click {cta, page}` for `[data-cta]` (only `CallLink` = `discovery` and the header = `header`)
- `cta_click {cta: contact-link, page}` for any other same-origin link to `/contact`

Vercel Analytics strips query strings and hashes from URLs.

Gaps:

1. All 6 homepage `CallLink`s report `cta=discovery`, so hero, mid-page and closing clicks cannot be compared.
2. `lead_form_submit_success` has no source page or CTA. Lead attribution stops at /contact.
3. Callback events only carry `placement`. "topic" covers about 20 pages and "blog" covers 41 posts, so the page that converted is unknown.
4. Newsletter, Kit and calculator usage fire nothing. `FunnelEvent` has no type for them.
5. A booking completed on an external calendar is never captured. Only the link open is.
6. Event props are inconsistent: sticky and jump clicks send `page_type`, global CTA clicks do not.

## 3. Navigation and CTAs

**Header** (sticky on all pages)
- Links: What We Do (/ai-implementation), How It Works, Work, Insights (/blog), About.
- Theme toggle.
- Button "Book a Free Discovery Call ↗" → `/contact#book` (`data-cta="header"`). It stays visible on phones at .69rem.
- Not in the header: Pricing (a high-intent page), Industries, Integrations, Tools. These are footer-only.

**Footer**
- Groups: services plus Pricing; Industries, Integrations, Work, Insights, Tools, About, Contact; Privacy, Terms, Sitemap (links to raw `/sitemap.xml`).
- A second nav lists all 5 trades and 6 integrations.
- A cities line lists 5 cities.
- Sign-off link "Get in touch" → /contact. This is a different label from the header.
- Every trade, software and city page is therefore already linked from every page.

**Sticky elements:** the header CTA (all pages) and `StickyCallback` (phones, pages with a call-back form). The homepage has no call-back form, so on home only the header CTA is sticky.

| Template | Hero primary | Mid-page | End of page | Notes |
|---|---|---|---|---|
| Home | `CallLink` "Book a Free Discovery Call" | 3 text CTAs to `/contact#book` with different labels; BeforeAfter `CallLink` light | FAQ "Ask it on the free call", then `Closing` (`CallLink` plus "See what the A$1,000 audit includes") | 6 asks, 5 labels |
| Blog post `blog/[slug]` | none (article head) | `CallbackJump` after the first section | CTA card (`CallLink` plus "What the A$1,000 audit includes"), then `CallbackForm` immediately after, then Related reading | Two capture blocks stacked; no `Closing` |
| Topic `TopicPageView` (also /pricing) | `CallLink` plus "See the numbers" or "Questions people ask" | `CallbackJump` | `CallbackForm`, then `Closing` directly after | Two asks back to back |
| City pages (`DetailPage`) | `PageHero` default `CallLink` | `CallbackJump` | FAQ, sources, `CallbackForm`, then `Closing` | Same stacking as topic |
| /how-it-works | `CallLink` plus "See the four steps" | none | `CallLink` plus "Start with the A$1,000 audit", then `Closing` | Third label for the audit link |
| /contact | Anchor "Book your call" or "Request a call time" → `#enquiry` | none | `BookingOptions` "Open the booking calendar" (if configured); form button "Request my call" | Form note says "a request, not a confirmed booking" |
| /tools/roi-calculator | none | none | InlineOptIn "Send It →" | No discovery CTA |

**Label and target inconsistencies**

1. The audit page is linked as "See what the A$1,000 audit includes", "What the A$1,000 audit includes" and "Start with the A$1,000 audit".
2. /how-it-works is linked as "See how it works", "See the delivery process" and "See the four steps". On the homepage, "See how it works" also points to an in-page anchor.
3. The contact entry point is "Book a Free Discovery Call", "Get in touch", "Call back", "Request a call back", "Request my call" and "Call me back".
4. The primary label promises a booking, but unless `DISCOVERY_CALENDAR_URL` is set the flow is a request confirmed by email (see `docs/discovery-intake.md`). Either the label or the env setting should change.
5. The header hard-codes its own copy of the CTA string instead of using `CallLink`.
6. Casing is mixed: Title Case on the primary CTA, sentence case everywhere else on the site.

## 4. Build

- `node_modules` is healthy: 570 packages, Next 16.4.6, React 19.2.3, `.bin/next` present, no `.icloud` placeholders. Some packages contain stray `LICENSE 2` duplicates, which are harmless. Node v26.7.0.
- `npm run build` (`next build --webpack`) exited 0. It compiled in 8.0s, TypeScript passed, and 125 static pages were generated. `/` is prerendered static (○).
- Warnings:
  - "The Edge Runtime is deprecated" and "Using edge runtime on a page currently disables static generation for that page". The source is `src/app/icon.tsx` and `src/app/apple-icon.tsx` (`runtime = "edge"`). Switching both to nodejs fixes it. This is not homepage-specific, but every page references these icons.
  - Node `DEP0205 module.register() is deprecated`, twice. It comes from tooling under Node 26 and is harmless.
- There were no warnings about the homepage, metadata, images or client/server boundaries.

## 5. Implementation plan: restructured homepage

### Target story (10 beats, one next step)

| New # | Section | Source | Action |
|---|---|---|---|
| 1 | Hero | page.tsx | Keep the H1 (with its keyword kicker), `CallLink` and `HeroSystemMap`. Replace the 55-word lead with one line of about 15 words (for example "We automate the admin your team repeats every week, inside the software you already use."). Delete the hero-note paragraph. "AI consultant" → /ai-implementation is still linked from the header and capability card 3. Point the secondary "See how it works ↓" at the new `#how` anchor. |
| 2 | Tools row | `ToolsStrip` | Keep, but make it static (drop the marquee and duplicate track). Link the names that have integration pages (ServiceM8, Xero, MYOB, n8n) and add simPRO and Cliniko. Change the H2 to a kicker-style label (`<p>` referenced by `aria-labelledby`). |
| 3 | Problem | `PinnedProblems` | Keep. Cut to 3 statements: drop "Dependence", which beat 7 covers. Remove its secondary CTA. Lower the pinned height from 280vh to about 200vh and remove the duplicate 230vh rule. Only attach the scroll listener when `(min-width: 821px) and (prefers-reduced-motion: no-preference)` matches and `html.motion-ok` is set. |
| 4 | What we build | capability cards + `SpotlightGroup` | Keep the 3 cards. Remove the "Not sure which fits?" link. |
| 5 | How it works (`id="how"`) | `BeforeAfter` | Keep as one worked example. Its foot becomes the single mid-page CTA: `CallLink` plus a standard "See how it works" → /how-it-works. Keep the one offer sentence. |
| 6 | Proof | Selected work + `CaseStudyCards` | Keep unchanged. |
| 7 | Why it holds up | trust grid | Trim 6 items to 4: approval, data handling, client-owned accounts plus training (merged), and monitoring plus support (merged). Keep "See the delivery process", or rename it to the standard "See how it works" if beat 5's link moves. |
| 8 | Who we work with | detail-list + Insights | Merge both into one section of linked chips (spec below). The intro paragraph is `ORGANISATION_SENTENCE` word for word. |
| 9 | FAQ | page.tsx | Cut 7 questions to 5. Drop "What's included in the free call" and "How much does a build cost", which the offer path covers. Remove "Ask it on the free call". |
| 10 | Close | `Closing` | Unchanged. This is the one final next step. |

Estimated result: about 8,500px on mobile (down roughly 30%) and about 7,000px on desktop. The body has 3 primary CTAs (hero, beat 5, close) plus the sticky header. There are 9 H2s instead of 12.

**SEO decision needed first.** Moving `ORGANISATION_SENTENCE` out of the hero departs from round-3 decision 7 ("first paragraph under the H1"). The proposal keeps it word for word on the homepage (beat 8) and in the Organization schema `description` (`layout.tsx`). If the SEO owner insists on its position under the H1, the fallback is to keep it there in `.hero-note` size, under the CTA, and still cut the hero-note paragraph.

### Link paragraphs → chips (no internal link lost)

One `<section aria-labelledby="who-heading">` with an H2 "Who we work with", the organisation sentence as the lead, then four H3 groups. Each group is a `<ul class="home-chips">` of `<Link>`s:

- **Trades:** Air conditioning & HVAC (/industries/air-conditioning), Plumbers (/industries/plumbing), Electricians (/industries/electricians), Builders & renovators (/industries/builders), Clinics & allied health (/industries/clinics). Add one context line under the H3: "Each page lists the workflows, software and costs for that trade."
- **Software:** ServiceM8, simPRO, Xero, MYOB, Cliniko, n8n (/integrations/*).
- **Where we work (remote):** Perth & WA, Sydney, Melbourne, Brisbane, Adelaide (/ai-implementation-*). Context line: "Calls booked in your time zone, including Perth time."
- **Guides:** Xero HubSpot integration (/blog/hubspot-xero-integration-guide), How to choose an AI automation agency (/blog/how-to-choose-ai-automation-agency-australia), plus the 3 current Insights guides from `insightGuides.slice(0, 3)` (ai-implementation-cost-australia, reduce-manual-crm-updates, business-process-automation-vs-ai-agents), and "All insights" (/blog).

That is 23 links. It covers every link in the current sections 8 and 9.

CSS goes in `home.css` and reuses existing tokens and the `.home-cap-tags` pill look:
- `.home-chips`: flex wrap, gap 8px
- each chip link:
  - `inline-flex`, min-height 44px, padding 8px 14px
  - border 1px `var(--line)`, radius 999px
  - colour `var(--ink)`, background `var(--paper)`
  - hover: border `var(--accent-text)`
  - existing global `:focus-visible` 3px outline
- Desktop: a 2-column grid (H2 and lead on the left, the 4 groups on the right), matching the `.detail-list` rhythm. Mobile: a single column.

SEO note: anchor text gets shorter ("Plumbers" instead of "plumbers" inside a sentence). The context lines under each H3 keep some topical text. The footer already links all of these pages.

### One CTA component and label

- Keep `CallLink` as the only primary CTA. Add a `placement` prop that writes `data-cta={"discovery-" + placement}` (hero, mid, close, header, post, topic, city). Use it in `Header.tsx` instead of the hard-coded copy.
- Put the label in one constant in `Agency.tsx`. Choose it based on the calendar:
  - "Book a free discovery call" if `DISCOVERY_CALENDAR_URL` is live in production
  - "Request a free discovery call" if it is not
  
  Use sentence case to match the site.
- Standard secondary labels, one per target:
  - "See how it works" → /how-it-works
  - "What the A$1,000 audit includes" → /ai-operations-audit
  - "Request a call back" → #callback
- On topic, city and blog pages, avoid two stacked asks. Either drop the `CallLink` card on posts (keep `CallbackForm`), or pass a `Closing` variant without the button when a `CallbackForm` sits directly above it.

### Capture and analytics fixes (follow-ups, outside the homepage PR)

1. Store the last `data-cta` and path in sessionStorage. Send them with `lead_form_submit_success` and the callback events as non-personal labels.
2. Add a discovery `CallLink` (or `CallbackForm`) to /tools/roi-calculator.
3. Rewrite the `InlineOptIn` copy or remove it.
   - If kept: add `role="status"` and `role="alert"`, fix the contrast and focus styles, add a funnel event, and make `/api/subscribe` honour tags.
   - Also add an origin check and a honeypot to `/api/subscribe`.
4. Delete `/api/roi-lead`, `WaitlistForm`, `KitFormButton` and `OfferCard` (plus the redirected pages that use it). Check whether Kit v3 `api_key` subscribe is still supported by the Kit account.
5. Switch `icon.tsx` and `apple-icon.tsx` to the nodejs runtime.

### Accessibility checks for the rebuild

- **Headings:**
  - one H1
  - one H2 per section: 9 in the new order
  - H3 only inside sections (cards, trust items, chip groups)
  - ToolsStrip no longer uses an H2
  - verify the outline with an outline tool or axe
- **Reduced motion:**
  - Emulate `prefers-reduced-motion: reduce`. Check that all `[data-reveal]` content is visible, the pin band is not pinned and the hero map beams are static.
  - The ToolsStrip marquee and the infinite hero beams currently have no pause control except hover (WCAG 2.2.2). The static ToolsStrip removes the first. For the map, run the beams a few cycles and then stop, or stop them after 5 seconds.
- **BeforeAfter table:** on mobile the header row is `display: none`, so the cells lose their column headers. Keep it visually hidden (`sr-only`) instead, or switch to a labelled list.
- **Focus:**
  - Tab order goes skip link → header → hero CTA.
  - The 3px `--focus` outline must be visible on chips, cards and `<summary>`, and cyan inside the blueprint band.
  - No `outline: none` without a 3:1 replacement.
- **Contrast (computed):**
  - muted `#526074` on white: 6.39:1
  - accent `#2d6a8f` on white: 5.88:1
  - focus `#2c78a7` on white: 4.83:1
  - blueprint muted on `#0e2a47`: 8.31:1
  - cyan on blueprint: 8.1:1
  - dark mode muted: 9.83:1
  
  All pass. Do not use cyan text on light surfaces (1.8:1 on white). Fix the InlineOptIn 40% text (2.47:1).
- **Targets:** chips and secondary links at least 44px tall. The existing `.hero-secondary` already has `min-height: 44px`.
- **Card links:** whole-card links read their full text as the link name. Acceptable, but keep the card copy short.
