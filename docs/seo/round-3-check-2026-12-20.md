# SEO round 3 check, 20 December 2026

Automated read-and-report run against the "What to measure" table and the 20 December checklist in `round-3-plan.md`. Nothing on the website, Search Console, Bing or Apify billing was changed. No indexing was requested.

Sources: Google Search Console (property sc-domain:bajwaa.dev, Chrome profile signed in as the gmail owner account), Apify runs on 20 December 05:12 to 05:17 UTC, Vercel Web Analytics API (project personal-brand). Search Console data ends on 18 December, the latest day it had: "7 days" is 12 to 18 December and "28 days" is 21 November to 18 December.

## Scorecard

| Check | Baseline (source) | 20 Dec number | 20 Dec: we want to see | Result |
| --- | --- | --- | --- | --- |
| Round 2 and 3 commercial URLs on Google (URL Inspection) | 9 round 2 URLs not indexed (Audit 3.2) | 9 of 9 round 2 URLs on Google; all 6 round 3 URLs on Google; all 5 city pages on Google | At least 7 of the 9 indexed; wave 1 new pages discovered | Hit |
| AU impressions, 7 days | 282, position 41.3 (Audit 2.1) | 468, position 29.2 | Not lower | Hit |
| AU clicks, 28 days | 0 (Audit 2.1) | 3 | Any | Hit |
| Xero HubSpot guide, AU position | about 23 (Audit 2.7: 23.7 over 28 days, 22.3 over 7 days) | 28.5 over 28 days, 38.3 over 7 days | Holding | Miss |
| Bing sitemap URLs and Copilot citations | 74 URLs, 0 citations (Audit 3.4) | Not measured: Bing Webmaster Tools not signed in on this profile | 85 or more URLs read | Not measured |
| AI panel, non-brand answers citing bajwaa.dev | 7 of 136, Perplexity only (Engines 8) | 13 of 123 measured answers; Perplexity (11) and Gemini (2). Copilot described bajwaa.dev correctly for prompt 24 | Perplexity still citing; prompt 24 right in Copilot | Hit (on the 125 of 150 answers that could be collected) |
| Call-back and booking form starts and submits (Vercel Analytics) | 1 to 8 Dec counts (not exported on 8 Dec) | Not available: Vercel returns "Accessing Analytics custom events requires an Enterprise or Pro plan" | Mid-page and sticky entries recorded | Not measured |

## 1. Search Console: performance

### Totals

| Window | Filter | Clicks | Impressions | Avg position | Baseline (Audit 2.1) |
| --- | --- | --- | --- | --- | --- |
| 28 days | All countries | 4 | 2,680 (shown as 2.68K) | 33.5 | 1 click, 713, 28 |
| 7 days | All countries | 3 | 847 | 28.4 | 0, 401, 36 |
| 28 days | Australia | 3 | 1,543 | 36.4 | 0, 349, 41.7 |
| 7 days | Australia | 2 | 468 | 29.2 | 0, 282, 41.3 |

Australia is 55% of 7-day impressions (468 of 847), down from 70% on 3 December, because other countries grew too (United States 128, Singapore 27, United Kingdom 29 with 1 click). The Overview card says "5 total web search clicks" for the whole history on the chart.

The 7-day AU page table shows 1 click (on /blog/xero-jax-explained) while the AU total shows 2. Search Console often hides some clicks from the page and query tables; I report the totals as shown.

### Top AU pages, 7 days (25 pages had impressions)

| Page | Clicks | Impr. | Pos. | 3 Dec (Audit 2.8) |
| --- | --- | --- | --- | --- |
| /blog/ai-implementation-cost-australia | 0 | 85 | 16.5 | 3 at 74.0 |
| /ai-implementation-perth | 0 | 64 | 41.2 | 134 at 61.9 |
| /blog/ai-receptionist-cost-australia | 0 | 24 | 25.4 | 4 at 31.3 |
| /blog/ai-use-cases-small-business-australia | 0 | 23 | 35.4 | 6 at 30.0 |
| /blog/hubspot-xero-integration-guide | 0 | 23 | 38.3 | 63 at 22.3 |
| /pricing | 0 | 21 | 9.9 | none |
| /solutions/ai-receptionist | 0 | 20 | 54.8 | none |
| /blog/xero-jax-explained | 1 | 18 | 9.4 | new page |
| /blog/servicem8-ai-receptionist-options | 0 | 16 | 24.6 | new page |
| /industries/builders | 0 | 16 | 59.1 | none |
| /integrations/xero | 0 | 16 | 65.2 | none |
| /ai-implementation-brisbane | 0 | 8 | 18.0 | none |
| /industries/electricians | 0 | 7 | 50.3 | none |
| /industries/clinics | 0 | 6 | 45.8 | none |
| /ai-implementation-sydney | 0 | 5 | 36.8 | none |

