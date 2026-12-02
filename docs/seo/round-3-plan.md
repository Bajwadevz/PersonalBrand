# SEO round 3 plan (3 December 2026)

Built from four research files dated 3 December 2026:
- `research/2026-12-03-site-audit.md` (cited below as **Audit**)
- `ai-visibility/2026-12-03-engines-and-sources.md` (**Engines**)
- `research/2026-12-03-au-market-and-demand.md` (**Market**)
- `research/2026-12-03-best-practices.md` (**Practice**)

Also read: `round-2-plan.md`, `offsite-kit.md`, `writing-style-guide.md`, `writer-brief.md`, `gsc-baseline-2026-11-20.md` (launch and indexing logs).

---

## One-screen summary

**The bet.** The site has no Australian clicks because the pages that could earn them are not in Google yet, not because more pages are missing. Round 2 added 11 pages and 9 of the commercial ones are "unknown to Google" or "discovered, not indexed" with 2 to 4 internal links each (Audit section 1, finding 1; section 3.2; section 5). Perplexity already reads the site and cited it 7 times; every other engine cited it 0 times (Engines, headline). So this round spends most effort on getting what exists indexed and clearly owned (internal links, de-cannibalisation, legacy clean-up), makes the short call-back path visible before the reader has scrolled 95% of the page, and adds only six new pages: the one seasonal page the demand data says is time-critical, and short "what this tool's AI does and what still needs connecting" pages that engines cite for software prompts. Off-site, the owner fixes his LinkedIn identity and sends a handful of evidence-based list inclusion emails, because competitor-run lists and vendor directories are where AI answers draw names from (Engines section 5).

**The 10 actions, in priority order**

| # | Action | Who | Due |
| --- | --- | --- | --- |
| 1 | Internal link push to the 9 unindexed round 2 pages and the new pages: in-content links from indexed pages, home link rows, footer trade and software lists, richer /industries and /integrations hubs, topic-matched commercial link in every post template | Engineer, Writer A, Writer B | Wave 1, 9 Dec |
| 2 | Conversion: "Request a call back" jump link after the first section of every topic, city and post page, a mobile sticky call-back button, and /contact cut from 8 required fields plus a time grid to 4 plus one tap ("any time this week") | Engineer | Wave 1, 9 Dec |
| 3 | Christmas and January call cover guide, live and requested for indexing by 9 Dec | Writer A | Wave 1, 9 Dec |
| 4 | Privacy Act automated-decision post updated for the 10 Dec start; owner sign-off decides whether it goes indexable (stays noindex otherwise) | Writer B, owner | Draft 7 Dec, sign-off 9 Dec |
| 5 | De-cannibalise: the Xero HubSpot guide owns its topic and answers "who can build this in Australia" with a price; /pricing stops repeating the cost guide's FAQs; one owner per receptionist intent | Writer A, Writer B | Wave 1 |
| 6 | Legacy clean-up: noindex 11 off-ICP URLs, 308 four more, prune the sitemap, www to apex 308 | Engineer, Writer B | Wave 1 |
| 7 | Entity: one definition sentence on home and about, Person, Organization and ProfilePage schema from one identity constant. LinkedIn stays as set on 1 Dec (see the LinkedIn rule in decision 7) | Engineer | Wave 1 |
| 8 | City pages kept and strengthened with state-specific material, an after-hours section and links to the trade and software pages; Perth gets the business process automation section its queries ask for | Writer A | Wave 2, 17 Dec |
| 9 | Software explainers: new /integrations/myob, new Xero JAX post, ServiceM8 Phone Agent comparison, simPRO and Cliniko pages checked and linked, new quote follow-up guide replacing an off-ICP post | Writer B | Wave 2, 17 Dec |
| 10 | Off-site: owner checklist and ready-to-paste copy (5 profiles, 6 list emails, one journalist pitch; no LinkedIn changes); Bing sitemap resubmit and IndexNow check | Off-site specialist, owner | Doc by 6 Dec; owner by 13 Dec |

**What to measure** (full plan at the end)

| Check | Baseline (source) | 20 Dec: we want to see | 20 Jan: we want to see |
| --- | --- | --- | --- |
| Round 2 and 3 commercial URLs on Google (URL Inspection) | 9 round 2 URLs not indexed (Audit 3.2) | At least 7 of the 9 indexed; wave 1 new pages discovered | All indexed, or a specific reason for each one that is not |
| AU impressions, 7 days (GSC) | 282, position 41.3 (Audit 2.1) | Not lower | Higher, with impressions on at least 3 of: plumbing, electricians, Xero integration, Sydney, Melbourne, Brisbane, Adelaide |
| AU clicks, 28 days | 0 (Audit 2.1) | Any | At least 1 |
| Xero HubSpot guide, AU position | about 23 (Audit 2.7) | Holding | 15 or better |
| Bing sitemap URLs and Copilot citations | 74 URLs, 0 citations (Audit 3.4) | 85 or more URLs read | Copilot AI Performance above 0 |
| AI panel, non-brand answers citing bajwaa.dev | 7 of 136, Perplexity only (Engines 8) | Perplexity still citing; prompt 24 right in Copilot | A second engine citing |
| Call-back and booking form starts and submits (Vercel Analytics) | Pull 1 to 8 Dec counts before wave 1 | Mid-page and sticky entries recorded | At least one Australian enquiry from search or AI |

---

## Decisions, with reasons and evidence

### 1. City pages: keep all five, strengthen each with local substance, add no more, and set a merge test for 20 February

- **Evidence against merging now.** Sydney and Melbourne are already on Google; Brisbane and Adelaide are "unknown to Google", not rejected, and were requested for indexing only on 3 December (Audit 3.2; `gsc-baseline-2026-11-20.md`, batch of 3 Dec). The pages share 9 to 14% of their text, mostly the template form, price and FAQ blocks, and "neither crosses a doorway-page threshold" (Audit 6.2). Each already carries state data the others do not: ABS small business counts by area, time zone and daylight saving rules, regional notes, city search volumes for each job tool (the Brisbane file shows this).
- **Evidence for caution.** Doorway abuse turns on similarity, not count; five pages that "funnel to the same booking link" and differ by city name fit Google's example (Practice section 1). City titles use one two-term formula in five orders and all lead with "AI consultant" or "AI agency", competing with /ai-implementation, which had 1 impression in 28 days (Audit 6.1, 7). Codingclave runs 22 Australian city pages (Market section 4): that is the pattern to avoid, not copy.
- **Decision.** Keep the five, add none. Each page gets material a reader in another state would not get: (a) the state's own rules and programs (the state's surveillance devices Act named and linked with "get advice", the Digital Solutions provider for that state, state grants or pilots such as SA's AI Capability Pilot waitlist and WA's SBDC Growth Grants round 2); (b) the job software that state searches for most (simPRO takes a larger share in SA, WA and Qld; Cliniko is strongest in NSW and Vic: `research/2026-12-keyword-demand-by-city.md`, line 257), linking to that software's integration page; (c) an after-hours and overflow call section, because "answering service" plus Sydney, Melbourne, Brisbane or Adelaide ran at 50 to 70 searches in November 2025 against about 10 in other months (Market 2.2 row 3). FAQs that repeat across the five are cut so each FAQ is local. Titles go city-first so /ai-implementation keeps the national "AI consultant" term (Audit section 7, row 1).
- **Merge test (no action this round).** On 20 February 2027, any city page that is indexed but has had 0 Australian impressions for 28 days is merged into /ai-implementation with a 308: `/ai-implementation-brisbane` to `/ai-implementation`, `/ai-implementation-adelaide` to `/ai-implementation` (same rule for Sydney and Melbourne). Its footer, home and sibling links come out with it. Perth is exempt: it takes 48% of AU impressions (Audit finding 3).

### 2. Cannibalisation fixes

