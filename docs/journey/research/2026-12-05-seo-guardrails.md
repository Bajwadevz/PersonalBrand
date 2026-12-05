# SEO guardrails for the homepage restructure and messaging change

Date: 5 December 2026. Author: technical SEO specialist. Read only research; no code was changed.

Files read: `src/app/page.tsx`, `src/app/layout.tsx`, `src/lib/site-identity.ts`, `src/lib/page-metadata.ts`, `src/components/Agency.tsx`, `src/components/Footer.tsx`, the home components (`HeroSystemMap`, `ToolsStrip`, `PinnedProblems`, `BeforeAfter`, `CaseStudyCards`, `SpotlightGroup`), `src/app/home.css`, `src/app/agency-motion.css`, `src/components/motion/MotionRuntime.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/about/page.tsx`, `docs/seo/round-2-plan.md`, `docs/seo/round-3-plan.md`, `docs/seo/pipeline/BRIEF.md`, `docs/seo/pipeline/prompt-bank.md`, `docs/seo/pipeline/LOG.md`, `docs/seo/pipeline/index-queue.md`, `docs/seo/gsc-baseline-2026-11-20.md`, `docs/seo/pipeline/research/2026-12-03-gsc-bing-queries.md`, `docs/seo/research/2026-12-03-site-audit.md`, `docs/seo/research/2026-12-03-best-practices.md`, `docs/seo/ai-visibility/2026-12-03-engines-and-sources.md`, `docs/seo/keyword-map.md`.

---

## Summary

