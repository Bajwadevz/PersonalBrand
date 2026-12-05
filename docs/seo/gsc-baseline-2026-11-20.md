# Search Console baseline — 20 November 2026

Property `sc-domain:bajwaa.dev` (verified, account shahzo@bajwaa.dev). Window: last 3 months (18 Aug – 17 Nov 2026), web search. Captured before the agency release reaches production.

## Totals
| Clicks | Impressions | CTR | Avg position |
| --- | --- | --- | --- |
| 2 | 696 | 0.3% | 25.3 |

## Top pages (impressions)
| Page | Clicks | Impr. |
| --- | --- | --- |
| /blog/how-to-use-gpt4o-in-make-com-guide | 1 | 230 |
| /blog/clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach | 0 | 180 |
| /blog | 0 | 84 |
| /tools | 0 | 84 |
| / | 0 | 77 |
| /about | 0 | 72 |
| /blog/best-no-code-ai-tools-for-operators-2026 | 0 | 44 |
| /contact | 0 | 41 |
| /services/websites | 1 | 40 |
| /ai-implementation-os | 0 | 38 |

25 pages had impressions in total.

## Queries
59 queries, none with a click. The largest are brand ("bajwaa", 16), "apollo vs clay" (16), "workload automation free trial" (15), "linkedin sales navigator vs clay" (7), "automation roi calculator" (7) and "weekly report automation tool" (5). The rest are long-tail tool comparisons (Clay, Apollo, GPT-4o docs) and missed-call text-back terms. **No Australian commercial queries yet** (e.g. "ai implementation australia", "ai automation perth").

## Countries (impressions)
United States 277, India 89, United Kingdom 29, Bangladesh 26, Philippines 23, Brazil 21, Pakistan 19, Turkey 16, Canada 15, Italy 13. **Australia is not in the top 10.**

## Sitemaps
`https://bajwaa.dev/sitemap.xml`, submitted 14 Mar 2026, last read 14 Nov 2026, Success, 49 discovered pages.

## Implications
- The commercial pages are starting from zero in Australia, so watch AU impressions on `/`, `/ai-implementation`, `/ai-operations-audit`, `/ai-implementation-perth` and the solution pages at 30, 60 and 90 days after launch.
- `/services/websites` and `/ai-implementation-os` still earn a few impressions. They now stay live and indexable but are left out of the sitemap. Do not redirect them unless an equivalent page exists.
- The developer posts (Make + GPT-4o, Clay vs Apollo) bring most impressions. Keep them indexed, and link from them to `/solutions/crm-automation` and the case studies.

## After the merge to main
1. In Search Console → Sitemaps, resubmit `https://bajwaa.dev/sitemap.xml` (it will list 61 URLs).
2. Use URL Inspection → Request indexing for `/`, `/ai-implementation`, `/ai-operations-audit`, `/ai-implementation-perth`, `/work` and the three `/work/<case-study>` pages.
3. Recheck coverage and enhancements (Breadcrumbs, Articles) after 7 days.

## Launch log, 20 Nov 2026
- `main` was fast-forwarded to `agency-australia` (7ea40c8). The Vercel production build is live, and all 12 checked commercial pages return 200 with self-canonicals and no noindex.
- The sitemap was resubmitted in Search Console (61 URLs).
- Indexing was requested for `/` (already indexed), `/ai-implementation`, `/ai-operations-audit`, `/ai-implementation-perth`, `/work`, `/work/ai-lead-research-pipeline`, `/work/outbound-automation-crm-sync` and `/work/salesforce-crm-hygiene-agent`. Before the request, each new page was "Discovered – currently not indexed" or "URL is unknown to Google".
- Not requested, because of the daily quota: `/solutions/*`, `/how-it-works` and the two new guides. Google will reach them through the sitemap, or request them after 21 Nov.
- 20 Nov, after the per-page redesign deploy (00179df): indexing was requested for `/solutions/crm-automation`. Search Console then returned "Quota Exceeded". `/solutions/business-process-automation`, `/how-it-works` and the two new guides are still pending. The 27 Nov scheduled check-in will request them.

## Week-1 check-in, 29 Nov 2026
Automated check, Search Console data through 26 Nov (reporting lag).