| Topic | Owner from now on | Change on the other pages | Evidence |
| --- | --- | --- | --- |
| Xero HubSpot integration | /blog/hubspot-xero-integration-guide | /integrations/xero: delete the FAQ "Does HubSpot integrate with Xero?", cut the "HubSpot to Xero" card and the two HubSpot gap bullets to two sentences that link to the guide, change its answer block from "ServiceM8 or HubSpot to Xero" to ServiceM8 and Tradify to Xero. /integrations/xero owns "xero automation", "servicem8 xero", "xero integrations". The guide adds a "Who can build a Xero HubSpot integration in Australia?" section with our price, because Perplexity read the guide for prompt 12 and still named other builders whose pages answered "who" (Engines, "The seven bajwaa.dev citations") | Audit finding 4, section 7; Engines prompt 12 |
| AI automation cost | /blog/ai-implementation-cost-australia | /pricing: remove "How much does AI automation cost in Australia?" and "What hidden costs come with AI tools?" from its FAQ; change the H1 from "Pricing" to a named H1 (see Writer B). The cost guide adds "AI consultant cost" wording, which Google is already testing it for (position 74). In the post template, cost posts link to /pricing instead of to themselves | Audit finding 7, section 7 |
| AI receptionist set | /solutions/ai-receptionist: "AI receptionist Australia", "AI answering service", "AI receptionist for small business Australia" (90 in Oct 2026), "AI voice agent Australia" (70). /blog/ai-receptionist-cost-australia: cost and price. /blog/virtual-receptionist-vs-ai-receptionist-australia: "virtual receptionist", "phone answering service" year-round. New Christmas guide: holiday and after-hours cover only. Missed-call post: text-back | Cost guide links to the solution page near the top with the anchor "AI receptionist". Comparison guide drops "AI answering service" from its description. "Will customers know it's AI?" stays only on the solution page and comes off plumbing, electricians and clinics | Audit section 7 rows 6; Market 2.2 rows 1 to 10 |
| AI consultant | /ai-implementation (national) | City titles city-first. Home intro links to /ai-implementation with the anchor "AI consultant". The how-to-choose guide links to / with "AI automation agency" | Audit section 7 rows 1 and 2 |
| Business process automation Perth | /solutions/business-process-automation (national), /ai-implementation-perth (Perth) | Perth page gets a "Business process automation in Perth" section linking to the solution page; the solution page links back with "business process automation in Perth" | Audit section 7 row 4: 21 impressions at 58.4 |
| AI audit | /ai-operations-audit | H1 includes "AI readiness audit"; quiz noindexed | Audit section 7 row 8 |
| n8n | /integrations/n8n | /tools/workflow-finder noindexed | Audit section 7 row 9 |
| "[tool] AI" explainers | The integration page for each tool (ServiceM8 and simPRO already have "AI: what is built in and what to add" pages) | No separate "ServiceM8 AI" or "simPRO AI" posts. Xero is the exception: "xero jax" (140) is a distinct informational question, so it gets one post and /integrations/xero's JAX card shrinks to two lines linking to it | Practice section 3 (Google warns against separate pages for fan-out variations); `2026-12-keyword-demand-by-city.md` line 140 |

### 3. Legacy pages, per URL