Also listed: /ai-operations-audit 4 (24.8), /blog/ai-for-wa-small-businesses 3 (30.7), /integrations/cliniko 3 (68.7), /integrations/myob 2 (43.5), and single impressions for /, http://bajwaa.dev/, /solutions/business-process-automation, /about, /solutions/missed-call-text-back, /industries/air-conditioning.

### Top AU pages, 28 days (36 pages had impressions)

/blog/xero-jax-explained 1 click, 18 impr., 9.4; /blog/ai-for-wa-small-businesses 1 click, 15, 17.0; /ai-implementation-perth 373, 52.4; /blog/ai-implementation-cost-australia 173, 20.4; /blog/hubspot-xero-integration-guide 128, 28.5; /blog/ai-receptionist-cost-australia 124, 38.9; /blog/ai-use-cases-small-business-australia 77, 42.4; /pricing 42, 12.2; /ai-implementation-brisbane 42, 44.7; /solutions/ai-receptionist 39, 59.8; /integrations/servicem8 33, 44.4; /integrations/xero 29, 58.3; /industries/builders 28, 65.7; /solutions/business-process-automation 24, 43.2; /industries/plumbing 22, 60.8; /ai-operations-audit 19, 25.4; /blog/servicem8-ai-receptionist-options 16, 24.6; /industries/electricians 11, 53.5; /ai-implementation-melbourne 9, 64.3; /blog/servicem8-vs-tradify-vs-simpro-vs-aroflo 6, 25.7; /industries/clinics 6, 45.8; /ai-implementation-sydney 5, 36.8; /ai-implementation-adelaide 2, 59.0; /integrations/myob 3, 32.0; /integrations/cliniko 3, 68.7; /integrations/simpro 1, 59.0; /blog/virtual-receptionist-vs-ai-receptionist-australia 1, 40.0.

Not in the AU list at all: /ai-implementation (0 AU impressions in 28 days), /blog/christmas-january-call-cover-australia, /blog/quote-follow-up-automation-tradies, /blog/how-to-choose-ai-automation-agency-australia, /integrations/n8n.

### Top AU queries, 7 days (101 queries)

| Query | Clicks | Impr. | Pos. |
| --- | --- | --- | --- |
| xero jax | 1 | 4 | 10.8 |
| despatchai pricing | 0 | 21 | 9.4 |
| ai consulting for builders | 0 | 16 | 59.1 |
| ai agency perth | 0 | 15 | 43.1 |
| ai receptionist cost | 0 | 14 | 28.0 |
| ai automation cost australia | 0 | 12 | 13.0 |
| ai receptionist that books jobs in servicem8 | 0 | 11 | 37.5 |
| small business ai implementation cost | 0 | 10 | 16.3 |
| ai automation cost | 0 | 10 | 16.6 |
| servicem8 ai receptionist | 0 | 10 | 50.2 |
| xero hubspot integration | 0 | 10 | 50.4 |
| how much does ai automation cost | 0 | 8 | 19.2 |
| hubspot xero integration | 0 | 7 | 42.7 |
| simpro ai receptionist | 0 | 7 | 42.9 |
| ai receptionist busselton | 0 | 6 | 19.8 |
| ai services perth | 0 | 6 | 55.5 |

All countries, 7 days: "xero jax" had 2 clicks from 7 impressions (12.4) and "hubspot xero integration" 62 impressions at 39.1, so most of the guide's impressions now come from outside Australia.

### Top AU queries, 28 days (218 queries)

xero jax 1 click; ai grant for small business 1 click; despatchai pricing 63 (15.1); ai automation perth 60 (57.7); ai consultant perth 57 (49.9); ai consulting perth 52 (55.0); hubspot xero integration 51 (25.3); ai receptionist cost 42 (38.1); ai agency perth 35 (49.1); ai services perth 35 (64.5); xero hubspot integration 29 (39.9); ai consulting for builders 28 (65.7); servicem8 ai receptionist 26 (53.7); business process automation perth 26 (56.5); ai receptionist that books jobs in servicem8 22 (49.0); ai automation cost australia 21 (13.8).