**Indexing (URL Inspection).** All 19 inspected URLs are "URL is on Google": `/`, `/ai-implementation`, `/ai-operations-audit`, `/ai-implementation-perth`, `/work`, the three launch case studies, `/work/construction-crm`, `/work/hvac-enquiry-response-system`, `/work/clinic-call-tracking-crm`, `/solutions/crm-automation`, `/solutions/business-process-automation`, `/how-it-works`, and the five new blog posts (ai-use-cases-small-business-australia, train-your-team-to-use-ai, n8n-vs-make-vs-zapier-australia, hubspot-xero-integration-guide, ai-for-wa-small-businesses). No indexing requests were needed, so none were made and the quota was not touched.

**Pages report.** 44 indexed, 30 not indexed. Reasons: Discovered, currently not indexed 16 (validation passed); Crawled, currently not indexed 7; Excluded by noindex 4; Page with redirect 2; Alternate page with proper canonical 1.

**Sitemap.** `https://bajwaa.dev/sitemap.xml`: Success, submitted 20 Nov, last read 28 Nov, 67 discovered pages (61 expected at launch; 6 more than the launch count).

**Enhancements.** Breadcrumbs: 8 valid, 0 invalid, no issues. No Article enhancement report is listed.

**Performance** (web search)
| Window | Clicks | Impressions | Avg position |
| --- | --- | --- | --- |
| Last 7 days (20-26 Nov) | 0 | 280 | 32.1 |
| Last 28 days | 1 | 478 | 22.7 |

**Australia.** 175 impressions in the 7-day window (top country, 62% of impressions, avg position 40.8), 181 in 28 days. Baseline had Australia outside the top 10. 0 clicks.
Top AU queries (7d): ai automation perth 21, hubspot xero integration 20, ai consulting perth 12, ai consultant perth 8, ai services perth 8, xero hubspot integration 7, business process automation perth 6, ai workflow automation services perth 6, ai opportunity audit checklist 4, ai chatbot perth 4.

### Recommended next actions
1. Strengthen the Perth cluster, since impressions sit at position ~40: add internal links to `/ai-implementation-perth` from the home page, `/work` and the Perth/WA blog post, and tighten titles around "ai automation perth", "ai consulting perth" and "business process automation perth".
2. Work on the HubSpot-Xero guide (the top non-Perth AU query): expand it, add links to `/solutions/crm-automation`, and check title/meta for CTR.
3. Triage the 7 "Crawled, currently not indexed" and 4 noindex pages: confirm none are commercial pages meant to rank, then re-check the Pages report and AU position again at 30 days (about 20 Dec).

## Launch log, 30 November 2026

Commit 8fc6963 (Australian SEO launch) deployed to production. All new pages return 200, the three merged posts 308 to their replacements, and the two legal guides serve `noindex, follow`.

- Sitemap resubmitted in Search Console: 74 URLs discovered (was 67).
- IndexNow: 74 URLs submitted, response 202.
- Indexing requested (11, about the daily quota): /solutions/ai-receptionist, /pricing, /industries/air-conditioning, /work/hvac-enquiry-response-system (recrawl), /solutions/crm-automation (recrawl), /ai-implementation-perth (recrawl), /integrations/servicem8, /tools/missed-call-calculator, /blog/ai-receptionist-cost-australia, /industries/builders, /industries/clinics.
- A 12th request (HubSpot and Xero guide) returned "Quota exceeded", so the daily limit is about 11.
- Next batch (1 December, in this order, stop at the quota): /blog/hubspot-xero-integration-guide, /, /industries, /integrations, /work, /blog/ai-implementation-cost-australia, /blog/ai-for-wa-small-businesses, /blog/missed-call-text-back-systems-home-services, /blog/n8n-vs-make-vs-zapier-australia, /blog/ai-use-cases-small-business-australia, /blog/ai-operations-audit-checklist-australia.
- Batch after (2 December): /blog, /blog/ai-automation-stack-local-service-businesses-2026, /blog/speed-to-lead-2026-service-businesses, /blog/reduce-manual-crm-updates, /blog/ai-lead-response-service-businesses-10-day-build, /blog/business-process-automation-vs-ai-agents, /blog/train-your-team-to-use-ai, /work/construction-crm, /work/clinic-call-tracking-crm, /integrations/servicem8 if still not indexed.
- Re-check AU position and Pages report on 20 December against the baseline above.

## Indexing batch, 1 December 2026
Automated run. Every URL returned HTTP 200 (curl) before its request, so none were skipped. All 11 already showed "URL is on Google"; these requests ask for a recrawl.