| URL | Decision | Reason (Audit section 8 unless noted) |
| --- | --- | --- |
| /ai-implementation-os | **Noindex, follow** now. Change `/product` to 308 to `/ai-implementation` instead of into this page. 308 the page itself to /how-it-works once the owner retires the course | USD course waitlist; confuses engines about what the agency sells |
| /services/websites | **Noindex, follow**; remove the two internal links to it (`DemoKit.tsx`, `WorkWithMe.tsx`) | Fictional website concepts; trust risk if quoted |
| /workflows | **308 to /work**; out of the sitemap | Thin, orphaned, duplicate of /work |
| /tools | **Rewrite** as a hub for the missed-call calculator and the ROI calculator; link from the footer | Orphaned hub; calculators fit the ICP |
| /tools/email-openers, /tools/discovery-question-bank, /tools/lead-enrichment-script, /tools/prompt-library, /tools/routing-logic-builder, /tools/stack-builder, /tools/workflow-finder | **Noindex, follow**; out of the sitemap; keep live | Off-ICP, thin, 1 inlink each |
| /tools/readiness-quiz | **Noindex** and out of the sitemap until rebuilt (round 4) | 97 words, crawled not indexed |
| /tools/missed-call-calculator, /tools/roi-calculator | **Keep**. Retitle the missed-call tool "Missed call cost calculator for trades" (Market row 21) | On-ICP |
| /work/ai-lead-research-pipeline, /work/outbound-automation-crm-sync, /work/salesforce-crm-hygiene-agent | **Keep**, list after the trade, HVAC and clinic studies, add Article dates | Real delivery proof |
| /work/small-business-sales-os | **Keep**; show "US$59"; link to /solutions/crm-automation | Currency should be explicit |
| /blog/clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach | **Keep**, no further investment; absorbs the next two | Highest-ranking page, off-ICP traffic |
| /blog/automate-sales-outreach-ai-playbook, /blog/ai-lead-research-system-make-openai | **Merge into the Clay post and 308 to it** | Google declined both |
| /blog/ai-automation-for-sales-professionals-a-practical-guide | **Rewrite** as /blog/quote-follow-up-automation-tradies and **308** | Quote follow-up is an ICP problem with weak AU results (Market rows 23, 24) |
| /blog/how-to-use-gpt4o-in-make-com-guide | **Keep**; add links to /integrations/n8n and /solutions/business-process-automation | 63 impressions at 19 |
| The 7 "operators"-slug posts already rewritten for Australian owners | **Keep, slugs unchanged**; each gets one link from a service or industry page (link table below) | Discovery problem, not topic problem |
| /blog/ai-call-recording-laws-australia, /blog/privacy-act-automated-decisions-small-business | **Keep noindex** until the owner signs each one off. Not added to the sitemap while noindex (this overrides Engines' note that the call-recording guide is "missing from sitemap.xml") | Owner's standing rule |
| /work-with-me, /services/system-care, merged 2025 posts | No action | 308s are correct |

### 4. Indexing push

- **Why links first.** Google discovered /industries/plumbing from the sitemap with "referring page: None detected" (Audit 3.2). The pages Google has indexed are the ones with links. Every link below goes from a page that is already on Google (Audit 3.1 and 3.2) to a page that is not, with descriptive anchor text.
- **Site-wide.** Footer gains two short lists: "Trades" (air conditioning, plumbing, electricians, builders, clinics) and "Software" (ServiceM8, simPRO, Xero, MYOB, Cliniko, n8n), plus "Tools". Home gains the same two rows in content. /industries and /integrations get a 150 to 250 word intro and a "which page fits you" table (Audit section 6.2, fix 20).
- **Post template.** The fixed "reduce manual CRM updates" slot on all 39 posts becomes a topic-matched commercial page per post (mapping in the Engineer package). The cost-guide slot stays, except on cost posts, where it points to /pricing (Audit fixes 7 and 8).
- **Sitemap.** `lastmod` per page from the real change date (topic pages from their `checked` date, posts from `updated`, everything changed in this round from its deploy date). Remove every noindexed URL and /workflows. Do not add the noindexed legal guides.
- **Google.** After each deploy, inspect first and request indexing only for URLs that are still not on Google, in the order in the Owner actions table. Quota is about 11 a day (`gsc-baseline-2026-11-20.md`). Drop /tools/* from the scheduled 4 December batch.
- **Bing and IndexNow.** After each deploy run `npm run indexnow` with the changed URLs. Owner resubmits the sitemap in Bing Webmaster Tools (last read 30 Nov, 74 URLs) and checks that IndexNow submissions appear (Audit 3.4). IndexNow does not reach Google (Practice 7).

### 5. Conversion

Evidence: the call-back form (name, phone, problem, consent) is the shortest path but sits at about 95% of page depth; /contact asks 8 required fields plus 1 to 3 slots from a 15-box grid; there is no phone number (Audit section 9).

- **Mid-page entry.** After the answer block on topic pages, after the hero section on city pages, and after the first section of every post: one line, "Want us to call you? Request a call back", jumping to the existing form at the end. Keep one form per page (a second form would duplicate IDs and split analytics).
- **Mobile sticky button.** A small fixed "Call back" button on phones that appears after the hero and hides when the form is on screen. No layout shift.
- **/contact.** Required: name, email, the task, consent, and either 1 to 3 time slots or the new one-tap "Any time this week". Time zone defaults from the browser. Company, region and team size become optional. Add an optional "How did you hear about us?" select that includes "ChatGPT or another AI assistant" (Practice section 8: this catches AI traffic analytics files as Direct).
- **Phone number.** Owner decision (see the end). The Engineer builds the `tel:` link, footer line and schema `telephone` behind a constant that stays empty, so nothing shows until the owner supplies a number.
- **Measurement.** Existing Vercel Analytics events (`cta_click`, `booking_link_open`, `lead_form_start`, `lead_form_submit_success`, `callback_form_start`, `callback_form_submit_success`, plus errors). New entries use `cta_click` with `cta` = `callback_jump` or `callback_sticky`. Traffic is too low for a split test, so compare counts before (1 to 8 Dec) and after.

### 6. New content (capped at six new URLs)

Time-critical first. Two of the six (/integrations/simpro and /integrations/cliniko) were written today and only need checking and links.

| # | URL | Why now | Owner | Wave |
| --- | --- | --- | --- | --- |
| N1 | /blog/christmas-january-call-cover-australia | Answering-service demand peaks October to December and city "answering service" searches spike in November (Market finding 1, section 5). Must be indexed before about 20 December to be useful | Writer A | 1 |
| N2 | /integrations/simpro (exists, uncommitted) | simPRO Group shipped Lightning, RAIN and JustDo in 2026; owners now search "simpro ai ..." (Market 1.4, row 13). /integrations/simpro was a 404 when VibeZero's simPRO page was cited by four engines (Engines 5) | Writer B (check) | 1 |
| N3 | /integrations/cliniko (exists, uncommitted) | "cliniko api" 170, "cliniko integrations" 70, "cliniko ai" 30 (`2026-12-keyword-demand-by-city.md` lines 143 to 146); Cliniko's help centre won prompt 11 in every engine (Engines 6) | Writer B (check) | 1 |
| N4 | /integrations/myob | "myob ai" 70 and rising 75% (`2026-12-keyword-demand-by-city.md` line 142); MYOB AI BAS and Smart Invoice Reminders launched 2026 (Market 1.4); no MYOB page exists although every profile lists MYOB | Writer B | 2 |
| N5 | /blog/xero-jax-explained | "xero jax" 140 rising, "jax xero" 110, "xero ai agent" 30 (`2026-12-keyword-demand-by-city.md` line 140; Market row 40); XeroForce month-end agent launched 19 Aug 2026 | Writer B | 2 |
| N6 | /blog/quote-follow-up-automation-tradies (replaces the sales-professionals post) | "quote follow up email template", "quote follow up automation", "quote follow up system" are top autocomplete results with only US vendor pages ranking (Market rows 23, 24; section 3.1) | Writer B | 2 |

**Not this round (round 4 backlog, with the month the data says to publish):** invoice chasing in Xero and MYOB (February), Cliniko vs Halaxy vs Splose vs Zanda (February), grants refresh (February), tradie admin: VA, office manager or automation (March), readiness quiz rebuild, the original missed-call survey of Australian trades (Practice rule 18), /integrations/hubspot (only if the guide is still not named for prompt 12 by 20 January). The software comparison refresh is a January update to an existing post (Writer B, due 12 January), not a new page.

### 7. AI search and entity

- **Definition sentences (use word for word on the site and in every profile):**
  - Organisation: "bajwaa.dev is an AI automation agency for Australian businesses with 5 to 50 staff, founded by Shahzaib Bajwa. It sets up AI receptionists, enquiry follow-up and admin automation around the software a business already uses, such as ServiceM8, simPRO, Xero, MYOB, HubSpot and Cliniko, and delivers the work remotely across Australia."
  - Person: "Shahzaib Bajwa is the founder of bajwaa.dev, an AI automation agency for Australian businesses with 5 to 50 staff."
  - Home: the organisation sentence as the first paragraph under the H1 (replacing the current lead, which says the same thing less exactly). About: the person sentence as the first line, and the H1 becomes "Shahzaib Bajwa, founder of bajwaa.dev" (current H1 "Built by someone who has carried the pipeline." is sales-era, Audit 6.1).
- **Schema.** One identity constant feeds Organization, ProfessionalService and Person. Organization: `description` = organisation sentence; `knowsAbout` adds ServiceM8, simPRO, AroFlo, Tradify, Cliniko (Audit fix 22); `telephone` only if the owner supplies one. Person: `description` = person sentence, `jobTitle` "Founder", `knowsAbout`, `sameAs` = `https://www.linkedin.com/in/shahzebbajwa/` (correct, keep) and `https://github.com/Bajwadevz` until the owner names a canonical GitHub. /about gets `ProfilePage` with `mainEntity` = the Person `@id` (Practice section 5). Organization `sameAs` gains Crunchbase and Clutch URLs as the owner creates them (one-line additions to the constant). No `alternateName` with the "Shahzeb" spelling: no engine used it on 3 Dec (Engines headline).
- **Wrong descriptions.** Copilot guessed the domain belongs to "Dev Bajwa"; Perplexity described him as a Dubai-based account executive at Motive from LinkedIn profiles; Google engines described other men of the same name (Engines headline, prompt 25). The fixes are off-site sources the engines read: directory and list profiles that use the organisation sentence, and Bing seeing the site (sitemap resubmit). **LinkedIn rule (owner, 1 Dec 2026, overrides this plan):** LinkedIn must keep working for his career. His headline stays "Commercial Technology Manager at Bayzat | AI Automation | bajwaa.dev", bajwaa.dev stays under Projects (not Experience), there is no bajwaa.dev company page, no "Founder, bajwaa.dev" role, and LinkedIn posts never pitch bajwaa.dev. The Perplexity description from old LinkedIn data (Motive) will refresh from the 1 Dec profile update over time. Organization `sameAs` does not get a LinkedIn company page. The site does not mention his day job and says nothing new about location unless the owner decides to (see decisions).
- **llms.txt and Markdown copies: no.** Google says Search ignores llms.txt and Markdown versions; there is no citation evidence; Cloudflare's Markdown feature serves coding agents, not search crawlers (Practice section 4). /llms.txt stays 404.
- **Crawler check.** After wave 1, fetch key pages with `curl -A "GPTBot"`, `"PerplexityBot"`, `"OAI-SearchBot"`, `"Claude-SearchBot"`, `"bingbot"`: body text, prices, FAQ answers and nav links must be in the raw HTML, and Vercel Firewall must not challenge them (Practice section 7).

### 8. Off-site

- **No Google Business Profile.** Online-only businesses are ineligible and virtual offices are banned (Practice section 2, Google eligibility pages). Concede the map pack.
- **Bing Places: only if eligible.** It needs a real address for verification (Engines section 5, rank 2). If the owner's only real address is not a place he does business from, or is outside Australia, skip it. Never use a virtual or borrowed address.
- **Re-ranked targets** (Engines section 5, evidence from real engines on 3 Dec): Workvolve lists (7 answers), Truespeak lists (5), Lilach Bullock (4), Cipher Projects (2), AI Automation DB (2), Find AI Consultants (1, needs a published ABN), Cofounderbase (2, route unverified), aistaff.au as a set-up partner (cited for ServiceM8 receptionist prompts), Receptionist Compare, F6S and GoodFirms (Copilot), LinkedIn articles (9 URLs in AI Overview), YouTube demos (8 URLs in AI Overview). The National AI Centre directory and Clutch drew 0 citations, so they drop to "cheap credibility profile" (Clutch) and "when registrations reopen" (NAIC).
- **Never:** pay for placement or featured listings (aistaff.au A$99 a month, Top Local A$89 a month, Clutch Verified), post reviews or Reddit content not from a real customer or from Shahzaib under his own name, or claim partner status not held.

### 9. Technical

| Item | Decision | Evidence |
| --- | --- | --- |
| www.bajwaa.dev serves 200 copies | 308 to apex: a host-based redirect in `next.config.ts` (Engineer), and the owner sets the Vercel domain to redirect if he prefers it at the domain level | Audit finding 9 |
| BreadcrumbList missing on 39 posts and /, /blog, /work, /how-it-works, /contact, /tools | Add to posts (Home > Insights > post) and to /blog, /work, /tools | Audit 4.5 |
| Case study Article schema lacks dates and image; `about` holds generic `Thing` | Add datePublished, dateModified, image; drop the `Thing` entries | Audit 4.5 |
| Meta descriptions over 155 | Trim /work/hvac-enquiry-response-system (171), /ai-operations-audit (157), /blog/what-is-agentic-ai-operators-explained (157) | Audit 6.1 |
| Response headers | Add `x-content-type-options: nosniff`, `referrer-policy: strict-origin-when-cross-origin` | Audit 4.3 |
| Home LCP and TBT | Not this round (score 90, low priority) | Audit 4.4 |
| Search Console "Search generative AI" control | Owner confirms "include" | Practice section 7 |

---

## Work packages

Rules for everyone:
- Follow `docs/seo/writing-style-guide.md`. No em or en dashes, no spaced hyphen as a dash, Australian spelling, sentence case, banned-word list. Run `npm run check:copy` on every file you touch.
- Never invent a client, number, quote or result. Never label work "anonymised". Every statistic and vendor feature gets a source link and the date you checked it. If you cannot verify a claim at its source, leave it out.
- Remote delivery only: no office, address, local team or site visits anywhere.
- Edit only the files in your package. Do not commit, push, deploy or run IndexNow. Hand back to the lead.
- Wave 1 items are due 8 December (deploy 9 December). Wave 2 items are due 16 December (deploy 17 December). Finish and hand in wave 1 items in a file before starting wave 2 items in the same file, and say in your report which items are in each hand-in.

### Engineer (code files only)

**Files (exclusive):**
- `next.config.ts`
- `src/app/sitemap.ts`
- `src/app/layout.tsx`
- `src/lib/site-identity.ts` (new: definition sentences, `sameAs` lists, `PHONE` constant left empty, `knowsAbout`)
- `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/ai-implementation/page.tsx`, `src/app/how-it-works/page.tsx`, `src/app/contact/page.tsx`
- `src/app/solutions/business-process-automation/page.tsx`, `src/app/solutions/crm-automation/page.tsx`
- `src/app/ai-operations-audit/page.tsx`, `src/app/ai-implementation-os/page.tsx`, `src/app/services/websites/page.tsx`, `src/app/workflows/page.tsx`, `src/app/product/page.tsx`
- `src/app/work/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/app/work/small-business-sales-os/page.tsx`, `src/lib/case-studies.ts`
- `src/app/tools/page.tsx` and every `page.tsx` under `src/app/tools/` (the 7 sales tools, `readiness-quiz`, `missed-call-calculator`; leave the calculators' client components and `model.ts` alone)
- `src/app/blog/[slug]/page.tsx`, `src/app/blog/page.tsx`, `src/lib/insight-guides.ts`, `src/lib/post-service-links.ts` (new)
- `src/components/Footer.tsx`, `src/components/SiteChrome.tsx`, `src/components/Agency.tsx`, `src/components/pages/city/CityParts.tsx`, `src/components/pages/topic/TopicHub.tsx`, `src/components/pages/topic/TopicPageView.tsx`, `src/components/pages/topic/registry.ts`
- `src/components/CallbackForm.tsx`, `src/components/StickyCallback.tsx` (new), `src/components/ContactForm.tsx`, `src/components/inbound/CallTimePicker.tsx`
- `src/lib/lead-intake.ts`, `src/lib/discovery.ts`, `src/lib/crm-hubspot.ts`, `src/lib/funnel-events.ts`, `src/app/api/leads/route.ts`, `src/lib/__tests__/*`
- `src/app/demos/_shared/DemoKit.tsx`, `src/components/sections/WorkWithMe.tsx`
- `scripts/indexnow.mjs` (only if it cannot already take a list of URLs)

**Wave 1 (due 8 Dec)**
1. **Redirects** in `next.config.ts` (all `permanent: true`, which Next serves as 308): `/workflows` to `/work`; `/blog/automate-sales-outreach-ai-playbook` and `/blog/ai-lead-research-system-make-openai` to `/blog/clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach`; `/blog/ai-automation-for-sales-professionals-a-practical-guide` to `/blog/quote-follow-up-automation-tradies` (add this one in wave 2, when the new post exists); change `/product` to `/ai-implementation`; host redirect from `www.bajwaa.dev` to `https://bajwaa.dev/:path*`. Add the two security headers. Add the retired slugs to `redirectedPosts` in the sitemap.
2. **Noindex, follow** (metadata `robots`): /ai-implementation-os, /services/websites, the 7 sales tools, /tools/readiness-quiz. Remove the /services/websites links in `DemoKit.tsx` (point to /contact) and `WorkWithMe.tsx`. Confirm nothing in nav or footer links to /ai-implementation-os.
3. **Sitemap:** remove noindexed URLs and /workflows; per-page `lastmod` (topic pages from `checked`, posts from `updated`, this round's changed TSX pages from their deploy date). Keep the noindex filter for posts.
4. **Identity and schema:** create `src/lib/site-identity.ts`; `layout.tsx` reads it (Organization `description`, `knowsAbout` with ServiceM8, simPRO, AroFlo, Tradify, Cliniko added; Person `description`, `knowsAbout`, `sameAs`; `telephone` and `contactPoint.telephone` only when `PHONE` is set). /about: H1 "Shahzaib Bajwa, founder of bajwaa.dev", person sentence first, `ProfilePage` JSON-LD. Home: organisation sentence as the lead paragraph; in the intro, the words "AI consultant" link to /ai-implementation. Do not mention any employer other than bajwaa.dev.
5. **Links (in-content, descriptive anchors):**
   - Home: a "Trades we work with" row (5 industry pages) and a "Software we connect" row (/integrations/servicem8, simpro, xero, myob (wave 2), cliniko, n8n); a link to /blog/how-to-choose-ai-automation-agency-australia ("how to choose an AI automation agency"); a link to /blog/hubspot-xero-integration-guide ("Xero HubSpot integration").
   - /ai-implementation: links to /integrations/xero, /integrations/n8n, /blog/how-to-choose-ai-automation-agency-australia, /blog/what-is-agentic-ai-operators-explained, /blog/ai-productivity-systems-for-small-teams.
   - /how-it-works: /blog/designing-ai-workflows-that-actually-ship.
   - /solutions/business-process-automation: "business process automation in Perth" to /ai-implementation-perth; /blog/prompt-engineering-vs-ai-systems-operators.
   - /solutions/crm-automation: /blog/hubspot-xero-integration-guide in its first section; /blog/quote-follow-up-automation-tradies (wave 2).
   - /work: trade, HVAC and clinic studies first, B2B ones after; a Perth link. /about: a Perth link. /work/clinic-call-tracking-crm (in `case-studies.ts`): link to /industries/clinics and /integrations/cliniko. /work/small-business-sales-os: "US$59", link to /solutions/crm-automation.
   - Footer: "Trades" and "Software" lists and a "Tools" link.
   - Hubs (`TopicHub.tsx` or `registry.ts`): a 150 to 250 word intro per hub and a "which page fits you" table (row per page: who it is for, the problem, the page). Write it to the style guide; plain facts from the pages themselves.
6. **Post template:** BreadcrumbList on every post; replace the fixed "reduce manual CRM updates" slot with a topic-matched link from `src/lib/post-service-links.ts`, keyed by slug, falling back by tag (Trades to /industries, Integrations to /integrations, CRM to /solutions/crm-automation, Costs to /pricing, Compliance to /solutions/ai-receptionist, Getting started to /ai-operations-audit). Overrides: receptionist, missed-call, speed-to-lead and lead-response posts to /solutions/ai-receptionist; hubspot-xero guide to /integrations/xero; servicem8-vs-tradify to /integrations/servicem8; n8n-vs-make-vs-zapier and the booking workflow post to /integrations/n8n; ai-for-wa-small-businesses to /ai-implementation-perth; ai-stack-selection-guide to /integrations; quote follow-up post to /industries/builders; Christmas post to /solutions/ai-receptionist. On cost posts the cost-guide slot shows /pricing.
7. **Conversion:** `id="callback"` on the call-back section; a jump line after the answer block (`TopicPageView.tsx`), after the hero (`Agency.tsx` `DetailPage`, which covers the five city pages without touching their files), and after the first section of each post; `StickyCallback.tsx` mounted in `SiteChrome.tsx` on pages that have the form, phones only, hidden when the form is in view. Both fire `cta_click` with `cta` = `callback_jump` or `callback_sticky` and the page type. /contact: required fields cut as in decision 5 (client and `lead-intake.ts` validation and tests, CRM subject falls back to the name when company is empty), "Any time this week" option, optional "How did you hear about us?" stored as an allowlisted value. Phone: render `tel:` in footer and /contact only when `PHONE` is set.
8. **Small fixes:** /ai-operations-audit H1 includes "AI readiness audit" and description of 155 characters or fewer; /work/hvac-enquiry-response-system description 155 or fewer; case study Article schema dates and image, drop the `Thing` entries; missed-call calculator title "Missed call cost calculator for trades"; /tools rebuilt as a two-calculator hub with a short intro.

**Wave 2 (due 16 Dec):** the sales-professionals redirect; the MYOB link in the home software row and footer (once Writer B's entry exists); BreadcrumbList on /, /blog, /work, /tools.

**Done means:** `npm run lint`, `npm run build` and the lead-intake tests pass; `curl -A "GPTBot"` on a local production build shows the new links and text in raw HTML; a callback and a contact submission on a preview deploy reach `/api/leads` (lead tests the live form once after deploy).

### Writer A: receptionist, trades and cities (content only)

**Files (exclusive):**
- `src/app/ai-implementation-perth/page.tsx`, `src/app/ai-implementation-sydney/page.tsx`, `src/app/ai-implementation-melbourne/page.tsx`, `src/app/ai-implementation-brisbane/page.tsx`, `src/app/ai-implementation-adelaide/page.tsx` (copy, data constants and in-copy `<Link>`s only; do not change imports, components or layout)
- `src/content/pages/industries.ts` (keep today's uncommitted clinics link)
- `src/content/pages/solutions.ts`
- `src/content/posts/christmas-january-call-cover-australia.md` (new)
- `src/content/posts/missed-call-text-back-systems-home-services.md`, `ai-receptionist-cost-australia.md`, `virtual-receptionist-vs-ai-receptionist-australia.md`, `ai-for-wa-small-businesses.md`, `speed-to-lead-2026-service-businesses.md`, `ai-lead-response-service-businesses-10-day-build.md`, `what-is-agentic-ai-operators-explained.md`

**N1 (wave 1, due 8 Dec): /blog/christmas-january-call-cover-australia**
- File: `src/content/posts/christmas-january-call-cover-australia.md`. `date` and `updated`: the publish date. Tags: Trades, Costs. No year in the slug, so the page can be refreshed each December.
- Targets: "phone answering service" (390 average, 880 in Oct 2026), "answering service australia" (40, 110 in Nov 2025), "answering service sydney / melbourne / brisbane / adelaide" (10 each, 50 to 70 in Nov 2025), "after hours answering service" (autocomplete only), "christmas closure message to customers" (autocomplete; Trends 7.5 in December against under 1 most months), "hvac answering service" (10, 20 in Nov and Dec 2025). Source: Market 2.2 rows 1 to 3, 7, 8, 48 and section 5.
- Page type: seasonal buyer's guide with a priced comparison table and copy-ready scripts. Title around "Christmas and January call cover for trades and clinics".
- Answer-first passage idea: when most businesses slow down (about 20 December to mid-January), the four ways to cover calls, each with a verified starting price (roster with call forwarding to a mobile; a human answering service; an AI receptionist product or ServiceM8's Phone Agent; missed-call text-back), the one most 5 to 20 staff trades should pick, and the date by which to set it up and test it with a few real calls.
- Sections: the closure dates and public holidays to plan around; options table (monthly cost, set-up time, what the caller hears, what lands in your job software, how it handles an emergency); a one-week set-up checklist; closure message scripts (voicemail greeting, SMS auto-reply, email auto-reply, website banner) written plainly; emergency and on-call calls (air conditioning peaks in December and January: "aircon service" Trends 61 and 64; emergency plumbing and electrical peak in winter, so say on-call cover is about rosters, not volume); rules to know (SMS Sender ID Register from 1 July 2026: unregistered branded SMS shows as "Unverified"; call recording consent differs by state, link the legislation, get advice); where bajwaa.dev fits, honestly: a connected build takes about 10 working days, so anything started after early December goes live in January, and for most businesses a self-serve option is the right Christmas fix; when not worth it; questions people ask ("How much does an answering service cost per month?", "Can AI answer my calls over Christmas?", "What should my Christmas closure message say?", "Will an answering service put jobs into ServiceM8?"); sources.
- Links out: /blog/virtual-receptionist-vs-ai-receptionist-australia (year-round comparison), /solutions/ai-receptionist, /blog/missed-call-text-back-systems-home-services, /industries/air-conditioning, /industries/plumbing, /integrations/servicem8, /tools/missed-call-calculator.
- Links in (add in wave 1): /solutions/ai-receptionist, /industries/air-conditioning, /industries/plumbing, /industries/electricians, /blog/missed-call-text-back-systems-home-services, /blog/ai-receptionist-cost-australia, /blog/virtual-receptionist-vs-ai-receptionist-australia; city pages in wave 2.
- Verify at source and date: Vodafone Business Answering pricing (Market says from A$22 a month minimum); aistaff.au price index (entry plans from A$19 a month; 55 vendors, 47 with AUD prices); ServiceM8 Phone Agent plan requirement and price (Market cites an aistaff.au estimate of A$49 for 100 calls: confirm on ServiceM8's own page or drop it); BizEdge, MissedCalls.com.au text-back prices; ACMA Sender ID Register article (June 2026); business.gov.au festive closure guidance; public holiday dates per state. **Owner input:** the dates he will reply to enquiries over the break. Do not invent a seasonal offer or discount; if the owner gives one, add it.

**Wave 1 edits**
- `solutions.ts` (/solutions/ai-receptionist): exact phrases "AI receptionist for small business Australia" (90 in Oct 2026) and "AI voice agent" in a heading or the first section (Market rows 6, 9); links to /industries/plumbing, /industries/electricians, /blog/virtual-receptionist-vs-ai-receptionist-australia, the Christmas guide, /blog/ai-lead-response-service-businesses-10-day-build. Keep "Will customers know it's AI?" here.
- `industries.ts`: remove "Will customers know it's AI?" from plumbing, electricians and clinics. Air conditioning: a "Summer overflow and after-hours calls" section (Market row 8, section 5) and a link to the Christmas guide. Plumbing and electricians: one trade-specific section each to cut the 24% shared text (plumbing: emergency call triage and the job details a plumber needs before attending; electricians: compliance certificates and paperwork after the job, licence numbers on quotes; verify any rule at the state regulator and link it) and exact FAQ phrases "AI receptionist for plumbers" / "for electricians" (Market row 20). Links: plumbing and electricians to /integrations/simpro and /blog/quote-follow-up-automation-tradies (wave 2); electricians to /blog/ai-workflows-replace-hiring-roles. Clinics: a short "Cliniko, Halaxy and AI receptionists" section (Halaxy has no official AI receptionist found, Cliniko lists about ten in its connected apps: Market 1.4, rows 15 to 18), FAQ for medical and dental practices, "how to reduce patient no shows" wording, link to /integrations/cliniko. Builders: a Buildxact plus Xero plus CRM section (Market row 37), links to /blog/manual-tasks-to-autonomous-systems and /blog/quote-follow-up-automation-tradies (wave 2).
- Posts:
  - `ai-receptionist-cost-australia.md`: link to /solutions/ai-receptionist in the first 150 words, anchor "AI receptionist"; if not already there, one table putting a receptionist's award wage plus super next to AI plan prices, with the Fair Work source (Engines section 6, prompt 5); link to the Christmas guide.
  - `virtual-receptionist-vs-ai-receptionist-australia.md`: description no longer says "AI answering service"; keep that phrase in the body linking to /solutions/ai-receptionist; links to /industries/electricians and the Christmas guide.
  - `missed-call-text-back-systems-home-services.md`: a Sender ID Register section (ACMA, from 1 July 2026); an AUD price table for text-back products with dates checked; "when text-back is enough and when you need an AI receptionist"; links to /industries/plumbing, /industries/electricians, /solutions/ai-receptionist, the Christmas guide (Market row 22, finding 7).
  - `ai-for-wa-small-businesses.md`: anchor "AI consultant in Perth" to /ai-implementation-perth; link to /solutions/business-process-automation.
  - `speed-to-lead-2026-service-businesses.md`: links to /industries/plumbing and /blog/ai-lead-response-service-businesses-10-day-build.
  - `ai-lead-response-service-businesses-10-day-build.md`: link to /solutions/ai-receptionist and /industries/air-conditioning.
  - `what-is-agentic-ai-operators-explained.md`: description to 155 characters or fewer.

**Wave 2 (due 16 Dec): the five city pages**
- Titles city-first, 47 characters or fewer before the suffix, each a different shape, each with "AI consultant" or "AI agency" plus "AI automation" where it fits (for example "Perth AI automation and AI consultant"). Perth's title is the priority: its queries are "ai automation perth" 36, "ai consulting perth" 24, "business process automation perth" 21, "ai consultant perth" 19 (Audit 2.7).
- Each page adds: (a) "[State] rules and programs": the state's surveillance devices Act named and linked (NSW Surveillance Devices Act 2007, Vic Surveillance Devices Act 1999, Qld Invasion of Privacy Act 1971, SA Surveillance Devices Act 2016, WA Surveillance Devices Act 1998; verify each name and link at the state legislation site, describe only that consent rules differ and to get advice), the state's Digital Solutions provider (verify at business.gov.au/digitalsolutions), and any open state program (SA AI Capability Pilot waitlist; WA SBDC Growth Grants round 2, funded, no date; say "none open" where none is found) (Market 1.2, 1.3); (b) "After-hours and overflow calls in [city]" with the state's time zone, linking to the Christmas guide and /solutions/ai-receptionist; (c) links to the two industry pages that fit the city's business mix and to the software page the state searches most (Sydney and Melbourne: /integrations/cliniko; Brisbane, Adelaide, Perth: /integrations/simpro; all: /integrations/xero).
- Remove FAQ items that appear on more than one city page, keeping questions only that city's owners would ask (time zone, daylight saving, state rules, regional coverage).
- Perth only: a "Business process automation in Perth" section linking to /solutions/business-process-automation, and one worked example per industry linking to its /industries page (Audit fix 5).
- Keep every remote-delivery statement. No suburb names as service areas, no "local team".

### Writer B: software, money, legal and legacy (content only)

**Files (exclusive):**
- `src/content/pages/integrations.ts` (contains servicem8, xero, n8n, today's uncommitted simpro and cliniko, and the new myob entry)
- `src/content/pages/pricing.ts`
- `src/content/posts/xero-jax-explained.md` (new), `src/content/posts/quote-follow-up-automation-tradies.md` (new)
- `src/content/posts/ai-automation-for-sales-professionals-a-practical-guide.md`, `automate-sales-outreach-ai-playbook.md`, `ai-lead-research-system-make-openai.md` (fold useful material, then `git rm`)
- `src/content/posts/hubspot-xero-integration-guide.md`, `ai-implementation-cost-australia.md`, `clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach.md`, `how-to-use-gpt4o-in-make-com-guide.md`, `how-to-choose-ai-automation-agency-australia.md`, `privacy-act-automated-decisions-small-business.md`, `ai-call-recording-laws-australia.md`, `ai-stack-selection-guide.md`, `automated-weekly-report-system-make-notion.md`, `servicem8-vs-tradify-vs-simpro-vs-aroflo.md` (keep today's uncommitted link)

**Wave 1 (due 8 Dec unless stated)**
- **Privacy Act post (draft to the owner by 7 Dec):** update `privacy-act-automated-decisions-small-business.md` for the 10 December 2026 start: what APP 1.7 to 1.9 require, the OAIC's broad reading ("substantially and directly related", tools that materially assist a human), who is covered (APP entities; most businesses under A$3m turnover are outside unless an exception applies, and health service providers are covered whatever their turnover, which matters for clinics), a sample privacy policy clause clearly labelled as an example to adapt with advice, and tranche 2 status (exposure draft keeps the small business exemption; no introduction date found). Sources: OAIC APP 1 guidelines, Allens (Oct 2026), CBP and HSF Kramer (Sep 2026) as listed in Market 1.3. **Leave `noindex: true` in place.** It changes only on the owner's written sign-off, and the lead makes that one-line change.
- **/integrations/simpro and /integrations/cliniko (wave 1):** check every vendor fact again at source. simPRO: JustDo (IT Brief, 12 Nov 2026) and the RAIN AI Scheduler are covered; add a short AroFlo note (same group; "aroflo ai" 10, 30 in Oct 2026); put "simPRO integrations" (50) in a heading (Market rows 13, 14, 34). Cliniko: "Cliniko integrations" (70) and "Cliniko API" (170) in headings, which AI receptionists and scribes appear in Cliniko's connected-apps directory (checked 3 Dec), recalls and reminders for prompt 11. Related links from both to /industries/clinics or the trade pages, and to /integrations/xero.
- **/integrations/xero:** the cannibalisation edits in decision 2; JAX card shortened to two sentences linking to /blog/xero-jax-explained (wave 2: keep the card until the post exists); link to /blog/ai-stack-selection-guide.
- **/integrations/servicem8:** a "ServiceM8 Phone Agent or a connected AI receptionist?" table (plan needed, price where ServiceM8 publishes it, what it writes into the job, website and email enquiries, after-hours rules) targeting "servicem8 ai receptionist" (Market row 12; Engines prompt 9); links to the Christmas guide and /blog/quote-follow-up-automation-tradies (wave 2).
- **/integrations/n8n:** links to /blog/building-internal-ai-tools and /blog/best-no-code-ai-tools-for-operators-2026.
- **`pricing.ts`:** remove the two FAQs shared with the cost guide; H1 "bajwaa.dev pricing: audit, builds and support"; link to the cost guide for "what AI automation costs in general".
- **`hubspot-xero-integration-guide.md`:** open with a two-sentence answer plus our price; add "Who can build a Xero HubSpot integration in Australia?" (we do, remotely, from A$3,500 for one workflow; when the free Data sync app is enough instead); confirm what the guide says about the older Xero-built HubSpot app being retired on 13 March 2026 (Engines prompt 13: check at Xero or HubSpot and add only if confirmed); link to /integrations/xero for ServiceM8 and Tradify to Xero.
- **`ai-implementation-cost-australia.md`:** "AI consultant cost" and "AI consulting cost Australia" in a heading and the answer; a cost table by type of automation (Engines prompt 4: cited pages answer with a table by type); link to /pricing.
- **`how-to-choose-ai-automation-agency-australia.md`:** anchor "AI automation agency" to /; "AI consultant" to /ai-implementation.
- **`how-to-use-gpt4o-in-make-com-guide.md`:** links to /integrations/n8n and /solutions/business-process-automation; remove its link to the retired lead research post.
- **Merge:** fold at most one useful section from each of `automate-sales-outreach-ai-playbook.md` and `ai-lead-research-system-make-openai.md` into the Clay post, update the Clay post's own link to the retired post, then `git rm` both files.
- **`ai-stack-selection-guide.md`, `automated-weekly-report-system-make-notion.md`:** links to /integrations/simpro, /integrations/cliniko, /integrations/xero; /integrations/myob and the JAX post in wave 2.
- **Optional, if time:** `ai-call-recording-laws-australia.md` gets headings with the exact phrases "call recording laws Victoria" and "NSW" (Market row 45). It stays noindex.

**N4 (wave 2): /integrations/myob** (new entry in `integrations.ts`, `kind: "integration"`, `slug: "myob"`)
- Targets: "myob ai" (70, rising), "myob ai bas", "myob ai assistant", "myob invoice automation" (autocomplete), "myob automation" (seed in `keyword-map.md`).
- Page type: integration page in the ServiceM8 and simPRO pattern. H1 around "MYOB AI and automation: what is built in and what to add". Title 47 characters or fewer.
- Answer-first idea: what MYOB's own AI now does (AI BAS suggests figures and does not lodge; Smart Invoice Reminders choose timing and tone by each customer's payment history; Smart Reconciliation; AI Business Insights), that it works only on data inside MYOB, and that we build the joins (job finished in ServiceM8 or simPRO to a draft MYOB invoice for approval, overdue handling by customer type), remotely, from A$3,500 for one workflow; and that we check what the MYOB plan already includes first.
- Sections: cards for each built-in feature with plan and source; where it stops (list); 2 or 3 workflows; "MYOB or Xero AI: what each does" table linking to /integrations/xero and /blog/xero-jax-explained; when not worth it; FAQ ("Does MYOB AI lodge my BAS?", "Does ServiceM8 connect to MYOB?", "Can I connect ChatGPT or Claude to MYOB?"); sources.
- Links out: /integrations/xero, /integrations/servicem8, /integrations/simpro, /blog/xero-jax-explained, /ai-operations-audit, /pricing. Links in: /integrations hub (automatic), /integrations/xero, /blog/ai-stack-selection-guide, /blog/automated-weekly-report-system-make-notion, home and footer software rows (Engineer).
- Verify: MYOB press release (1 Mar 2026), IT Brief AI BAS beta widening (Sep 2026), CFOtech on MYOB data in Claude and ChatGPT, MYOB help pages for each feature and the plans that include it, ServiceM8's and simPRO's own MYOB integration pages. "Iris by MYOB": include only if a dated MYOB source confirms it.

**N5 (wave 2): /blog/xero-jax-explained**
- Targets: "xero jax" (140, rising), "jax xero" (110), "xero ai agent" (30), "xero jax overdue invoices", "how to automate invoices in xero", "does xero automatically send invoices" (autocomplete). Tags: Integrations.
- Page type: one-question explainer, 900 to 1,400 words. Title around "What Xero JAX does, and what it cannot see".
- Answer-first idea: JAX is Xero's AI companion; per Xero's page it creates invoices and quotes and matches high-confidence bank transactions on the Grow plan, and chat is free for subscribers for now; it works only on what is in Xero, so the trigger from your job software or CRM still needs a connection.
- Sections: what JAX does today (table: task, JAX can do it, plan, source); XeroForce and the month-end agent (19 Aug 2026) and Xero Ultra; invoice reminders: Xero's built-in reminders against JAX against an app-store add-on; what still needs connecting (ServiceM8, simPRO, HubSpot); data and approvals; when not worth paying anyone; questions ("Is JAX free?", "Can JAX chase overdue invoices?", "Does JAX work with ServiceM8?", "Can I connect ChatGPT or Claude to Xero?"); sources.
- Links out: /integrations/xero (anchor "Xero automation"), /blog/hubspot-xero-integration-guide, /integrations/servicem8, /integrations/myob, /ai-operations-audit. Links in: /integrations/xero, /integrations/myob, /blog/ai-stack-selection-guide, /blog/automated-weekly-report-system-make-notion.
- Verify: Xero JAX page (xero.com/au/ai-in-accounting/jax), Xero media release on Xerocon Denver (19 Aug 2026), Xero blog on Xerocon London (Jul 2026), Xero Central on invoice reminders.

**N6 (wave 2): /blog/quote-follow-up-automation-tradies** (replaces the sales-professionals post)
- Targets: "quote follow up email template", "quote follow up template", "quote follow up email", "quote follow up system" (autocomplete, unmeasured), "quote follow up automation" (0 measured). Tags: Trades. `date` and `updated`: publish date.
- Page type: how-to with copy-ready templates.
- Answer-first idea: the follow-up schedule we recommend (a short text two working days after the quote, an email a week later, a final close-out), the three templates, and that ServiceM8, simPRO and others can send these automatically, so the job is to switch it on and stop it when the customer replies.
- Sections: three templates in plain Australian English (SMS, email, final); what each job tool already does (ServiceM8 Automation add-on quote follow-ups, simPRO notifications, Tradify, Fergus, Xero quotes; verify each at the vendor); when a build is worth it (quotes from several sources, follow-ups that must stop on reply, a deposit invoice on acceptance, linking /integrations/xero); Spam Act and Sender ID rules for follow-up texts and emails (ACMA, get advice); a worked example in AUD with assumptions labelled; when not worth it; questions; sources. Reuse the quote follow-up material in the old post.
- Links out: /integrations/servicem8, /integrations/simpro, /integrations/xero, /blog/servicem8-vs-tradify-vs-simpro-vs-aroflo, /solutions/crm-automation, /industries/builders. Links in: /industries/builders, /industries/plumbing, /industries/electricians (Writer A), /integrations/servicem8, /solutions/crm-automation (Engineer).
- Then `git rm src/content/posts/ai-automation-for-sales-professionals-a-practical-guide.md` (the Engineer adds the 308).

**January (due 12 Jan 2027, deploy before the March software peak):** `servicem8-vs-tradify-vs-simpro-vs-aroflo.md`: add Fergus (4,400 brand searches; its 2026 AI from a primary source only), a "Job management software" heading (320 average, 720 in March), a "Xero sync: what moves and what does not" column ("job management software that integrates with xero"), AroFlo pricing with the date checked (110), jump links per pair (Market rows 29 to 35, section 5).

### Off-site specialist (no repo code)

**File (exclusive):** `docs/seo/offsite-round-3.md`. Due 6 December. Builds on `docs/seo/offsite-kit.md`; do not edit that file.

Contents:
1. **Owner checklist** as a table: what, where (URL), cost, time, needs ABN, needs his login, order. Rows, in this order (no LinkedIn rows: see the LinkedIn rule in decision 7): Bing Webmaster sitemap resubmit and IndexNow check; Workvolve, Truespeak, Lilach Bullock and Cipher Projects inclusion emails; AI Automation DB listing (needs a bajwaa.dev email); F6S; GoodFirms (free only); Crunchbase; Clutch (free; ask finished clients for a review, no incentive); Find AI Consultants (only with a published ABN); aistaff.au set-up partner enquiry (do not buy the A$99 featured listing); Receptionist Compare enquiry; Cofounderbase (find the route first); SourceBottle or Qwoted pitch on the 10 December rules; simPRO Partner Program (only if he does simPRO work); Bing Places (only if eligible, see decision 8); NAIC AI directory (when registrations reopen). Mark Google Business Profile "not eligible, do not create".
2. **Ready-to-paste copy:** short and long descriptions for each profile, trimmed to each site's field limits; services and categories per site.
3. **Inclusion emails**, one per list owner, each naming the exact list URLs cited on 3 Dec (Engines section 5, ranks 3 to 6) and only facts a reader can check on the site (prices, the case studies at /work, the calculator). No payment, no link swap.
4. **One journalist pitch** on the 10 December automated-decision rules for trades and clinics (Hire and Rental News was cited on prompt 22). It must not link the noindexed post unless the owner has signed it off.
5. **No LinkedIn drafts.** LinkedIn content is handled by the separate daily LinkedIn task and never pitches or links bajwaa.dev.
6. **Three YouTube Shorts scripts** (60 to 90 seconds): ServiceM8 Phone Agent against a connected receptionist; setting up missed-call text-back; what JAX can and cannot do. Each needs a real screen recording by him; no stock "results".
7. **A 20 December re-run checklist** pointing to Engines section 8, with the Apify billing check first.

Never: write reviews, testimonials or Reddit or forum content for anyone to post; claim partner status, an office, an ABN or a location he has not confirmed; mention his employer.

### Owner actions (only Shahzaib can do these)

| # | Action | Time | When |
| --- | --- | --- | --- |
| 1 | Decide on the five open questions at the end of this plan | 15 min | 5 Dec |
| 2 | Read the updated Privacy Act post and either sign it off in writing (it goes indexable on 10 Dec) or say "keep noindex" | 45 min | 9 Dec |
| 3 | Read the call recording guide and sign off or keep noindex (no deadline, but it was Perplexity's first source for prompt 6) | 45 min | by 19 Dec |
| 4 | (removed: LinkedIn stays as set on 1 Dec) | | |
| 5 | (removed: no LinkedIn company page) | | |
| 6 | Bing Webmaster Tools: resubmit the sitemap after wave 1; check the IndexNow report shows submissions | 10 min | 9 Dec, again 17 Dec |
| 7 | Search Console: confirm "Search generative AI" is on include; request indexing after each deploy in this order, only for URLs still not on Google: wave 1: /blog/christmas-january-call-cover-australia, /integrations/simpro, /integrations/cliniko, /blog/how-to-choose-ai-automation-agency-australia, /industries/plumbing, /industries/electricians, /integrations/xero, /ai-implementation-brisbane, /ai-implementation-adelaide, /integrations/n8n, /blog/servicem8-vs-tradify-vs-simpro-vs-aroflo; next day: /, /solutions/ai-receptionist, /blog/hubspot-xero-integration-guide, /pricing, /industries, /integrations, /blog/virtual-receptionist-vs-ai-receptionist-australia, /tools, /ai-implementation-perth. Wave 2: /integrations/myob, /blog/xero-jax-explained, /blog/quote-follow-up-automation-tradies, the five city pages | 10 min a day | 9 to 11 Dec, 17 to 18 Dec |
| 8 | Vercel: set www.bajwaa.dev to redirect to the apex (optional if the Engineer's host redirect is live); check Firewall logs for challenges to GPTBot, PerplexityBot, OAI-SearchBot, Claude-SearchBot and Bingbot | 15 min | 9 Dec |
| 9 | Send the six inclusion emails from your own address | 1 h | by 13 Dec |
| 10 | Create the free profiles in the off-site checklist (AI Automation DB, F6S, GoodFirms, Crunchbase, Clutch) | 2 to 3 h | by 20 Dec |
| 11 | Ask finished clients for a Clutch review (no incentive) | 15 min | by 20 Dec |
| 12 | (removed: no bajwaa.dev posts on LinkedIn) | | |
| 13 | Check Apify billing or sign treg back in so the 20 Dec AI panel can run | 10 min | 18 Dec |

### Lead (integration and release)

Integrate each package, run `npm run check:copy`, `npm run lint`, `npm run build`, deploy wave 1 on 9 December and wave 2 on 17 December, run `npm run indexnow` with the changed URLs after each deploy, run the crawler `curl` checks, submit one real call-back on production and delete it from the CRM, and log each deploy in `gsc-baseline-2026-11-20.md`. If the owner signs off a legal guide, change its `noindex` to false in a separate commit.

---

## What specialists must not touch

- The `noindex: true` flag on /blog/ai-call-recording-laws-australia and /blog/privacy-act-automated-decisions-small-business (only the lead, only after written sign-off).
- Any slug or file name, except the three retirements and two new posts named above. No new city, suburb or state pages.
- Any phone number, address, ABN, partner claim or location statement the owner has not given in writing.
- Any mention of the owner's employer or day job, anywhere.
- Facts in today's uncommitted /integrations/simpro and /integrations/cliniko entries, unless re-checked at source (Writer B only).
- Files owned by another package. If you need a change in someone else's file, put it in your report for the lead.
- `docs/seo/` files other than your own deliverable; `.env*`; Vercel, Search Console, Bing or any account setting.
- No self-ranked "best agencies" list, no fake reviews, no paid placements, no llms.txt.

---

## Measurement plan

**Before wave 1 (lead, 8 Dec):** export Vercel Analytics custom event counts for 1 to 8 Dec (`cta_click` by `cta`, `callback_form_start` and `_submit_success` by `placement`, `lead_form_start` and `_submit_success`) and pageviews for /contact, city, topic and post pages. Ask the owner how many enquiries arrived since 1 Dec and from where. Confirm custom events show on the current Vercel plan; if they do not, say so in the log rather than reading zeros as results.

**20 December** (write to `docs/seo/round-3-check-2026-12-20.md`)
- Search Console, Australia and all countries, 7 and 28 days: clicks, impressions, average position; top AU queries and pages against Audit 2.7 and 2.8.
- URL Inspection for the 9 round 2 URLs, the 6 new URLs and the 5 city pages. Pages report counts against 44 indexed and 36 not indexed (27 Nov).
- Cannibalisation pairs: does any query show two bajwaa.dev URLs (Xero guide and /integrations/xero; cost guide and /pricing; receptionist set; city pages and /ai-implementation)?
- Bing: sitemap URL count (was 74), first Search Performance data, AI Performance citations (was 0).
- AI panel re-run exactly as in Engines section 8, compared with its 3 Dec table (non-brand naming 1 of 136, citing 7 of 136, engines citing 1 of 6, prompt 24 right in 5 of 6, prompt 25 Dubai and Motive description in Perplexity).
- Vercel funnel counts for 9 to 19 Dec against the 1 to 8 Dec baseline, with `callback_jump` and `callback_sticky` shown separately; enquiries received and their "How did you hear" answers.
- Read with care: wave 2 will be 3 days old, and single AI runs repeat only 20 to 33% of the same businesses (Practice section 8).

**20 January** (write to `docs/seo/round-3-check-2027-01-20.md`)
- Everything above, plus: Xero guide AU position (target 15 or better); AU clicks (target at least 1); impressions for the Christmas guide's terms (did it index in time; keep or rework for next December); Perth page position (was 62.7); /ai-implementation impressions for "AI consultant" (was 1); city pages: indexed or not, AU impressions each, and whether any is heading for the 20 February merge test; Copilot citations; list emails answered and listings live; enquiries from Australian owners by source.
- Decide round 4 from the backlog in decision 6 using these numbers.

---

## Decisions the owner needs to make

1. **Privacy Act post sign-off by 9 December.** The rule starts 10 December and engines currently cite two competitors for it (Market finding 6). Without sign-off it stays noindex and misses the window; that is an acceptable outcome if you are not comfortable with the content.
2. **Publish a phone number?** Yes or no, and which number ("texts welcome" is fine). Trades buyers call, and there is no `tel:` link anywhere (Audit finding 5). Nothing shows until you say yes.
3. **Christmas and January availability**, for the call cover guide and the contact page: which dates you will reply to enquiries. Any seasonal offer is your call; the default is none.
4. **ABN and where you work from.** These decide Find AI Consultants, the NAIC directory, Clutch verification and Bing Places eligibility, and Bing Places eligibility. Also say whether /about should state your base in one honest line (the default is no change: the site keeps "remote across Australia").
5. **The US$ course at /ai-implementation-os:** still sold, or retired? It is noindexed either way; if retired it redirects to /how-it-works. Also: register for the simPRO Partner Program only if you do simPRO work, and name your canonical GitHub account for `sameAs`.