Against the 20 January list (impressions on at least 3 of plumbing, electricians, Xero integration, Sydney, Melbourne, Brisbane, Adelaide), the 28-day AU queries already include: plumbing (ai receptionist for plumbing services 6, ai for plumbing business 5, ai agents for plumbers 4), electricians (ai voice assistants for electricians 4, ai for electricians 1), Xero integration (several), Melbourne (ai receptionist melbourne 5, ai automation agency melbourne 4), Brisbane (ai assisted services brisbane 8, ai chatbot brisbane 7), Adelaide (ai automation adelaide 1). No Sydney query is shown, although /ai-implementation-sydney had 5 impressions.

Perth page: 41.2 over 7 days against 61.9 on 3 December, on fewer impressions (64 against 134). Search Console's Overview flags /ai-implementation-melbourne as "fewer impressions than usual" (down 95%) and /blog/xero-jax-explained as "more impressions than usual".

## 2. Search Console: indexing

### URL Inspection, 20 December (inspect only)

Every URL below returned "URL is on Google" (page is indexed).

| Group | URLs | 3 Dec |
| --- | --- | --- |
| Round 2 (Audit 3.2, 9) | /integrations/xero, /blog/how-to-choose-ai-automation-agency-australia, /integrations/n8n, /industries/plumbing, /industries/electricians, /blog/servicem8-vs-tradify-vs-simpro-vs-aroflo, /blog/virtual-receptionist-vs-ai-receptionist-australia, /ai-implementation-brisbane, /ai-implementation-adelaide | All 9 not on Google |
| Round 3 (6) | /integrations/simpro, /integrations/cliniko, /integrations/myob, /blog/christmas-january-call-cover-australia, /blog/xero-jax-explained, /blog/quote-follow-up-automation-tradies | Not yet live |
| City pages (5) | /ai-implementation-perth, -sydney, -melbourne, -brisbane, -adelaide | Perth, Sydney, Melbourne on Google; Brisbane, Adelaide not |

So 20 of 20 inspected URLs are indexed. `docs/seo/pipeline/index-queue.md` still lists the six round 3 pages and Brisbane and Adelaide as "Waiting"; they no longer need a request.

### Pages report

**84 indexed, 40 not indexed** (27 Nov: 44 and 36).

| Reason | Pages |
| --- | --- |
| Excluded by noindex tag | 7 |
| Page with redirect | 5 |
| Alternate page with proper canonical tag | 3 |
| Crawled, currently not indexed | 19 |
| Discovered, currently not indexed | 6 |

"Crawled, currently not indexed" (19) is mostly not pages: /apple-icon, /favicon.ico, /icon, /opengraph-image variants and a font file, plus older off-ICP posts (/blog/how-to-audit-your-workflow-for-ai-automation, /blog/ai-workflows-replace-hiring-roles, /blog/ai-workflow-roi-calculator-how-to-measure-automation, /blog/automate-sales-outreach-ai-playbook, /blog/what-is-agentic-ai-operators-explained, /blog/ai-lead-research-system-make-openai), /tools/prompt-library and /tools/readiness-quiz. The one commercial page in it is **/solutions/lead-follow-up** (crawled 15 Dec, not indexed). The report page did not show a "last updated" date. Enhancements on the Overview: Breadcrumbs 27 valid (17 on 3 Dec), Profile page 1 valid.

### Cannibalisation (AU, 28 days)

| Pair | Do two bajwaa.dev URLs show for one query? | Numbers |
| --- | --- | --- |
| Xero guide and /integrations/xero | **Yes** | Queries containing "xero": guide 126 impressions at 28.2, /integrations/xero 29 at 58.3, JAX post 9 at 10.1. /integrations/xero still shows for "xero hubspot integration" (6 at 65.0), "hubspot xero" (4 at 69.5), "xero hubspot" (3 at 62.3), "hubspot xero integration" (2 at 74.0) and the "who can build this in australia" question (1 at 62.0), all of which the guide also ranks for |
| Cost guide and /pricing | **Yes, on one query family** | "despatchai pricing": /pricing 39 at 12.1, cost guide 21 at 13.7. "business automation pricing": 2 each. Otherwise /pricing showed no cost-guide queries (42 impressions in all) |
| Receptionist set | **Yes** | "servicem8 ai receptionist": /solutions/ai-receptionist 10 at 73.4, /blog/servicem8-ai-receptionist-options 5 at 27.4. "ai receptionist that books jobs in servicem8": solution page 8 at 62.0, post 7 at 19.7. The cost post holds the broad "ai receptionist" (10 at 37.3); the solution page shows no "ai receptionist Australia" style query |
| City pages and /ai-implementation | **No** | /ai-implementation had 0 AU impressions. Brisbane queries go only to the Brisbane page (37). Perth queries: Perth page 353, /solutions/business-process-automation 15 (the planned two-way link pair) |

## 3. Bing Webmaster Tools