- "Indexing requested" (10): /blog/hubspot-xero-integration-guide, /, /industries, /integrations, /work, /blog/ai-implementation-cost-australia, /blog/ai-for-wa-small-businesses, /blog/missed-call-text-back-systems-home-services, /blog/n8n-vs-make-vs-zapier-australia, /blog/ai-use-cases-small-business-australia.
- "Quota Exceeded" on the 11th: /blog/ai-operations-audit-checklist-australia. Carry it into the 2 December batch.
- Skipped: none.

## Round 2 launch, 1 December 2026
Commit aac874d deployed to production (page map: docs/seo/round-2-plan.md). All 11 new URLs return 200. Sitemap now lists 85 URLs (was 74). robots.txt names GPTBot, ClaudeBot, PerplexityBot, Google-Extended and other AI crawlers.

- New pages: /ai-implementation-sydney, /ai-implementation-melbourne, /ai-implementation-brisbane, /ai-implementation-adelaide, /integrations/xero, /integrations/n8n, /industries/plumbing, /industries/electricians, /blog/servicem8-vs-tradify-vs-simpro-vs-aroflo, /blog/virtual-receptionist-vs-ai-receptionist-australia, /blog/how-to-choose-ai-automation-agency-australia.
- Retargeted: home (AI automation agency), /ai-implementation (AI consultant), /solutions/ai-receptionist (AI receptionist Australia, AI answering service), /solutions/business-process-automation, both cost guides, the Xero HubSpot guide.
- New site-wide: call-back form on topic pages, city pages and posts; FAQPage schema; ProfessionalService schema.
- IndexNow: 85 URLs submitted, response 200.
- Google indexing quota for 1 December was already used by the scheduled batch. Scheduled: 2 December (sitemap resubmit plus the 11 new URLs), 3 December (pages changed in round 2), 4 December (remaining posts and case studies).

## Indexing batch, 3 December 2026
Automated run (the scheduled 2 December batch had not run: the sitemap still showed 30 Nov). Every URL returned HTTP 200 (curl) before its request, so none were skipped. All 10 inspected new URLs showed "URL is not on Google" (most "URL is unknown to Google"; /integrations/xero and /ai-implementation-adelaide "Discovered - currently not indexed").