1. The homepage carries several deliberate SEO decisions from rounds 2 and 3: the "AI automation agency" title and H1 kicker, the "AI consultant" link to /ai-implementation, the trade, software, city and guide link rows, and the site-wide Organization and Person schema built from one identity constant. All of these must survive the rewrite.
2. The hero paragraph can go. The organisation sentence is currently visible only on the homepage (`/about` shows the person sentence, not the organisation sentence). So removing it from the hero removes the only visible copy on the site. Keep it in the Organization schema (no change needed) and render it visibly once lower on the homepage, from the constant, so the schema still matches visible text. Adding it to /about as well is a good second step.
3. The homepage ranks only for the brand ("bajwaa", position 1.4). Google has not yet tested it for any commercial query. Its target terms come from the plans and the AI panel, not from Search Console: "AI automation agency", "AI implementation" plus "Australian small businesses" (prompt P083), "What is bajwaa.dev?" (P095), and a visible starting price (Perplexity quoted the homepage's "from A$3,500").
4. The messaging change affects about 10 meta descriptions and 4 sources of FAQ schema. Our prices are already the same everywhere (A$1,000, A$3,500, A$490). Step names and the support price format vary. FAQ schema is generated from visible FAQ text, so fixing the copy fixes the schema.

---

## 1. What the homepage satisfies today

### 1.1 Title, description, canonical

| Item | Current value | Source | Why it is there |
| --- | --- | --- | --- |
| Title | `AI automation agency for Australian SMEs \| bajwaa.dev` (set with `title.absolute`, so the layout template does not add a second suffix) | `src/app/page.tsx` line 16 | Round 2 retargeted home to "AI automation agency" (480 a month AU; `round-2-plan.md`, "Pages to strengthen"). Round 3 confirmed home as the owner of that term (Audit section 7, "AI automation agency" row; round 3 decision 2) |
| Meta description | "AI automation agency for Australian small businesses. We cut repetitive admin, fix CRM workflows and connect HubSpot, Xero and MYOB, delivered remotely." (152 characters) | `src/app/page.tsx` line 16 | Same round 2 retarget; under the 155 limit the round 3 plan enforces (decision 9) |
| Canonical | `https://bajwaa.dev/`, plus `hreflang` en-AU and x-default to the same URL | `pageMetadata("/")` in `src/lib/page-metadata.ts` | Launch set-up; self-canonicals checked at launch (`gsc-baseline-2026-11-20.md`, 20 Nov launch log) |
| Open Graph and Twitter | Title plus " \| bajwaa.dev", same description, `/opengraph-image`, locale en_AU | same helper | Launch set-up |
| Robots | Indexable (layout only sets noindex on Vercel preview) | `src/app/layout.tsx` line 43 | Launch set-up |
| Sitemap | `/` priority 1, lastmod `2026-12-03` | `src/app/sitemap.ts` line 23 | Round 3 per-page lastmod (decision 4) |

### 1.2 H1

Rendered text: "AI automation agency for Australian businesses: Your business, without the busywork." The first part is a kicker span inside the H1, then a screen-reader-only colon, then the two display lines (`src/app/page.tsx` line 62).

Why: `keyword-map.md` ("/ (home)") said the old H1 "has no keyword in it" and asked for the keyword phrase "as an eyebrow inside the H1". Round 2 asked for "AI automation agency" in the title, H1 or first section. This is deliberate.

### 1.3 Entity sentence

`<p className="lead">{ORGANISATION_SENTENCE}</p>` (`src/app/page.tsx` line 63). Text: "bajwaa.dev is an AI automation agency for Australian businesses with 5 to 50 staff, founded by Shahzaib Bajwa. It sets up AI receptionists, enquiry follow-up and admin automation around the software a business already uses, such as ServiceM8, simPRO, Xero, MYOB, HubSpot and Cliniko, and delivers the work remotely across Australia."

Why: round 3 decision 7 ("Home: the organisation sentence as the first paragraph under the H1") and Engineer wave 1 item 4. The sentence is also the Organization `description` in the schema.

Where else the sentence is visible today: nowhere. `/about` uses `PERSON_SENTENCE` only (`src/app/about/page.tsx` line 14), and post author boxes use `PERSON_SENTENCE` (`src/app/blog/[slug]/page.tsx` line 224). The footer says only "AI implementation for Australian businesses."

What only this paragraph says on the homepage (nothing else on the page says it): "founded by Shahzaib Bajwa", "5 to 50 staff", and the full one-sentence definition of what bajwaa.dev is.

### 1.4 JSON-LD

**From `src/app/layout.tsx` (every page, including home):** one `@graph` with:

| Node | Key properties | Origin |
| --- | --- | --- |
| `["Organization", "ProfessionalService"]`, `@id` `https://bajwaa.dev/#organisation` | `name` bajwaa.dev, `url`, `logo` /wave-logo.png, `founder` (Person @id), `description` = `ORGANISATION_SENTENCE`, `areaServed` Country Australia, `priceRange` "A$1,000 audit, builds from A$3,500", `knowsAbout` (16 items incl. ServiceM8, simPRO, AroFlo, Tradify, Cliniko), `sameAs` GitHub, `contactPoint` sales to /contact, en-AU; `telephone` only if `PHONE` is set (it is empty) | ProfessionalService from round 2 (site-wide section); description, knowsAbout and the identity constant from round 3 decision 7 |
| `Person`, `@id` `https://bajwaa.dev/about#founder` | `name` Shahzaib Bajwa, `url` /about, `description` = `PERSON_SENTENCE`, `jobTitle` Founder, `worksFor` the Organization, `knowsAbout`, `sameAs` (two profiles) | Round 3 decision 7 |
| `WebSite`, `@id` `https://bajwaa.dev/#website` | `name`, `url`, `inLanguage` en-AU, `publisher` the Organization | Launch; /about's ProfilePage points `isPartOf` at this @id |

**From `src/app/page.tsx`:** `BreadcrumbList` with one item (Home, `https://bajwaa.dev`). Added in round 3 (Technical table and Engineer wave 2: "BreadcrumbList on /, /blog, /work, /tools").

The homepage has no FAQPage and no Service schema (Audit 4.5). The visible FAQ has no schema. That is fine: FAQ rich results ended on 7 May 2026 (`best-practices.md` section 7).

### 1.5 Internal links in the homepage body

Header and footer links are site-wide and not listed here (the footer already carries the Trades, Software and city lists from round 3).

| # | Href | Anchor or place | Added in | Why |
| --- | --- | --- | --- | --- |
| 1 | `/contact#book` | Hero CTA "Book a Free Discovery Call", plus PinnedProblems, capability section, BeforeAfter, FAQ and Closing CTAs | Launch | The single conversion path |
| 2 | `/ai-implementation` | "AI consultant" in the hero note | Round 3 (decision 2, "AI consultant" row; Engineer wave 1 item 4; Audit section 7 row 1) | Gives /ai-implementation the national "AI consultant" term (880 a month), which had 1 impression in 28 days |
| 3 | `#how-engagements-work` | "See how it works" in the hero | Launch | In-page jump to BeforeAfter |
| 4 | `/solutions/business-process-automation` | Capability card "Admin & operations" | Launch | Service page link |
| 5 | `/solutions/crm-automation` | Capability card "CRM & customer workflows" | Launch | Service page link |
| 6 | `/ai-implementation` | Capability card "Connected business systems" | Launch | Service page link |
| 7 | `/how-it-works` | BeforeAfter "See how it works" and trust section "See the delivery process" | Launch | Process page |
| 8 | `/work/hvac-enquiry-response-system`, `/work/construction-crm`, `/work/clinic-call-tracking-crm` | Case study cards (first 3 of `caseStudies`) | Launch; order set in round 3 ("trade, HVAC and clinic studies first") | Proof of real delivery |
| 9 | `/work` | "See all work and example builds" | Launch | Hub |
| 10 | `/industries/air-conditioning`, `/industries/plumbing`, `/industries/electricians`, `/industries/builders`, `/industries/clinics` | "Trades we work with" row; anchors "air conditioning and HVAC businesses", "plumbers", "electricians", "builders and renovators", "clinics and allied health practices" | Round 3 (decision 4 "Home gains the same two rows in content"; Engineer wave 1 item 5; Audit fixes 1 and 20, finding "home page links to no /industries child") | Indexing push: these pages were unknown to Google with 2 to 4 inlinks |
| 11 | `/integrations/servicem8`, `/integrations/simpro`, `/integrations/xero`, `/integrations/myob`, `/integrations/cliniko`, `/integrations/n8n` | "Software we connect" row; anchors are the product names | Round 3 (same items; MYOB in wave 2) | Same indexing push |
| 12 | `/blog/hubspot-xero-integration-guide` | "Xero HubSpot integration" | Round 3 (decision 2, Xero HubSpot row; Engineer wave 1 item 5; Audit fix 6) | Top AU query cluster (about 112 impressions across variants), page closest to page 1 |
| 13 | `/ai-implementation-perth` | "AI implementation for Perth and WA" | Week 1 check-in, 29 Nov (`gsc-baseline-2026-11-20.md`, recommended action 1) | Perth takes about half of AU impressions; round 3 exempts Perth from the merge test |
| 14 | `/ai-implementation-sydney`, `/ai-implementation-melbourne`, `/ai-implementation-brisbane`, `/ai-implementation-adelaide` | City names in "We also work remotely with businesses in ..." | Round 2/3 indexing push (Audit fix 1 lists "/" as a source for not-yet-indexed round 2 pages). Round 3 decision 1 names "home" links as part of each city page's links | Brisbane and Adelaide were "unknown to Google" on 3 Dec |
| 15 | `/blog/how-to-choose-ai-automation-agency-australia` | "how to choose an AI automation agency" | Round 3 (Engineer wave 1 item 5; Audit fix 1) | Hit the quota on 3 Dec, still waiting for indexing |
| 16 | `/blog/ai-implementation-cost-australia`, `/blog/reduce-manual-crm-updates`, `/blog/business-process-automation-vs-ai-agents` | Insights cards (first 3 of `insightGuides`) | Launch | Guide links |
| 17 | `/blog` | "Browse all insights" | Launch | Hub |
| 18 | `/ai-operations-audit` | Closing "See what the A$1,000 audit includes" and OfferPath step 2 | Launch | Offer path |
| 19 | `/ai-implementation`, `/how-it-works#support` | OfferPath steps 3 and 4 in Closing | Launch | Offer path |

Deliberate in round 3 (from the plan): rows 2, 8 (order), 10, 11, 12, 15 and the BreadcrumbList. Deliberate from the 29 Nov check-in: row 13. Rows 14 are tied to round 3 decision 1.

---

## 2. Removing the hero paragraph without losing the entity benefit

### 2.1 What the evidence says

**Visible text is the reliable channel; schema-only facts are not.**

- Google's general structured data guidelines say not to mark up content that is not visible to readers, and that structured data must be a true representation of the page. Source: [Google, General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) (Primary). If the Organization `description` stays in JSON-LD and the same sentence appears nowhere on the site, the markup no longer matches any visible text. The risk is low for an Organization description, but it goes against the guideline.
- Google recommends putting Organization markup "on your home page, or a single page" about the organisation, says `description` is a supported property, and says it does not need to be on every page. Source: [Google, Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization) (Primary). Our layout puts it on every page, which is allowed.
- Google says structured data is not required for generative AI search and that no special schema exists for it (`best-practices.md` section 3, citing [Google, AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), Primary).
- Ahrefs, 11 May 2026: 1,885 pages that added JSON-LD, compared with 4,000 matched controls, 30 days before and after. Changes in AI Mode (+2.4%) and ChatGPT (+2.2%) were statistically no different from zero; AI Overviews fell 4.6%. They conclude schema had no clear positive or negative effect on pages already being cited. Source: [Ahrefs, schema and AI citations](https://ahrefs.com/blog/schema-ai-citations/) (Study, vendor).
- The same Ahrefs article reports a searchVIU test in which ChatGPT, Claude, Perplexity, Gemini and Google AI Mode took only visible HTML during live retrieval and ignored JSON-LD. I could not open the searchVIU original, so treat this as second hand.
- Against that: Mark Williams-Cook (reported 6 February 2026) put a fake company's address only inside made-up JSON-LD, and ChatGPT and Perplexity both returned it. His conclusion was that they read markup as plain text. Source: [Search Engine Roundtable, 6 Feb 2026](https://www.seroundtable.com/chatgpt-perplexity-structured-data-text-40862.html) (Reporting).
- Placement matters a little: 44.2% of ChatGPT citations come from the first 30% of a page (Kevin Indig via Search Engine Land, cited in `best-practices.md` section 4; coverage gives inconsistent sample sizes).

**Our own data.** The AI panel of 3 December ran before the round 3 deploy put the exact sentence on the page (it was an input to the round 3 plan). Even so, prompt 24 "What is bajwaa.dev?" got a correct description in 5 of 6 engines. Copilot was the one that got it wrong, and that is a Bing index problem: Bing shows 0 impressions and 0 citations (`2026-12-03-engines-and-sources.md`, prompt 24 rows; `gsc-bing-queries.md` section 5). So the hero paragraph was not what made the answers right. Consistent wording across the site and other sites matters more than where it sits on the homepage.

**Conclusion.** The tests disagree on whether engines read JSON-LD at all. They agree on what to do: every fact in the schema should also be in visible text, and schema-only facts are unreliable. The hero spot is not needed, but the sentence should stay visible somewhere on the homepage, because the homepage owns P095 "What is bajwaa.dev?" in the prompt bank.

### 2.2 Recommended approach

1. **Delete** `<p className="lead">{ORGANISATION_SENTENCE}</p>` from the hero.
2. **Keep** `description: ORGANISATION_SENTENCE` in the Organization node in `src/app/layout.tsx`. No schema change.
3. **Render the sentence visibly once on the homepage, lower down, from the constant** (import `ORGANISATION_SENTENCE`; do not retype it). Best place: the first paragraph of the "AI implementation across Australia." section (currently `src/app/page.tsx` lines 104 to 111), or a one-line "About bajwaa.dev" block just before the FAQ. It must be server-rendered text in the HTML, not inside a collapsed `<details>`, tab or carousel, and not added only on the client.
4. **Keep the first screen saying what the business is**: the H1 kicker "AI automation agency for Australian businesses" and the hero note with the "AI consultant" link. Together they carry the definition in the first 30% of the page.
5. **Second step, separate owner:** add `ORGANISATION_SENTENCE` as a visible paragraph on `/about` (for example under the founder story, after `PERSON_SENTENCE`), so both identity sentences appear word for word on the page that holds the ProfilePage schema. This gives a second visible copy if the homepage line is ever cut.
6. **Update the comment** at the top of `src/lib/site-identity.ts` ("the home lead") and round 3 decision 7's "first paragraph under the H1" note in the decision log, so nobody puts it back in the hero by mistake.

Do not shorten or reword the sentence on the page. It is copied word for word into profiles elsewhere (decision 7), and consistency is the point.

---

## 3. Queries the homepage ranks for, and the terms the rewrite must keep

No new Search Console pull was made (no API access was assumed, as the brief said). Note for the lead: an AgentGrown Search Console connector is listed in this session's tools. It was not used, as instructed, but it could pull fresh home-page queries before the rewrite ships.

**What the logged data shows for `/`:**

| Source | Window | `/` result |
| --- | --- | --- |
| `gsc-baseline-2026-11-20.md` | 18 Aug to 17 Nov | 77 impressions, 0 clicks; the main query is the brand "bajwaa" (16 site-wide) |
| `research/2026-12-03-site-audit.md` 2.4 and 2.7 | 28 days to 30 Nov | 22 impressions at 1.6 (all countries); 2 AU impressions at 1.0 |
| `pipeline/research/2026-12-03-gsc-bing-queries.md` 4 and 4a | 2 Sep to 1 Dec | 69 impressions at 2.0; query "bajwaa" on `/`: 14 impressions at 1.4. "shahzaib bajwa" (41.0) and "shazaib bajwa" (10.0) also appear, but the page was not checked |
| Same file, section 5 | 3 months | Bing: 0 impressions, 0 citations |

So the homepage ranks today only for the brand. No commercial query has been mapped to `/`. Every Perth query goes to `/ai-implementation-perth`, every Xero HubSpot query to the guide, and "business process automation perth" to `/solutions/business-process-automation`.

**Terms the homepage must keep (from the plans and the AI panel, not GSC):**

| Term | Where it must stay | Evidence |
| --- | --- | --- |
| "bajwaa.dev" (brand) | Title suffix, logo text, the visible organisation sentence | Brand query at 1.4; P095 |
| "AI automation agency" | Title, H1, meta description | Round 2 target (480 a month); Audit section 7: home owns it |
| "Australian" plus "small businesses" or "businesses" | Title ("Australian SMEs"), H1 kicker, meta description | P083 "AI implementation agency for Australian small businesses" is owned by home |
| "AI implementation" | At least one H2 (today "AI implementation across Australia.") and body | P083; FAQ "What does AI implementation mean?" |
| A starting price, "from A$3,500", and "A$1,000" audit | Visible body text (FAQ, OfferPath or BeforeAfter) | Prompt 21: Perplexity named bajwaa.dev and quoted "projects start from A$3,500"; the panel says "Keep the starting price visible on the home page; it was quoted" |
| "AI receptionists", "enquiry follow-up", "admin automation" | Body (trade row) and the organisation sentence | Organisation sentence; ICP services |
| Software names: ServiceM8, simPRO, Xero, MYOB, HubSpot, Cliniko, n8n | Software row and ToolsStrip | Round 3 software row; `knowsAbout` |
| "remotely across Australia" | Body | Remote-only rule (BRIEF hard rule 3) |
| "AI consultant" | Only as the anchor to `/ai-implementation`, not in the title or H1 | /ai-implementation owns it (round 3 decision 2) |
| "Xero HubSpot integration" | Only as the anchor to the guide | The guide owns it |
| City names | Only as link anchors to city pages | City pages own city terms |

Terms the homepage must **not** take for itself in its title, H1 or H2s: "AI consultant", any city name, "Xero HubSpot integration", "AI receptionist Australia", "AI automation cost". Each has an owner page (round 3 decision 2), and claiming it on home would create the cannibalisation round 3 just removed.

---

## 4. Checklist the frontend engineers must pass

### 4.1 Title, description, headings

- [ ] Title stays `AI automation agency for Australian SMEs | bajwaa.dev` set with `title: { absolute: ... }`. If it changes: "AI automation agency" first, "Australian" in it, 60 characters or fewer with the suffix, no "AI consultant", no city.
- [ ] Meta description contains "AI automation agency", "Australian small businesses" and "remotely", and is 155 characters or fewer. Adding "builds from A$3,500" is allowed if the messaging team wants it. Use the same price wording as section 5.
- [ ] Exactly one `<h1>`. Its text contains "AI automation agency for Australian businesses" (or "... small businesses"). The H1 text is in the server HTML and is not set to `opacity: 0` or clipped until JavaScript runs (Audit fix 25: the hero is the only page under 100 in Lighthouse).
- [ ] The H2s still include (wording can change, the words cannot): one with "AI implementation" and "Australia"; one introducing the trades ("Trades we work with"); one introducing the software ("Software we connect"); one for the FAQ. Each H2 introduces real content under it, not a one-line teaser.
- [ ] Visible body text still includes: "A$1,000" audit, "from A$3,500", "free 20-minute call" (or the single step 1 name chosen in section 5), "AI receptionists", "remotely", and the brand.
- [ ] `ORGANISATION_SENTENCE` is rendered visibly once on the homepage, imported from `src/lib/site-identity.ts`, outside the hero, in server HTML, not inside `<details>`.

### 4.2 Links that must remain (exact hrefs, in body content, as real `<a href>` in server HTML)

- [ ] `/ai-implementation` with the anchor text "AI consultant"
- [ ] `/industries/air-conditioning`, `/industries/plumbing`, `/industries/electricians`, `/industries/builders`, `/industries/clinics`
- [ ] `/integrations/servicem8`, `/integrations/simpro`, `/integrations/xero`, `/integrations/myob`, `/integrations/cliniko`, `/integrations/n8n`
- [ ] `/blog/hubspot-xero-integration-guide` with the anchor "Xero HubSpot integration"
- [ ] `/blog/how-to-choose-ai-automation-agency-australia` with the anchor "how to choose an AI automation agency"
- [ ] `/ai-implementation-perth`, `/ai-implementation-sydney`, `/ai-implementation-melbourne`, `/ai-implementation-brisbane`, `/ai-implementation-adelaide`
- [ ] `/solutions/business-process-automation`, `/solutions/crm-automation`
- [ ] `/work` and at least the three case studies `/work/hvac-enquiry-response-system`, `/work/construction-crm`, `/work/clinic-call-tracking-crm`
- [ ] `/how-it-works`, `/ai-operations-audit`, `/blog`, `/contact#book`
- [ ] Anchors stay descriptive (no "click here", no icon-only links for these). Links may move lower on the page or into a different layout, but they must not exist only in the footer, only in a menu, or only after a click or scroll event.
- [ ] No link to a noindexed or redirected URL: not `/ai-implementation-os`, `/services/websites`, `/workflows`, `/product`, `/work-with-me`, `/services/*`, the noindexed `/tools/*` sales tools, or the two noindexed legal posts.

### 4.3 Schema that must remain

- [ ] `src/app/layout.tsx` graph unchanged: Organization plus ProfessionalService at `https://bajwaa.dev/#organisation` with `description: ORGANISATION_SENTENCE`, `priceRange`, `knowsAbout`, `sameAs`, `contactPoint`, `founder`; Person at `https://bajwaa.dev/about#founder` with `description: PERSON_SENTENCE`; WebSite at `https://bajwaa.dev/#website`. The `@id` values must not change: `/about`'s ProfilePage and every Service node point at them.
- [ ] Homepage `BreadcrumbList` stays.
- [ ] No new Review, AggregateRating or Service markup on home. If anyone adds FAQPage to home, it must use the exact visible questions and answers (it earns no rich result since 7 May 2026, so this is optional).
- [ ] Validate in the Rich Results Test or the Schema Markup Validator on a preview build: no errors.

### 4.4 Pages, canonical, sitemap, robots

- [ ] No new routes. No section moves to its own new URL, no thin "landing" pages, no new city, suburb, state or trade pages (round 3, "What specialists must not touch"; BRIEF hard rule 10).
- [ ] Canonical stays `https://bajwaa.dev/` with en-AU and x-default `hreflang`, through `agencyMeta("/")`.
- [ ] `src/app/sitemap.ts`: the URL list does not change. The only allowed edit is setting `/`'s lastmod to the deploy date, because the homepage content really changes (the round 3 rule: lastmod only for real changes).
- [ ] `src/app/robots.ts` unchanged. No `noindex` on home.
- [ ] Run `npm run check:copy`, `npm run lint`, `npm run build`. No em or en dashes in any changed file (BRIEF gate: the `grep -rnP` check).
- [ ] On a local production build: `curl -A "GPTBot" http://localhost:3000/ | grep` for the H1 kicker, the organisation sentence, "A$3,500" and every href in 4.2. GPTBot, ClaudeBot and PerplexityBot do not run JavaScript (`best-practices.md` section 7).

### 4.5 Core Web Vitals risks from motion components

Baseline (Audit 4.4): home is the only page under 100 in Lighthouse mobile (90). LCP 2.5 s with the header "Book" button as the LCP element, TBT 300 ms, CLS 0. Thresholds: LCP 2.5 s, INP 200 ms, CLS 0.1 (`best-practices.md` section 7).

- [ ] **LCP: hero text starting hidden.** Today `.motion-ok .hero-seq h1 .line > span` slides up from `translateY(105%)` inside `overflow: hidden`, and the lead starts at `opacity: 0` with a 0.5 s delay (`src/app/agency-motion.css`). Text that is clipped or transparent at first paint is not counted until it appears, which is why the header button became the LCP element. With the lead removed, the H1 becomes the likely LCP candidate, so any extra delay on it moves LCP directly. Rule: the H1 and the first visible paragraph render fully at first paint; animate only decoration (the underline, kicker dot, map).
- [ ] **Do not add a hero image or video** as the LCP element without `priority`, explicit width and height, and a poster image. `HeroSystemMap` is inline SVG with no network cost; keep it that way.
- [ ] **TBT and INP: scroll handlers.** `PinnedProblems` calls `setState` on every animation frame while scrolling (passive listener plus `requestAnimationFrame`, `src/components/motion/PinnedProblems.tsx`), so the component re-renders during scroll. Any new scroll-linked component should use CSS (`position: sticky`, `animation-timeline` where supported) or an IntersectionObserver, not per-frame React state. Do not add GSAP, Lottie or a second animation library to home without measuring TBT before and after.
- [ ] **CLS from `.motion-ok`.** The head script adds `motion-ok` before paint and removes it after 4 s if `MotionRuntime` has not started (`src/app/layout.tsx` line 98). Styles under `.motion-ok` that change size (for example `.home-pin.pin-band { height: 280vh }`, the nowrap marquee in `home.css` lines 94 to 97) will shift layout if the class is removed late. New motion styles under `.motion-ok` may change only `opacity` and `transform`, never height, width, display or wrapping.
- [ ] **Reduced motion and no JavaScript.** Every new motion component must show all text and links with `prefers-reduced-motion: reduce` and with JavaScript off (the current pattern: hidden states only under `html.motion-ok`). Content inside `[data-reveal]` must be in the server HTML.
- [ ] **Infinite animations** (marquee, map pulses) keep `data-ambient` so they pause off screen.
- [ ] **Measure:** Lighthouse mobile on the preview deploy, home score not below 90, LCP 2.5 s or better, TBT not above 300 ms, CLS 0. Note the LCP element in the PR.

---

## 5. Site-wide messaging change: effects on meta descriptions and FAQ schema

### 5.1 How FAQ schema is built

FAQ schema is generated from the visible FAQ text, so changing the copy changes the schema with it. No separate schema edit is needed, but every source must be edited:

- Posts: `src/lib/post-faq.ts` turns each post's visible `## Questions people ask` section into FAQPage.
- Topic pages (solutions, industries, integrations, pricing): `src/components/pages/topic/TopicPageView.tsx` from the `faq` arrays in `src/content/pages/*.ts`.
- City pages: `src/components/pages/city/CityParts.tsx` (`CityFaq`) from each city page's items.
- Perth: its own FAQPage in `src/app/ai-implementation-perth/page.tsx` (line 84).
- The homepage FAQ is visible only and has no schema.

### 5.2 Prices: values are consistent, formats are not

Every one of our prices is A$1,000 (audit), from A$3,500 (build) and from A$490 (support). I found no other price of ours in `src` (other figures, such as A$1,500 to A$5,500 for a split system in `industries.ts` or agency ranges in the how-to-choose guide, belong to third parties and must not be "harmonised").

The support price is written four ways: "A$490 a month" (most, about 69 places), "A$490/month" (`src/app/how-it-works/page.tsx` meta description line 10 and H2 line 94, `src/components/ImplementationProcess.tsx` line 33, `src/components/pages/process/ProcessTimeline.tsx` line 52), "A$490/mo" (`src/components/Agency.tsx` line 26, OfferPath, shown on every page with `Closing`) and "A$490 per month" (`src/content/posts/ai-for-wa-small-businesses.md`). The style guide's own wording elsewhere is "a month"; picking that would need only the 6 outliers changed.

### 5.3 Step names: where they appear in meta descriptions and schema

| Step | Names in use | Meta descriptions affected | FAQ or other schema affected |
| --- | --- | --- | --- |
| 1. Call | "Book a Free Discovery Call" (`CallLink` in `src/components/Agency.tsx` line 11, and the header button in `src/components/Header.tsx` line 53), "free 20-minute call", "20-min discovery call" (OfferPath), "Free call", "Discovery call, free" (`pricing.ts` line 37), "free call" | `src/app/contact/page.tsx` line 14 ("free 20-minute discovery call"); `src/app/how-it-works/page.tsx` line 10 ("free 20-minute call"); `src/app/ai-implementation-brisbane/page.tsx` line 10 and `src/app/ai-implementation-sydney/page.tsx` line 9 ("Free call"); `src/content/pages/pricing.ts` line 11 ("a free call") | `pricing.ts` FAQ; `CityParts.tsx` line 71 ("20-minute call"); home FAQ (visible only) "What's included in the free call?" |
| 2. Audit | "AI Operations Audit", "A$1,000 audit", "fixed-scope audit", "Fixed-scope audit" (OfferPath), "paid audit" (`CityParts.tsx` line 71, home FAQ), "AI readiness and operations audit" | `src/app/ai-operations-audit/page.tsx` line 10; city descriptions for Adelaide, Perth, Melbourne, Brisbane, Sydney ("A$1,000 audit"); `pricing.ts` line 11; `src/content/posts/ai-operations-audit-checklist-australia.md` line 6; `src/content/posts/ai-implementation-cost-australia.md` line 6 | Service Offer `description: "Fixed-scope AI Operations Audit"` in `detailJsonLd` (`src/components/Agency.tsx` line 96); Organization `priceRange` "A$1,000 audit, builds from A$3,500" (`src/app/layout.tsx` line 65); `pricing.ts` FAQ "Do I need an AI audit first?" |
| 3. Build | "build", "builds from A$3,500", "Implementation, from A$3,500" (`pricing.ts` line 45), "Build · priced to your systems" (OfferPath), home FAQ "Implementation starts from A$3,500" | `src/app/ai-implementation/page.tsx` line 10; all five city descriptions; `pricing.ts` line 11; the cost guide and `ai-receptionist-cost-australia.md` line 6 | `/ai-implementation` Offer `minPrice: "3500"`; `priceRange` in layout |
| 4. Support | "support from A$490 a month", "optional support", "monthly support retainer" and "AI support retainer" | `src/app/how-it-works/page.tsx` line 10 ("optional support from A$490/month"); `pricing.ts` line 11; cost guide line 6 | `pricing.ts` FAQ "What does a monthly AI support retainer cover?" (line 112); cost guide FAQ heading "What does a monthly support retainer cover?" (`ai-implementation-cost-australia.md` line 122), both emitted as FAQPage |

### 5.4 SEO constraints on the renaming

- **Keep "AI readiness audit" on `/ai-operations-audit`** (its H1, line 12, and description, line 10) even if the step is called "AI Operations Audit" everywhere else. This was a round 3 decision (decision 2, "AI audit" row; Audit section 7 row 8: "ai readiness audit australia" impressions). Treat it as a description of the product, not a second name.
- **Do not scrub "implementation" from headings and titles** if step 3 becomes "build". "AI implementation" is a target term for home (P083) and `/ai-implementation` (P088), and it is in the site's default title and description (`src/app/layout.tsx` lines 38 and 41).
- **Meta descriptions must stay 155 characters or fewer** after renaming. The city descriptions are already 146 to 155 characters (Audit table), so a longer step name will push some of them over. Brisbane is at 155.
- **Questions in FAQ schema must match a visible question word for word.** Renaming "retainer" to "support" in `pricing.ts` or the cost guide changes the question text in both places, which is fine. Do not edit only one of them.
- **Changing visible text on a post counts as a real change**, so update `updated` (BRIEF hard rule 9) and let the sitemap pick it up. Do not bump `updated` on posts whose text did not change.
- **`priceRange` and Offer prices stay** as they are (A$1,000; min A$3,500); update only the wording of `priceRange` if the step names change.
- **Legacy offer names** ("System Care", USD course prices) live in `src/lib/commercialConfig.ts` and render only on redirected pages and on `/ai-implementation-os`, which is noindexed. No SEO action is needed. If the messaging team wants every live page clean, `/ai-implementation-os` is the only one still served.
- **After deploy:** add the changed commercial URLs to `docs/seo/pipeline/index-queue.md` (home, `/pricing`, `/how-it-works`, `/ai-operations-audit`, `/contact`, the city pages if their descriptions change), and run IndexNow, as in the round 3 release steps.

---

## Sources

- Google, [General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) (Primary), opened 5 Dec 2026.
- Google, [Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization) (Primary), opened 5 Dec 2026.
- Google, [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) and [AI optimisation guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (Primary), as recorded in `docs/seo/research/2026-12-03-best-practices.md`.
- Ahrefs, Louise Linehan, [Does schema help AI citations?](https://ahrefs.com/blog/schema-ai-citations/), 11 May 2026 (Study, vendor), opened 5 Dec 2026. Also the source for the searchVIU finding (second hand; the searchVIU original was not found).
- Search Engine Roundtable, Barry Schwartz, [ChatGPT and Perplexity treat structured data as text on a page](https://www.seroundtable.com/chatgpt-perplexity-structured-data-text-40862.html), 6 Feb 2026, reporting Mark Williams-Cook's test (Reporting), opened 5 Dec 2026.
- Kevin Indig via Search Engine Land, first 30% of a page and ChatGPT citations, as recorded in `best-practices.md` section 4.
- Internal: `docs/seo/ai-visibility/2026-12-03-engines-and-sources.md` (prompts 21, 24, 25), `docs/seo/pipeline/prompt-bank.md` (P083, P095), `docs/seo/pipeline/research/2026-12-03-gsc-bing-queries.md`, `docs/seo/research/2026-12-03-site-audit.md`, `docs/seo/gsc-baseline-2026-11-20.md`, `docs/seo/round-3-plan.md`, `docs/seo/round-2-plan.md`, `docs/seo/keyword-map.md`.