Not measured. Opening https://www.bing.com/webmasters in the Chrome profile used for Search Console redirected to the Bing Webmaster Tools sign-up page, so the profile is not signed in. As instructed, I did not sign in and skipped the step. Sitemap count (74 on 3 Dec), Search Performance and AI Performance are unknown.

## 4. AI panel (section 8 of the engines report)

### What ran

- Apify billing could not be read: the Apify connector has no usage tool and the Apify console in Chrome is signed out. Listed prices were unchanged (US$0.01 per queued web answer, US$0.0258 per Perplexity answer, US$0.014 per Copilot answer), so a full run would cost about US$2.00, under the US$2.50 limit. I started the runs with `maxTotalChargeUsd` 0.8 and 0.5 as in section 8.
- hyperbach runs 1 (prompts 1 to 10) and 2 (prompts 11 to 20): 50 of 50 answers each, all engines, country AU, queued, same settings as 3 December.
- hyperbach run 3 (prompts 21 to 25): **rejected, nothing charged**. The actor said the Free plan allows 100 of its answers a month per account, this account had used its 100 for December, and they renew on 1 January 2027 (UTC). So prompts 21 to 25 are **unmeasured** for ChatGPT, Perplexity, Google AI Mode, Google AI Overview and Gemini.
- zaiq Copilot run: 25 of 25 answered (3 Dec: 23).
- Answers collected: 125 of 150. Estimated spend at listed prices: about US$1.67 (two hyperbach runs at about US$0.66 each, Copilot about US$0.35). I did not change billing.
- Dataset IDs: hyperbach `bDIbiajYufZBv9LDA`, `11Uk7P09hGhWUctF8`; Copilot `BYN1dPqo6KkyPY1bu`. Normalised as in section 8 (utm_source and text fragments stripped, URLs deduped per answer, www dropped). The raw answers were not saved in the repo; the separate `ai-visibility/2026-12-20-recheck.md` file named in section 8 was not written, because this task commits only this report.

### Comparison with 3 December

| Metric | 3 Dec | 20 Dec |
| --- | --- | --- |
| Answers collected | 148 of 150 | 125 of 150 (prompts 21 to 25 missing for 5 engines) |
| Non-brand answers naming bajwaa.dev as a business | 1 of 136 (Perplexity, prompt 21) | 1 of 123 (Perplexity, prompt 1: "an Australian automation agency that can build an AI receptionist around tools such as ServiceM8, simPRO, Xero, MYOB or HubSpot"). Gemini also printed "bajwaa.dev" as inline source links on prompts 9 and 11; I count those as citations, not naming |
| Non-brand answers citing a bajwaa.dev page | 7 of 136 (Perplexity only) | 13 of 123: Perplexity 11 of 20, Gemini 2 of 20 |
| Same prompts only (1 to 20, all six engines) | 6 citations in 118 answers | 13 in 120 |
| Engines citing bajwaa.dev on a non-brand prompt | 1 of 6 | 2 of 6 (Perplexity, Gemini) |
| Prompt 24 correct | 5 of 6 (Copilot wrong) | Copilot now correct ("an Australian AI automation agency that builds AI receptionists, enquiry follow-up systems, and admin automation for service businesses with about 5 to 50 staff"). Other 5 engines not measured |
| Prompt 25 founder listed first | 3 of 6 | Copilot still leads with the 2013 news story about another man of the same name and does not describe the founder. Other 5 engines not measured |
| Prompt 25 "Dubai / Motive" description in Perplexity | Yes | Not measured |
| Map listing citations for bajwaa.dev | 0 | 0 |
| bajwaa.dev rank among cited domains (non-brand) | Not in the top list | 1st: 13 answers, ahead of leadai.com.au (13), vibe0.com.au (9), yesai.au (8), support.servicem8.com (8) |

### The 13 citations

| Prompt | Engine | bajwaa.dev page |
| --- | --- | --- |
| 1. AI receptionist for air conditioning | Perplexity | / (and named in the answer) |
| 5. AI receptionist cost vs human | Perplexity | /blog/ai-receptionist-cost-australia |
| 6. Recording calls with an AI receptionist in WA | Perplexity | /blog/ai-call-recording-laws-australia |
| 9. ServiceM8 AI receptionist options | Perplexity | /blog/servicem8-ai-receptionist-options, /integrations/servicem8 |
| 9. ServiceM8 AI receptionist options | Gemini | /blog/servicem8-ai-receptionist-options |
| 11. Cliniko reminders and recalls | Perplexity | /integrations/cliniko |
| 11. Cliniko reminders and recalls | Gemini | /integrations/cliniko |
| 12. Xero and HubSpot, who can build it | Perplexity | /blog/hubspot-xero-integration-guide |
| 15. AI for builders | Perplexity | /industries/builders |
| 16. Business process automation consultant Perth | Perplexity | /ai-implementation-perth |
| 18. What an AI audit includes | Perplexity | /blog/ai-operations-audit-checklist-australia |
| 19. Is AI worth it for a trades business | Perplexity | /blog/is-ai-worth-it-small-trades-business-australia |
| 20. Missed call text back service | Perplexity | /solutions/missed-call-text-back |