- Sitemap resubmitted: https://bajwaa.dev/sitemap.xml, 85 URLs discovered (was 74), status Success.
- "Indexing requested" (10): /ai-implementation-sydney, /ai-implementation-melbourne, /integrations/xero, /blog/virtual-receptionist-vs-ai-receptionist-australia, /blog/servicem8-vs-tradify-vs-simpro-vs-aroflo, /ai-implementation-brisbane, /ai-implementation-adelaide, /integrations/n8n, /industries/plumbing, /industries/electricians.
- /ai-implementation-melbourne was requested twice by mistake (the inspection box did not take the next URL), which used one quota slot.
- "Quota Exceeded" on the 12th request: /blog/how-to-choose-ai-automation-agency-australia.
- Skipped: none.
- Carry to 3 December: /blog/how-to-choose-ai-automation-agency-australia (today's quota is used, so in practice this goes first in the 4 December batch, ahead of the round 2 changed pages).

## Round 3 launch, 3 December 2026
Commit be79e26 deployed to production (plan: docs/seo/round-3-plan.md; research: docs/seo/research/2026-12-03-*.md and docs/seo/ai-visibility/2026-12-03-engines-and-sources.md; off-site kit: docs/seo/offsite-round-3.md). Every sitemap URL and every internal link returned 200 on a local production build before release; all new URLs return 200 live.

- New pages: /integrations/simpro, /integrations/cliniko, /integrations/myob, /blog/christmas-january-call-cover-australia, /blog/xero-jax-explained, /blog/quote-follow-up-automation-tradies.
- Changed: home, /about, /ai-implementation, all five city pages, industries and integrations hubs and entries, /solutions/ai-receptionist, /pricing, 16 posts, post template (BreadcrumbList, topic-matched service link, call-back jump line), mobile sticky call-back, /contact cut to 4 required fields plus "Any time this week".
- Redirects (308): www.bajwaa.dev to apex, /workflows to /work, /product to /ai-implementation, two outreach posts to the Clay post, the sales-professionals post to /blog/quote-follow-up-automation-tradies.
- Noindex, follow: /ai-implementation-os, /services/websites, 7 sales tools, /tools/readiness-quiz. Both legal guides stay noindex pending owner sign-off.
- Sitemap: 79 URLs (was 85; noindexed and redirected URLs removed), per-page lastmod.
- IndexNow: 79 URLs submitted, response 200.
- Indexing schedule: the 3 Dec and 4 Dec scheduled batches were re-pointed at the round 3 pages (3 Dec: Christmas guide, simPRO, Cliniko, how-to-choose guide, plumbing, electricians, Xero, Brisbane, Adelaide, n8n, ServiceM8 comparison; 4 Dec: MYOB, JAX, quote follow-up, home, AI receptionist, Xero HubSpot guide, Perth, Sydney, Melbourne, /industries, /integrations).
- Carry to 5 December: /pricing, /blog/virtual-receptionist-vs-ai-receptionist-australia, /blog/missed-call-text-back-systems-home-services, /blog/ai-implementation-cost-australia, /industries/air-conditioning, /industries/clinics, /industries/builders, /integrations/servicem8, /ai-implementation, /about, /contact. Resubmit the sitemap in Google and Bing.
- The 2 Dec indexing batch session was still open in Chrome with no activity since 2 Dec 21:31 UTC; its results are not logged here.
- Scheduled (3 Dec): `bajwaa-gsc-indexing-batch-5` runs once on 5 Dec at 14:30 PKT with the carry list above plus the Google and Bing sitemap resubmit. `bajwaa-seo-round-3-check-dec-20` runs once on 20 Dec at 10:00 PKT and writes `docs/seo/round-3-check-2026-12-20.md`.

## Round 4 launch, 3 December 2026
- Commit dae79e6 deployed to production. New: /blog/is-ai-worth-it-small-trades-business-australia, /blog/servicem8-ai-receptionist-options, /solutions/missed-call-text-back, /solutions/lead-follow-up. Changed: cost guide, receptionist comparison, /integrations/n8n, /ai-operations-audit, short answer boxes on all indexable posts.
- All new and changed URLs return 200. Sitemap 83 URLs. IndexNow 200 for 83 URLs.
- From 7 December, Google indexing requests come from docs/seo/pipeline/index-queue.md through the bajwaa-gsc-indexing-daily task. Pipeline log: docs/seo/pipeline/LOG.md.

## Indexing batch 5, 5 December 2026
Automated run. The 3 December carry list matched today's list, so nothing extra went to the front. Every URL in today's list and all six inspect-only pages returned HTTP 200 (curl; /integrations/myob timed out once, then returned 200). The Claude in Chrome connection to the signed-in profile dropped repeatedly (about 8 disconnects over two hours) and Search Console showed "Something went wrong" on several requests, so the run stopped after 6 of 11 URLs.

- "Indexing requested" (3): /pricing (last crawl 30 Nov), /blog/missed-call-text-back-systems-home-services (last crawl 20 Nov), /industries/air-conditioning (last crawl 30 Nov).
- Already indexed, not requested (2): /blog/virtual-receptionist-vs-ai-receptionist-australia (on Google, last crawl 3 Dec 8:04 PM), /industries/clinics (on Google, last crawl 3 Dec 1:38 PM).
- Failed (1): /blog/ai-implementation-cost-australia (on Google, last crawl 1 Dec). Two attempts both ended in "Oops! Something went wrong. We had a problem submitting your indexing request."
- Not reached: /industries/builders (inspection returned "Something went wrong"), /integrations/servicem8, /ai-implementation, /about, /contact.
- Skipped for non-200: none.
- Quota stop point: none. Google never showed "Quota exceeded"; the run stopped on browser and Search Console errors.
- Inspect-only pages (/blog/christmas-january-call-cover-australia, /integrations/simpro, /integrations/cliniko, /integrations/myob, /ai-implementation-brisbane, /ai-implementation-adelaide): not inspected.
- Google sitemap resubmit: not done; discovered count not recorded.
- Bing sitemap resubmit: not done; URL count not recorded (last known 74).
- The Search Console tab opened by this run could not be closed because the extension was disconnected at the end.
- Carry to 6 December: /blog/ai-implementation-cost-australia, /industries/builders, /integrations/servicem8, /ai-implementation, /about, /contact; inspect the six pages above; resubmit https://bajwaa.dev/sitemap.xml in Google and Bing and record the counts.