Prompts 8 and 13 (cited on 3 Dec) were not cited this time; 1, 5, 9, 11, 16, 18, 19 and 20 are new. Four of the cited pages (ServiceM8 receptionist post, /integrations/cliniko, the "is AI worth it" post, /solutions/missed-call-text-back) were published in the round 3 and round 4 launches on 3 December, the same day as the first panel run. ChatGPT, Google AI Mode, Google AI Overview and Copilot cited bajwaa.dev 0 times.

## 5. Vercel Analytics

- **Custom events: not available.** Both `aggregate_events` calls (1 to 8 Dec and 9 to 19 Dec) returned HTTP 402: "Accessing Analytics custom events requires an Enterprise or Pro plan." So `cta_click` (including `callback_jump` and `callback_sticky`), `callback_form_start`, `callback_form_submit_success`, `lead_form_start` and `lead_form_submit_success` could not be counted for either window. This is missing data, not zero. The 8 December baseline export in the measurement plan was not found in the repo either.
- **Pageviews (available):**

| Pageviews | 1 to 8 Dec (8 days) | 9 to 19 Dec (11 days) |
| --- | --- | --- |
| Whole site | 203 (89 visitors) | 170 (114 visitors) |
| Home | 56 | 78 |
| /contact | 5 | 4 |
| City pages (5) | 13 | 6 |
| /ai-implementation | 4 | 5 |
| Topic pages (/solutions, /industries, /integrations) | 36 | 14 |
| Posts (/blog/*) | 43 | 24 |
| /blog/christmas-january-call-cover-australia | 1 | 1 |

- Referrers, 9 to 19 Dec: none recorded 165 pageviews, google.com 4, l.instagram.com 1. 1 to 8 Dec: none 200, google.com 2, l.instagram.com 1. No AI assistant referrer appears. Vercel cannot separate the owner's and the agents' own checking visits, which were heavy around the 3 December launches, so the drop in page depth after 8 December should not be read as fewer real readers.
- Enquiries received and "How did you hear" answers: not available to an automated run.

## 6. Read with care

- Wave 2 pages (MYOB, JAX, quote follow-up, city rewrites) are only days old in this data, and Search Console stops at 18 December.
- Single AI runs repeat only 20 to 33% of the same businesses (Practice section 8). One read per cell is a snapshot; the jump from 7 to 13 citations is a direction, not a stable count.
- This run is missing 25 of 150 answers, including prompts 21, 24 and 25 on five engines, so the brand checks rest on Copilot alone.
- Search Console clicks are tiny (3 in Australia in 28 days); one click more or less changes the story.

## 7. Recommended next actions for Shahzaib

1. **Xero guide slipped from 22.3 to 38.3 (AU, 7 days), and /integrations/xero still shows for five HubSpot Xero queries at 58 to 74.** Fix: take the remaining HubSpot wording off /integrations/xero so the guide is the only page for those queries, then check the guide's "who can build this in Australia" section is near the top.
2. **Vercel custom events need the Pro plan (HTTP 402), so the call-back changes cannot be measured.** Decide: upgrade Vercel, or move the form and CTA events to a tool you already have, before the 20 January check.
3. **AI panel stopped at 125 of 150 answers because the hyperbach Free allowance (100 a month) ran out.** Decide: rerun prompts 21 to 25 on the five engines on or after 2 January 2027 (about US$0.33), or move to a paid Apify plan. Copilot now gets prompt 24 right; prompts 24 and 25 on the other engines are the open question.
4. **Bing could not be read: the Search Console Chrome profile is not signed in to Bing Webmaster Tools.** Decide which profile holds Bing and sign in there yourself, so the January check can read the sitemap count (74 last time) and Copilot citations.
5. **/solutions/ai-receptionist ranks 62 to 73 for ServiceM8 receptionist queries where /blog/servicem8-ai-receptionist-options ranks 20 to 27, and the post is now cited by Perplexity and Gemini.** Fix: shorten the ServiceM8 wording on the solution page and link to the post, so one page owns that intent.
