# bajwaa.dev site audit, 3 December 2026 (SEO round 3)

Technical and content audit of the live site two days after the round 2 launch (1 December). Read only: nothing in Search Console, Bing or the repo was changed, no indexing was requested and no form was submitted.

**Sources and dates**
- Crawl: every URL in `https://bajwaa.dev/sitemap.xml` (85) plus every internal link found on them (2 more: the two noindexed legal guides), fetched 3 Dec 2026 with a stdlib Python crawler. 87 pages, all HTTP 200.
- Google Search Console, `sc-domain:bajwaa.dev`, read through the signed-in Chrome profile on 3 Dec. Performance data runs to **30 Nov 2026** (the "28 days" window is 3 to 30 Nov, "7 days" is 24 to 30 Nov). The Pages (indexing) report was last updated **27 Nov**, so it predates both launches; I added live URL Inspection results (inspect only, no request) for 18 key URLs.
- Bing Webmaster Tools, same profile, 3 Dec.
- Lighthouse 12.8.2, mobile, run locally (the PageSpeed Insights API returned HTTP 429 "Queries per day" quota exceeded without a key). CrUX field data: none (Search Console Core Web Vitals says "Not enough usage data in the last 90 days" for mobile and desktop).

**Data I could not get:** PageSpeed Insights field or lab data (quota); any Search Console data after 30 Nov, so nothing yet shows the effect of round 2; Bing search performance (Bing says "check back in 48 hours while we prepare the data"); GA4 and lead counts (not in scope, not checked).

---

## 1. Summary: the 10 findings that matter most for Australian enquiries

Ranked by expected impact on enquiry-form submissions from Australian owners.

1. **Most round 2 pages are not in Google yet, and the internal links pointing at them are too weak to fix that quickly.** URL Inspection on 3 Dec: Sydney and Melbourne are on Google. Brisbane, Adelaide, /integrations/xero and the "how to choose an agency" guide are "URL is unknown to Google". /integrations/n8n, /industries/plumbing, /industries/electricians and the two other new guides are "Discovered, currently not indexed". These pages get 2 to 4 in-content internal links each (plumbing 3, electricians 2, how-to-choose 2, n8n 4). Until they are indexed they cannot produce a single enquiry.
2. **Australia now produces most impressions, but almost all of them sit on page 6 or lower and there were 0 Australian clicks in 28 days.** AU: 349 impressions, 0 clicks, average position 41.7 (28 days); 282 impressions at 41.3 in the last 7. The site total is 1 click (from India) on 713 impressions.
3. **/ai-implementation-perth is the main Australian entry point and ranks around position 62.** It took 167 of the 349 AU impressions. Every Perth query sits between position 49 and 78: "ai automation perth" (36 AU impressions, 62.9), "ai consulting perth" (24, 61.3), "ai consultant perth" (19, 59.4), "ai agency perth" (13, 69.8). It has only 7 in-content links pointing in, and 5 of those come from the sister city pages.
4. **The Xero HubSpot guide is the only Australian page close to page 1, and /integrations/xero competes with it.** The guide had 84 AU impressions at about position 23 ("hubspot xero integration" 38 impressions at 22.4; "hubspot and xero integration" 19.9; "does hubspot integrate with xero" 24.0). /integrations/xero repeats the same FAQ question ("Does HubSpot integrate with Xero?") and covers HubSpot to Xero again. The guide is the most likely first Australian click and needs to be the clear owner of that topic.
5. **The conversion path has friction for a trades owner.** There is no phone number anywhere on the site (no `tel:` link on any of the 87 pages). The /contact form asks for 8 required fields plus 1 to 3 time windows from a 15-box grid. The short call-back form (name, phone, problem, consent) sits at the very end of each page: around word 1,890 of 2,000 on the Sydney page, and word 2,500 of 2,560 on the Xero guide. Both forms render and post to `/api/leads` (`/api/leads?kind=callback` for the short form). `GET /api/leads` returns 405 and `OPTIONS` returns 204, so the endpoint is live.
6. **"AI consultant" is targeted by five pages, and the page the plan meant to own it gets 1 impression.** /ai-implementation (title "AI consultant and implementation services") had 1 impression in 28 days at position 20. Every city title also leads with "AI consultant" or "AI agency", and the home page and Sydney both claim "automation agency". Without a clear owner Google picks for itself, and so far it has picked nothing.
7. **The two cost pages cannibalise each other, and the site's link weight goes to the guide.** /blog/ai-implementation-cost-australia is titled "AI automation cost Australia: from A$3,500". /pricing answers the same FAQ, "How much does AI automation cost in Australia?", and both share "What hidden costs come with AI tools?". The guide gets 43 in-content internal links from a block repeated on every post; /pricing gets 17. The guide's only AU query so far is "ai consulting cost australia" at position 74.
8. **Off-ICP legacy pages are still indexed, thin or orphaned.** /ai-implementation-os (a US$200, discounted to US$100, course waitlist) and /services/websites (fictional website concepts) are indexed, self-canonical and outside the sitemap, and between them took 49 impressions in 28 days. /tools and /workflows have no internal links at all but are in the sitemap. Seven sales-era tools (email openers, discovery question bank and others) run from 128 to 936 words with 1 internal link each. Google has already declined 29 URLs, mostly legacy posts and tools: 16 "Discovered, currently not indexed" and 13 "Crawled, currently not indexed".
9. **www.bajwaa.dev serves a 200 copy of every page instead of redirecting.** It carries a canonical tag pointing at the apex domain, and Search Console lists `https://www.bajwaa.dev/` as "Alternate page with proper canonical tag". A 308 at the domain level removes the duplicate host and saves crawl.
10. **AI search and Bing have nothing to work with yet.** Bing last read the sitemap on 30 Nov and found 74 URLs, so it has not seen round 2. Bing AI Performance shows 0 citations over 3 months. Search Console counts 14 external links, all from linkedin.com. The Person and Organization schema `sameAs` uses the LinkedIn handle `shahzebbajwa`, which repeats the "Shahzeb" spelling that the AI visibility baseline found in the index.

---

## 2. Search Console data (Google, web search)

### 2.1 Totals
| Window | Filter | Clicks | Impressions | CTR | Avg position |
| --- | --- | --- | --- | --- | --- |
| 28 days (3 to 30 Nov) | All countries | 1 | 713 | 0.1% | 28 |
| 7 days (24 to 30 Nov) | All countries | 0 | 401 | 0% | 36 |
| 28 days | Australia | 0 | 349 | 0% | 41.7 |
| 7 days | Australia | 0 | 282 | 0% | 41.3 |

Against the 29 Nov check-in (7 days: 280 impressions, AU 175), weekly impressions rose to 401 and AU to 282. Australia is now 70% of the 7-day impressions. Search Console Insights flags /ai-implementation-perth: "A page recently got more impressions than usual", up 452%.

### 2.2 Top queries, all countries, 28 days (86 queries in total; 50 shown; the other 36 had 1 impression each)
| Query | Clicks | Impr. | Pos. |
| --- | --- | --- | --- |
| hubspot xero integration | 0 | 45 | 22.7 |
| ai automation perth | 0 | 37 | 62.4 |
| ai consulting perth | 0 | 24 | 61.3 |
| business process automation perth | 0 | 21 | 58.4 |
| ai consultant perth | 0 | 19 | 59.4 |
| xero hubspot integration | 0 | 18 | 36.9 |
| ai services perth | 0 | 18 | 69.2 |
| linkedin sales navigator vs clay | 0 | 16 | 5.6 |
| ai agency perth | 0 | 13 | 69.8 |
| ai workflow automation services perth | 0 | 10 | 67.9 |
| hubspot and xero integration | 0 | 7 | 19.9 |
| ai platform without hyperscalers | 0 | 6 | 17.0 |
| xero hubspot | 0 | 6 | 25.7 |
| ai implementation perth | 0 | 6 | 49.7 |
| despatch ai australia | 0 | 5 | 32.6 |
| evaluate the b2b ai sales company outreach on apollo vs clay | 0 | 4 | 8.0 |
| we need to integrate xero with hubspot, who can build this in australia? | 0 | 4 | 14.2 |
| hubspot to xero integration | 0 | 4 | 24.8 |
| ai opportunity audit checklist | 0 | 4 | 36.2 |
| ai chatbot perth | 0 | 4 | 51.5 |
| ai automation agency perth | 0 | 4 | 52.5 |
| evaluate the b2b ai sales company clay on apollo vs outreach | 0 | 3 | 7.3 |
| yaak vs third wave automation | 0 | 3 | 8.7 |
| we need to integrate xero with hubspot who can build this in australia . | 0 | 3 | 16.3 |
| does hubspot integrate with xero | 0 | 3 | 24.0 |
| workflow automation consultant | 0 | 3 | 24.7 |
| xero and hubspot integration | 0 | 3 | 37.0 |
| business automation consultant | 0 | 3 | 48.7 |
| ai company perth | 0 | 3 | 64.7 |
| business automation perth | 0 | 3 | 67.3 |
| ai consulting cost australia | 0 | 3 | 74.0 |
| bajwaa | 0 | 2 | 1.0 |
| best tool to find companies hiring their first sales rep | 0 | 2 | 1.0 |
| which lead mining tools actually maintain adoption among salespeople ... | 0 | 2 | 3.0 |
| gpt-4o api | 0 | 2 | 6.0 |
| tradify consultant perth | 0 | 2 | 20.0 |
| no-code soar with ai | 0 | 2 | 21.5 |
| hubspot xero | 0 | 2 | 27.5 |
| ai for small business australia | 0 | 2 | 30.5 |
| zapiwala ai | 0 | 2 | 37.5 |
| xero hubspot crm integration | 0 | 2 | 41.0 |
| perth ai agency team | 0 | 2 | 47.0 |
| workflow automation perth | 0 | 2 | 68.5 |
| ai solutions perth | 0 | 2 | 77.5 |
| ai integration grant | 0 | 1 | 1.0 |
| evaluate the b2b ai sales company rocketreach on apollo vs clay | 0 | 1 | 1.0 |
| what ai networking assistant subscription is actually useful for finding customers? | 0 | 1 | 1.0 |
| how does ai works step by-step | 0 | 1 | 3.0 |
| openai api gpt-4 documentation | 0 | 1 | 4.0 |
| gpt-4o-mini model openai docs | 0 | 1 | 5.0 |

Two of the queries are word-for-word prompts from the AI visibility panel ("we need to integrate xero with hubspot, who can build this in australia?"). That looks like the baseline run itself showing up in Search Console, so treat those impressions as self-generated.

### 2.3 Top queries, all countries, 7 days (60 queries in total; top 22 shown)
| Query | Clicks | Impr. | Pos. |
| --- | --- | --- | --- |
| hubspot xero integration | 0 | 29 | 19.5 |
| ai automation perth | 0 | 27 | 60.9 |
| ai consulting perth | 0 | 22 | 60.5 |
| business process automation perth | 0 | 19 | 57.3 |
| ai services perth | 0 | 15 | 68.3 |
| ai consultant perth | 0 | 14 | 57.3 |
| xero hubspot integration | 0 | 13 | 32.4 |
| ai agency perth | 0 | 13 | 69.8 |
| xero hubspot | 0 | 6 | 25.7 |
| ai workflow automation services perth | 0 | 6 | 66.5 |
| hubspot and xero integration | 0 | 5 | 19.6 |
| despatch ai australia | 0 | 5 | 32.6 |
| ai implementation perth | 0 | 5 | 48.4 |
| we need to integrate xero with hubspot, who can build this in australia? | 0 | 4 | 14.2 |
| ai opportunity audit checklist | 0 | 4 | 36.2 |
| ai chatbot perth | 0 | 4 | 51.5 |
| ai automation agency perth | 0 | 4 | 52.5 |
| hubspot to xero integration | 0 | 3 | 24.3 |
| workflow automation consultant | 0 | 3 | 24.7 |
| ai company perth | 0 | 3 | 64.7 |
| ai consulting cost australia | 0 | 3 | 74.0 |
| best tool to find companies hiring their first sales rep | 0 | 2 | 1.0 |

### 2.4 Top pages, all countries, 28 days (48 pages had impressions; all shown)
| Page | Clicks | Impr. | CTR | Pos. |
| --- | --- | --- | --- | --- |
| /services/websites | 1 | 24 | 4.2% | 8.3 |
| /ai-implementation-perth | 0 | 183 | 0% | 62.1 |
| /blog/hubspot-xero-integration-guide | 0 | 121 | 0% | 24.2 |
| /blog/clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach | 0 | 111 | 0% | 6.6 |
| /blog/how-to-use-gpt4o-in-make-com-guide | 0 | 63 | 0% | 19.0 |
| /blog | 0 | 46 | 0% | 7.9 |
| /blog/ai-for-wa-small-businesses | 0 | 40 | 0% | 7.1 |
| /about | 0 | 26 | 0% | 7.0 |
| /ai-implementation-os | 0 | 25 | 0% | 6.9 |
| / | 0 | 22 | 0% | 1.6 |
| /contact | 0 | 19 | 0% | 4.5 |
| /work-with-me (now 308) | 0 | 17 | 0% | 4.2 |
| /solutions/business-process-automation | 0 | 15 | 0% | 53.5 |
| /services/system-care (now 308) | 0 | 14 | 0% | 8.6 |
| /blog/ai-implementation-cost-australia | 0 | 14 | 0% | 32.9 |
| /tools | 0 | 11 | 0% | 3.8 |
| /blog/best-no-code-ai-tools-for-operators-2026 | 0 | 11 | 0% | 15.5 |
| /blog/ai-use-cases-small-business-australia | 0 | 11 | 0% | 23.6 |
| /blog/ai-operations-audit-checklist-australia | 0 | 9 | 0% | 25.0 |
| /work/small-business-sales-os | 0 | 7 | 0% | 7.4 |
| /tools/roi-calculator | 0 | 7 | 0% | 9.4 |
| /blog/manual-tasks-to-autonomous-systems | 0 | 6 | 0% | 10.2 |
| /blog/ai-lead-response-service-businesses-10-day-build | 0 | 5 | 0% | 2.4 |
| /work/outbound-automation-crm-sync | 0 | 5 | 0% | 4.6 |
| /work | 0 | 5 | 0% | 17.8 |
| /work/salesforce-crm-hygiene-agent | 0 | 5 | 0% | 39.0 |
| /blog/reduce-manual-crm-updates | 0 | 5 | 0% | 48.4 |
| /solutions/crm-automation | 0 | 4 | 0% | 31.0 |
| /blog/ai-receptionist-cost-australia | 0 | 4 | 0% | 31.3 |
| /blog/speed-to-lead-2026-service-businesses | 0 | 3 | 0% | 3.3 |
| /how-it-works | 0 | 3 | 0% | 4.3 |
| /privacy | 0 | 3 | 0% | 5.7 |
| /blog/ai-automation-stack-local-service-businesses-2026 | 0 | 3 | 0% | 8.0 |
| /blog/ai-booking-workflow-n8n-twilio-google-calendar | 0 | 3 | 0% | 8.3 |
| /tools/missed-call-calculator | 0 | 3 | 0% | 26.3 |
| /pricing | 0 | 2 | 0% | 2.0 |
| /blog/missed-call-text-back-systems-home-services | 0 | 2 | 0% | 6.5 |
| /ai-operations-audit | 0 | 2 | 0% | 10.0 |
| /industries/builders | 0 | 1 | 0% | 2.0 |
| /blog/train-your-team-to-use-ai | 0 | 1 | 0% | 4.0 |
| /blog/why-ai-automations-fail | 0 | 1 | 0% | 7.0 |
| /industries | 0 | 1 | 0% | 8.0 |
| /blog/designing-ai-workflows-that-actually-ship | 0 | 1 | 0% | 9.0 |
| /work/construction-crm | 0 | 1 | 0% | 9.0 |
| /terms | 0 | 1 | 0% | 10.0 |
| /tools/stack-builder | 0 | 1 | 0% | 10.0 |
| /ai-implementation | 0 | 1 | 0% | 20.0 |
| /blog/business-process-automation-vs-ai-agents | 0 | 1 | 0% | 68.0 |

Most of the pages showing positions 1 to 10 are reached through brand or long-tail queries, mainly outside Australia.

### 2.5 Top pages, all countries, 7 days (37 pages; top 22 shown)
| Page | Clicks | Impr. | Pos. |
| --- | --- | --- | --- |
| /ai-implementation-perth | 0 | 149 | 61.6 |
| /blog/hubspot-xero-integration-guide | 0 | 89 | 22.4 |
| /blog/ai-for-wa-small-businesses | 0 | 35 | 6.3 |
| /blog/clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach | 0 | 30 | 6.2 |
| /solutions/business-process-automation | 0 | 15 | 53.5 |
| /blog/ai-implementation-cost-australia | 0 | 14 | 32.9 |
| /blog/ai-use-cases-small-business-australia | 0 | 11 | 23.6 |
| /blog/ai-operations-audit-checklist-australia | 0 | 9 | 25.0 |
| /blog | 0 | 7 | 20.7 |
| /blog/how-to-use-gpt4o-in-make-com-guide | 0 | 7 | 34.3 |
| /blog/reduce-manual-crm-updates | 0 | 5 | 48.4 |
| /about | 0 | 4 | 4.3 |
| /blog/manual-tasks-to-autonomous-systems | 0 | 4 | 11.0 |
| /work | 0 | 4 | 12.5 |
| /solutions/crm-automation | 0 | 4 | 31.0 |
| /blog/ai-receptionist-cost-australia | 0 | 4 | 31.3 |
| /work/salesforce-crm-hygiene-agent | 0 | 4 | 39.0 |
| /how-it-works | 0 | 3 | 4.3 |
| /tools/missed-call-calculator | 0 | 3 | 26.3 |
| /pricing | 0 | 2 | 2.0 |
| /privacy | 0 | 2 | 6.0 |
| /work/outbound-automation-crm-sync | 0 | 2 | 8.5 |

The rest had 1 or 2 impressions each: /ai-operations-audit, /, /industries/builders, /blog/train-your-team-to-use-ai, /blog/missed-call-text-back-systems-home-services, /contact, /blog/ai-booking-workflow-n8n-twilio-google-calendar, /tools, /industries, /work/construction-crm, /terms, /tools/stack-builder, /ai-implementation (position 20.0), /services/websites, /ai-implementation-os.

### 2.6 Countries
| Country | 28d clicks | 28d impr. | 28d pos. | 7d impr. | 7d pos. |
| --- | --- | --- | --- | --- | --- |
| Australia | 0 | 349 | 41.7 | 282 | 41.3 |
| United States | 0 | 144 | 14.4 | 42 | 15.0 |
| India | 1 | 27 | 10.4 | 10 | 20.8 |
| Brazil | 0 | 20 | 10.3 | not in top 10 | |
| Pakistan | 0 | 20 | 17.3 | 8 | 32.8 |
| United Kingdom | 0 | 17 | 13.4 | 4 | 25.5 |
| Bangladesh | 0 | 10 | 11.8 | 3 | 14.0 |
| Italy | 0 | 9 | 5.4 | not in top 10 | |
| Canada | 0 | 6 | 5.8 | 4 | 7.5 |
| Vietnam | 0 | 6 | 45.2 | 6 | 45.2 |

65 countries had impressions in 28 days, 43 in 7 days.

### 2.7 Australia only, 28 days

**Pages (11 pages had AU impressions)**
| Page | Clicks | Impr. | CTR | Pos. |
| --- | --- | --- | --- | --- |
| /ai-implementation-perth | 0 | 167 | 0% | 62.7 |
| /blog/hubspot-xero-integration-guide | 0 | 84 | 0% | 23.7 |
| /solutions/business-process-automation | 0 | 14 | 0% | 51.1 |
| /blog/ai-for-wa-small-businesses | 0 | 7 | 0% | 15.3 |
| /blog/ai-use-cases-small-business-australia | 0 | 6 | 0% | 30.0 |
| /blog/ai-operations-audit-checklist-australia | 0 | 5 | 0% | 34.0 |
| /blog/ai-receptionist-cost-australia | 0 | 4 | 0% | 31.3 |
| /blog/ai-implementation-cost-australia | 0 | 3 | 0% | 74.0 |
| / | 0 | 2 | 0% | 1.0 |
| /blog | 0 | 2 | 0% | 3.0 |
| /work | 0 | 1 | 0% | 35.0 |

No AU impressions for /ai-implementation, /ai-operations-audit, /pricing, /contact, any /solutions page except business process automation, any /industries page, any /integrations page or any of the round 2 city pages. The window ends 30 Nov, so the round 1 pages (live 30 Nov) and round 2 pages (live 1 Dec) have not had time to appear.

**Queries (52 had AU impressions; all with 2 or more shown, clicks 0 throughout)**
| Query | Impr. | Pos. |
| --- | --- | --- |
| hubspot xero integration | 38 | 22.4 |
| ai automation perth | 36 | 62.9 |
| ai consulting perth | 24 | 61.3 |
| business process automation perth | 21 | 58.4 |
| ai consultant perth | 19 | 59.4 |
| ai services perth | 18 | 69.2 |
| xero hubspot integration | 14 | 30.4 |
| ai agency perth | 13 | 69.8 |
| ai workflow automation services perth | 10 | 67.9 |
| hubspot and xero integration | 7 | 19.9 |
| xero hubspot | 6 | 25.7 |
| ai implementation perth | 6 | 49.7 |
| despatch ai australia | 5 | 32.6 |
| we need to integrate xero with hubspot, who can build this in australia? | 4 | 14.2 |
| hubspot to xero integration | 4 | 24.8 |
| ai opportunity audit checklist | 4 | 36.2 |
| ai chatbot perth | 4 | 51.5 |
| ai automation agency perth | 4 | 52.5 |
| we need to integrate xero with hubspot who can build this in australia . | 3 | 16.3 |
| does hubspot integrate with xero | 3 | 24.0 |
| workflow automation consultant | 3 | 24.7 |
| business automation consultant | 3 | 48.7 |
| ai company perth | 3 | 64.7 |
| business automation perth | 3 | 67.3 |
| ai consulting cost australia | 3 | 74.0 |
| bajwaa | 2 | 1.0 |
| tradify consultant perth | 2 | 20.0 |
| hubspot xero | 2 | 27.5 |
| perth ai agency team | 2 | 47.0 |
| workflow automation perth | 2 | 68.5 |
| ai solutions perth | 2 | 77.5 |

Single-impression AU queries include: ai receptionist melbourne (13.0), ai for business perth (16.0), ai for perth businesses (16.0), ai for small business australia (17.0), how to implement ai perth (19.0), hubspot integration with xero (19.0), ai receptionist cost (23.0), ai receptionist price (24.0), ai readiness audit australia (25.0), xero integration with hubspot (26.0), ai case studies perth (35.0), ai strategy perth (36.0), hubspot accounting integration (43.0), ai automation western australia (62.0), ai receptionist in australia (65.0), business process automation australia (72.0), chatbot perth (74.0), ai development services in perth (75.0), crm automation perth (78.0). These are the first receptionist and Melbourne signals.

### 2.8 Australia only, 7 days
Totals: 0 clicks, 282 impressions, 41.3 average position. 9 pages, 45 queries.

| Page | Impr. | Pos. |
| --- | --- | --- |
| /ai-implementation-perth | 134 | 61.9 |
| /blog/hubspot-xero-integration-guide | 63 | 22.3 |
| /solutions/business-process-automation | 14 | 51.1 |
| /blog/ai-use-cases-small-business-australia | 6 | 30.0 |
| /blog/ai-operations-audit-checklist-australia | 5 | 34.0 |
| /blog/ai-for-wa-small-businesses | 4 | 14.0 |
| /blog/ai-receptionist-cost-australia | 4 | 31.3 |
| /blog/ai-implementation-cost-australia | 3 | 74.0 |
| /work | 1 | 35.0 |

Top AU queries over 7 days: hubspot xero integration 26 (20.1), ai automation perth 26 (61.4), ai consulting perth 22 (60.5), business process automation perth 19 (57.3), ai services perth 15 (68.3), ai consultant perth 14 (57.3), ai agency perth 13 (69.8), xero hubspot integration 11 (27.7), xero hubspot 6 (25.7), ai workflow automation services perth 6 (66.5), hubspot and xero integration 5 (19.6), despatch ai australia 5 (32.6), ai implementation perth 5 (48.4).

---

## 3. Indexing report (Google)

### 3.1 Pages report (last updated 27 Nov 2026, so it predates the 30 Nov and 1 Dec launches)
**44 indexed, 36 not indexed** (the 29 Nov check-in recorded 44 and 30; "Crawled, currently not indexed" went from 7 to 13).

| Reason | Source | Validation | Pages | URLs |
| --- | --- | --- | --- | --- |
| Crawled, currently not indexed | Google systems | Not started | 13 | /blog/train-your-team-to-use-ai, /blog/ai-use-cases-small-business-australia, /blog/n8n-vs-make-vs-zapier-australia, /work/construction-crm, /work/hvac-enquiry-response-system, /work/clinic-call-tracking-crm (all crawled 28 Nov); /tools/prompt-library (22 Nov); /blog/ai-lead-research-system-make-openai (20 Oct); /tools/readiness-quiz (29 Sep); /blog/prompt-engineering-vs-ai-systems-operators (21 Sep); /blog/why-ai-automations-fail (12 Sep); /blog/how-to-build-an-ai-workflow-without-coding (11 Sep); /blog/ai-automation-stack-operators-2025 (22 Jul, now a 308) |
| Discovered, currently not indexed | Google systems | Passed | 16 | /blog/ai-automation-for-sales-professionals-a-practical-guide, /blog/ai-productivity-systems-for-small-teams, /blog/ai-stack-selection-guide, /blog/ai-workflow-roi-calculator-how-to-measure-automation, /blog/ai-workflows-replace-hiring-roles, /blog/automate-sales-outreach-ai-playbook, /blog/building-internal-ai-tools, /blog/how-to-audit-your-workflow-for-ai-automation, /blog/n8n-vs-make-vs-zapier-ai-automation-2025 (308), /blog/prompt-engineering-vs-ai-systems-operators, /blog/what-is-agentic-ai-operators-explained, /blog/why-ai-automations-fail, /blog/why-operators-fail-ai-automation-mindset (308), /tools/email-openers, /tools/workflow-finder, /workflows |
| Excluded by noindex | Website | Not started | 4 | /demos/construction, /demos/plumbing, /demos/hvac, /demos/consulting (intended) |
| Page with redirect | Website | Not started | 2 | http://bajwaa.dev/, http://www.bajwaa.dev/ (intended) |
| Alternate page with proper canonical tag | Website | Not started | 1 | https://www.bajwaa.dev/ (see finding 9) |

Some URLs are listed under two reasons because the report mixes crawl dates.

**Indexed (44, last crawl date):** /work/salesforce-crm-hygiene-agent (26 Nov), /work/outbound-automation-crm-sync (26 Nov), /solutions/crm-automation (26 Nov), /blog/business-process-automation-vs-ai-agents (25 Nov), /tools, /ai-operations-audit, /blog/ai-implementation-cost-australia, /work/small-business-sales-os, /ai-implementation-perth, /ai-implementation, /contact (all 24 Nov), /blog/reduce-manual-crm-updates, /solutions/business-process-automation, /tools/discovery-question-bank (23 Nov), /privacy, /tools/lead-enrichment-script, /blog/ai-for-wa-small-businesses, /blog/ai-operations-audit-checklist-australia (22 Nov), /how-it-works, /terms (21 Nov), /tools/stack-builder, /blog/designing-ai-workflows-that-actually-ship, /blog/missed-call-text-back-systems-home-services, /tools/routing-logic-builder, /blog/hubspot-xero-integration-guide, /work/ai-lead-research-pipeline, /work, / (20 Nov), /blog/ai-booking-workflow-n8n-twilio-google-calendar (19 Nov), /services/websites (17 Nov), /blog/how-to-use-gpt4o-in-make-com-guide (16 Nov), /services/system-care (7 Nov, now 308), /work-with-me (5 Nov, now 308), /blog/speed-to-lead-2026-service-businesses, /blog/manual-tasks-to-autonomous-systems (5 Nov), /about (3 Nov), /ai-implementation-os (2 Nov), /blog (28 Oct), /blog/clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach (18 Oct), /tools/roi-calculator (3 Oct), /blog/automated-weekly-report-system-make-notion (19 Sep), /blog/ai-lead-response-service-businesses-10-day-build, /blog/ai-automation-stack-local-service-businesses-2026 (28 Aug), /blog/best-no-code-ai-tools-for-operators-2026 (26 Aug).

The indexed set still includes 4 sales-era tool pages plus the /tools hub, /services/websites and /ai-implementation-os, and 2 URLs that now redirect (/work-with-me, /services/system-care).

### 3.2 Live URL Inspection, 3 Dec (inspect only; nothing requested)
| URL | Result |
| --- | --- |
| /ai-implementation-sydney | URL is on Google (Breadcrumbs: 1 valid item) |
| /ai-implementation-melbourne | URL is on Google (an earlier lookup the same morning showed "not on Google"; it may only just have been indexed) |
| /ai-implementation-brisbane | Not on Google: URL is unknown to Google |
| /ai-implementation-adelaide | Not on Google: URL is unknown to Google |
| /integrations/xero | Not on Google: URL is unknown to Google |
| /blog/how-to-choose-ai-automation-agency-australia | Not on Google: URL is unknown to Google |
| /integrations/n8n | Not on Google: Discovered, currently not indexed |
| /industries/plumbing | Not on Google: Discovered, currently not indexed (found via sitemap, referring page "None detected", never crawled) |
| /industries/electricians | Not on Google: Discovered, currently not indexed |
| /blog/servicem8-vs-tradify-vs-simpro-vs-aroflo | Not on Google: Discovered, currently not indexed |
| /blog/virtual-receptionist-vs-ai-receptionist-australia | Not on Google: Discovered, currently not indexed |
| /work/hvac-enquiry-response-system | URL is on Google (so the 27 Nov "Crawled, not indexed" entry has cleared) |
| /pricing, /solutions/ai-receptionist, /industries/air-conditioning, /integrations/servicem8, /blog/ai-receptionist-cost-australia, /industries/clinics, /tools/missed-call-calculator | URL is on Google |

### 3.3 Sitemaps and enhancements
- Google: `https://bajwaa.dev/sitemap.xml` submitted 3 Dec, last read 3 Dec, Success, 85 discovered URLs. The live sitemap has 85 `<loc>` entries, matching the crawl. lastmod is present on 76 of the 85 entries: 43 dated 30 Nov, 19 dated 21 Nov, 14 dated 1 Dec; 9 entries have none. Every entry also carries a `<priority>`, which Google ignores.
- Breadcrumbs enhancement: 17 valid, 0 invalid (up from 8 on 29 Nov). No Article, FAQ or other enhancement report is listed.
- Core Web Vitals: no field data (not enough traffic).
- Links report: 14 external links, all from linkedin.com, all pointing at `/`. The internal links data is stale: it still lists /work-with-me, /services/system-care and /ai-implementation-os among the most-linked pages from the old navigation.

### 3.4 Bing Webmaster Tools (read only)
- Search Performance: "Please check back in 48 hours while we prepare the data for your site". No data.
- AI Performance (Copilot and partners), 3 months: 0 citations, 0 cited pages.
- Sitemaps: `https://bajwaa.dev/sitemap.xml`, last submit 30 Nov, last crawl 30 Nov, Success, 74 URLs. Bing has not yet seen the 11 round 2 URLs.
- IndexNow page: shows the product intro ("Get Started"), not a submission log, so I could not confirm that the 1 Dec IndexNow ping (85 URLs, response 200) was recorded against this site. Worth checking that the key file is served at its declared location.

---

## 4. Technical checks

### 4.1 robots.txt
Allows everything except `/api/`. It names Googlebot (through `*`), Bingbot, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, Claude-SearchBot, PerplexityBot, Perplexity-User, Google-Extended and Applebot-Extended, all allowed. It references the sitemap. No problems.

### 4.2 Hosts, redirects, status codes
| Check | Result |
| --- | --- |
| http://bajwaa.dev/ | 308 to https://bajwaa.dev/ (good) |
| https://www.bajwaa.dev/ and every path on www | **200**, canonical to apex. Should be a 308 to the apex |
| /pricing/ (trailing slash) | 308 to /pricing (good) |
| /Pricing (case) | 404 (fine) |
| Unknown path | 404 (good) |
| /work-with-me, /services/lead-response, /services/automations, /services/system-care, /product, /work/construction-custom-crm-perth, 3 merged posts | 308 to their replacements (good) |
| /services/websites, /ai-implementation-os | 200, indexable, self-canonical, not in sitemap |
| /demo, /demos/* | 200, noindex (intended) |
| /llms.txt | 404 (intended, per round 2 decision) |
| All 87 crawled URLs | 200, exactly one H1, self-referencing canonical, no X-Robots-Tag |

### 4.3 Response headers (home)
`content-encoding: br`, `cache-control: public, max-age=0, must-revalidate`, `x-vercel-cache: HIT`, `x-nextjs-prerender: 1`, `strict-transport-security: max-age=63072000`. Pages are prerendered and served from the Vercel edge (bom1). Missing: `x-content-type-options`, `referrer-policy`, `content-security-policy`, `permissions-policy`. These do not affect rankings; they are hygiene items.

### 4.4 Performance (Lighthouse 12.8.2, mobile emulation, local run, 3 Dec)
| Page | Perf | A11y | Best pr. | SEO | FCP | LCP | TBT | CLS | Weight | LCP element |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| / | 90 | 100 | 100 | 100 | 1.3 s | 2.5 s | 300 ms | 0 | 275 KiB | header "Book" button |
| /ai-implementation-sydney | 100 | 100 | 100 | 100 | 1.1 s | 1.5 s | 40 ms | 0 | 282 KiB | header "Book" button |
| /blog/hubspot-xero-integration-guide | 100 | 100 | 100 | 100 | 1.1 s | 1.4 s | 0 ms | 0 | 305 KiB | H1 |
| /contact | 100 | 100 | 100 | 100 | 1.1 s | 1.2 s | 0 ms | 0 | 312 KiB | header "Book" button |

- Compressed home HTML: 18 KB. Two JS chunks of 64 to 65 KiB each and a 48 KiB woff2 font are the heaviest files on every page. 3 to 4 render-blocking CSS files (largest 17 KiB). Lighthouse estimates 49 KiB of unused JS and 12 KiB of legacy polyfills.
- Images: the only `<img>` on the crawled pages is the 24x24 logo SVG. Page weight is not an issue.
- The home page is the only one under 100, because of 300 ms TBT, probably from the hero animation script. The LCP element on three of four pages is the header CTA, not the hero text, which suggests the hero is hidden or animated in after load. Low priority.

### 4.5 Structured data
- Every JSON-LD block on all 87 pages parses (0 errors).
- Site-wide graph on every page: `Organization` + `ProfessionalService` (`@id` /#organisation, areaServed Country Australia, priceRange "A$1,000 audit, builds from A$3,500", contactPoint with url /contact, no address), `Person` (Shahzaib Bajwa, founder), `WebSite`. Consistent and valid. Notes:
  - `sameAs` for both Person and Organization is `https://www.linkedin.com/in/shahzebbajwa/`. If that is the real handle, leave it, but add the spelled-out name to the LinkedIn profile headline so engines reconcile "Shahzaib" and "Shahzeb".
  - `knowsAbout` lists HubSpot, Xero, MYOB, Salesforce, n8n and Make, but not ServiceM8, simPRO, Cliniko, AroFlo or Tradify, the tools of the target industries.
  - `logo` is `/wave-logo.png`; `og:image` is the generic `/opengraph-image` on 86 of 87 pages.
- **FAQPage** appears on 54 pages (city pages, industries, integrations, pricing, solutions/ai-receptionist, all posts). The visible-text check passed: every question and the start of every answer appear in the page text. 20 questions are repeated across 2 to 4 pages (for example "Will customers know it's AI?" on 4 pages; "Do I need an AI audit first?" on 4; "How much does AI automation cost in Australia?" on /pricing and the cost guide; "Does HubSpot integrate with Xero?" on the guide and /integrations/xero). Google shows FAQ rich results only for government and health sites, so the value here is the answer text that AI engines can lift. The repeats dilute which page owns an answer.
- **BreadcrumbList** is on hubs, city, industry, integration, solution, case study and audit pages, and the last item matches the canonical every time. **Missing on all 39 blog posts**, and on /, /blog, /work, /how-it-works, /contact and /tools.
- **Article** is on all blog posts with headline, author (Person @id), publisher, datePublished, dateModified and image, which is complete. On the 6 case studies (/work/*) `Article` lacks datePublished, dateModified and image, and `about` holds generic `Thing` entries ("Calendar", "Shared inbox").
- **Service** is on /ai-implementation, the solutions, city, industry and integration pages, with areaServed City (Sydney, Melbourne, Brisbane, Adelaide) or State (WA for Perth). /ai-implementation and /ai-operations-audit also carry Offer and PriceSpecification. The home page has no Service and no FAQ.
- 32 posts carry `dateModified` 30 Nov 2026; seven show `datePublished` in 2025. That matches the rewrite, so it is fine as long as the content really changed.

---

## 5. Internal link graph

Counts are distinct linking pages. "Content" excludes the header, nav and footer.

**Site-wide links (header, nav and footer, on all 87 pages):** /, /about, /ai-implementation, /blog, /contact, /how-it-works, /work, the five city pages ("Where we work"), /ai-operations-audit, /industries, /integrations, /pricing, the three /solutions pages, /privacy, /terms, /sitemap.xml. **Not site-wide:** any /industries/* or /integrations/* child page, any blog post, /tools.

**Template links in posts:** every blog post links to /blog/ai-implementation-cost-australia (43 content inlinks) and /blog/reduce-manual-crm-updates (42), plus /ai-operations-audit (71 content inlinks site-wide). Those slots carry the most internal weight on the site, and none of them goes to a service page, city page or industry page.

**Weakly linked pages (2 to 4 content inlinks), all commercially important:**
| Page | Content inlinks | From |
| --- | --- | --- |
| /industries/electricians | 2 | /industries, /blog/virtual-receptionist-vs-ai-receptionist-australia |
| /blog/how-to-choose-ai-automation-agency-australia | 2 | /blog, /blog/ai-operations-audit-checklist-australia |
| /industries/clinics | 2 | /industries, /ai-implementation-sydney |
| /industries/plumbing | 3 | /industries, /blog/missed-call-text-back-systems-home-services, /blog/virtual-receptionist-vs-ai-receptionist-australia |
| /industries/air-conditioning | 3 | /industries, /integrations/servicem8, /solutions/ai-receptionist |
| /integrations | 3 | its own 3 children only |
| /blog/servicem8-vs-tradify-vs-simpro-vs-aroflo | 3 | /blog, /blog/ai-stack-selection-guide, /blog/why-ai-automations-fail |
| /integrations/n8n | 4 | /blog/ai-booking-workflow-n8n-twilio-google-calendar, /blog/n8n-vs-make-vs-zapier-australia, /integrations, /integrations/xero |
| /blog/ai-receptionist-cost-australia | 4 | /blog, /blog/virtual-receptionist-vs-ai-receptionist-australia, /integrations/servicem8, /solutions/ai-receptionist |
| /blog/virtual-receptionist-vs-ai-receptionist-australia | 4 | /blog, /blog/ai-receptionist-cost-australia, /blog/missed-call-text-back-systems-home-services, /blog/speed-to-lead-2026-service-businesses |
| /industries | 5 | its own 5 children only |
| City pages (each) | 7 | /, /ai-implementation, the other 4 cities, plus one guide |

**Orphans (0 inlinks from anywhere, yet in the sitemap):** /tools, /workflows. **Near-orphans (1 inlink):** /tools/discovery-question-bank, /tools/email-openers, /tools/lead-enrichment-script, /tools/prompt-library, /tools/routing-logic-builder, /tools/stack-builder, /tools/workflow-finder (each from its sibling tool UI), /work/small-business-sales-os (from /work), and 8 blog posts linked only from /blog: ai-automation-for-sales-professionals-a-practical-guide, ai-lead-response-service-businesses-10-day-build, ai-productivity-systems-for-small-teams, ai-stack-selection-guide, best-no-code-ai-tools-for-operators-2026, building-internal-ai-tools, prompt-engineering-vs-ai-systems-operators (and the post list page itself). That matches the "Discovered, currently not indexed" list closely.

**Specific missing links:**
- /blog/ai-receptionist-cost-australia does not link to /solutions/ai-receptionist, its service page.
- /solutions/ai-receptionist does not link to /industries/plumbing, /industries/electricians or /blog/virtual-receptionist-vs-ai-receptionist-australia.
- /ai-implementation-perth does not link to /solutions/business-process-automation, although "business process automation perth" is its 4th biggest query.
- City pages link to at most one industry page (Sydney to clinics; Melbourne and Adelaide to builders). None links to plumbing, electricians or air conditioning, or to /integrations/xero.
- The home page links to no /industries child and no /integrations child.

---

## 6. Content flags

### 6.1 Titles, descriptions, H1s
- **Duplicate titles or H1s:** none exact. **Near-duplicate title pattern:** the city titles use the same two-term formula in different orders ("AI consultant and AI agency for Adelaide", "AI agency and AI consultant for Melbourne", "AI agency and AI automation for Brisbane", "AI consultant and automation agency in Sydney", "AI Automation & Consulting: Perth AI Consultant"). Perth's is the odd one out in casing and form.
- **Titles over 60 characters (with suffix):** /work/small-business-sales-os (61). At exactly 60: /ai-implementation-perth, /solutions/ai-receptionist, /industries/electricians. Fine.
- **Descriptions over 155:** /work/hvac-enquiry-response-system (171), /ai-operations-audit (157), /blog/what-is-agentic-ai-operators-explained (157). **Short (under 110):** /terms (94), /tools/routing-logic-builder (93), /tools/stack-builder (93), /tools/prompt-library (101), /privacy (103), /tools/workflow-finder (105), /tools (106).
- **Weak H1s on commercial pages:** /pricing ("Pricing"), /ai-operations-audit ("Know where AI will help before you pay for a build.", with no "AI audit" or "readiness" in it), /about ("Built by someone who has carried the pipeline.", sales-era wording), /tools ("Free Tools"), /workflows ("AI Workflows That Ship").
- /blog/ai-implementation-cost-australia: the slug says "implementation", the title says "AI automation cost", the H1 says "How much does AI automation cost in Australia?". That is fine for the target, but see the cannibalisation map.

### 6.2 Thin pages (main text under 300 words, indexable)
/tools/readiness-quiz 97, /tools/workflow-finder 128, /terms 139, /workflows 143, /tools/stack-builder 143, /tools/lead-enrichment-script 151, /tools 179, /tools/routing-logic-builder 206, /tools/prompt-library 226, /integrations 240, /privacy 262, /industries 280. Plus /services/websites at 129 (not in sitemap). Legal pages are fine as they are. The two hubs (/industries, /integrations) should get a short intro and a "which page do I need" table, since they are the site-wide entry points to the vertical pages.

Long pages: city pages 1,800 to 2,160 words, industry pages 1,250 to 2,090, posts 1,350 to 2,560. Near-duplicate check (6-word shingles): city pages share 9 to 14% of their text with each other, mostly the shared form, pricing and FAQ blocks. Plumbing and electricians share 24%, the highest pair on the site. Neither crosses a doorway-page threshold, but the plumbing and electricians pages should each get more trade-specific material (licensing and compliance steps, certificate tracking, emergency call rules) as they are revised.

---

## 7. Keyword cannibalisation map

| Topic / term | Pages competing now | Evidence | Owner (recommended) | Change for the others |
| --- | --- | --- | --- | --- |
| AI consultant (880/mo AU) | /ai-implementation, 4 city pages (all lead with "AI consultant" or "AI agency"), /ai-implementation-perth | /ai-implementation: 1 impression in 28 days, position 20 | /ai-implementation for the national term; each city page owns "AI consultant [city]" only | Keep city titles city-first ("Sydney AI consultant and automation agency"). /ai-implementation H1 and title already say "AI consultant"; add it to the home page's intro paragraph as a link to /ai-implementation with that anchor |
| AI automation agency (480/mo) | / (title and H1), /ai-implementation-sydney ("automation agency"), /blog/how-to-choose-ai-automation-agency-australia | No GSC data yet beyond Perth variants | / (home) | The guide should link to / with the anchor "AI automation agency"; Sydney keeps "automation agency in Sydney" |
| ai automation / consulting / agency perth | /ai-implementation-perth only, plus /blog/ai-for-wa-small-businesses | All Perth queries map to the Perth page at positions 49 to 78 | /ai-implementation-perth | The WA guide (position 6 to 15 for its own terms) should link to the Perth page with "AI consultant in Perth" anchor text; it already links once |
| business process automation perth / australia | /solutions/business-process-automation (14 AU impr., 51.1), /ai-implementation-perth | 21 impressions for "business process automation perth" | /solutions/business-process-automation for the national term; add a Perth section with a link to the BPA page from the Perth page | Perth page: one paragraph plus link "business process automation in Perth" |
| Xero HubSpot integration | /blog/hubspot-xero-integration-guide, /integrations/xero (same FAQ question, a HubSpot to Xero section) | Guide has 84 AU impressions at about 23; /integrations/xero not indexed yet | Guide owns "xero hubspot integration"; /integrations/xero owns "xero automation", "servicem8 xero", "xero integrations" | Remove "Does HubSpot integrate with Xero?" from /integrations/xero's FAQ and replace the HubSpot section with a 2-line summary that links to the guide |
| AI receptionist / AI answering service | /solutions/ai-receptionist (title "AI receptionist Australia: AI answering service"), /blog/ai-receptionist-cost-australia, /blog/virtual-receptionist-vs-ai-receptionist-australia (description and H1 use "AI answering service"), /blog/missed-call-text-back-systems-home-services, /industries/* (4 share "Will customers know it's AI?") | AU singles: "ai receptionist cost" 23, "ai receptionist price" 24, "ai receptionist in australia" 65, "ai receptionist melbourne" 13 | Solution page: "AI receptionist Australia", "AI answering service". Cost guide: "AI receptionist cost/price". Comparison guide: "virtual receptionist", "phone answering service". Text-back post: "missed call text back" | Cost guide: add a link to /solutions/ai-receptionist near the top with anchor "AI receptionist". Comparison guide: drop "AI answering service" from the description, keep it in body linking to the solution. Remove the repeated FAQ from 3 of the 4 industry pages |
| AI automation cost / pricing | /blog/ai-implementation-cost-australia ("AI automation cost Australia: from A$3,500"), /pricing ("Pricing for AI and automation in Australia"), /blog/ai-receptionist-cost-australia, /how-it-works | Shared FAQ on /pricing and the guide; guide at position 74 for "ai consulting cost australia" | Guide owns "AI automation cost / AI implementation cost / AI consultant cost Australia". /pricing owns "bajwaa.dev pricing" and is the conversion page | Remove the 2 duplicated FAQs from /pricing. Add "AI consultant cost" wording to the guide (that is the query Google is already testing it for). Swap one of the two template post links from the guide to /pricing or a service page |
| AI audit / readiness | /ai-operations-audit, /blog/ai-operations-audit-checklist-australia, /blog/how-to-audit-your-workflow-for-ai-automation, /tools/readiness-quiz | "ai opportunity audit checklist" 4 impr. at 36.2 (checklist); "ai readiness audit australia" 1 at 25 | /ai-operations-audit for "AI audit", "AI readiness assessment"; checklist post for "AI audit checklist" | Put "AI readiness audit" in /ai-operations-audit's H1. Noindex or rewrite the 97-word quiz |
| n8n | /integrations/n8n, /blog/n8n-vs-make-vs-zapier-australia, /blog/ai-booking-workflow-n8n-twilio-google-calendar, /tools/workflow-finder ("n8n Workflow Idea Finder") | No impressions yet | /integrations/n8n for "n8n consultant/agency"; comparison post for "n8n vs make vs zapier" | Noindex the workflow finder |

---

## 8. Legacy and off-ICP pages: decisions

ICP test: would a 5 to 50 staff Australian trade, home services, clinic or professional services owner search for this, and could the page lead them to an enquiry?

| URL | What it is now | Data | Decision | Why |
| --- | --- | --- | --- | --- |
| /ai-implementation-os | US$200 (US$100 founding) 30-day course waitlist, links to os.bajwaa.dev | Indexed; 25 impr. (28d), position 6.9, almost all non-AU | **Noindex, follow** now; 308 to /how-it-works when the course is retired. Also remove the /product redirect chain into it | Off-offer, USD pricing, confuses what the agency sells for AI engines and Google |
| /services/websites | Archive of 7 fictional website concepts, 129 words | Indexed; 24 impr., 1 click (the only click on the site), position 8.3 | **Noindex, follow** | Sells a service the agency no longer offers; fictional businesses are a trust risk if quoted by AI |
| /workflows | "Systems I Build", first-person, lead research and routing workflows, 143 words, orphan | Discovered, not indexed | **308 to /work** (which already has an "example workflows" section) and remove from sitemap | Thin, off-voice, duplicate of /work |
| /tools | Hub for 10 tools, 179 words, orphan | Indexed; 11 impr., 3.8 | **Rewrite** as a 3-tool hub (missed-call calculator, ROI calculator, readiness quiz) for trades; link from footer and the cost guide | Calculators are useful lead magnets for the ICP |
| /tools/email-openers, /tools/discovery-question-bank, /tools/lead-enrichment-script, /tools/prompt-library, /tools/routing-logic-builder, /tools/stack-builder, /tools/workflow-finder | Sales-development and developer tools from the US era | 4 indexed with 0 to 1 impressions; 3 "not indexed" | **Noindex, follow and drop from the sitemap** (keep live for anyone who bookmarked them) | Off-ICP, thin, compete for crawl with round 2 pages |
| /tools/readiness-quiz | 97-word quiz shell | Crawled, not indexed | **Rewrite** around "AI readiness check for trades" with visible results text, or noindex until then | Close to the audit offer, but thin |
| /tools/roi-calculator, /tools/missed-call-calculator | Calculators in AUD | Both indexed; missed-call calc linked 13 times | **Keep** | On-ICP |
| /work/ai-lead-research-pipeline, /work/outbound-automation-crm-sync, /work/salesforce-crm-hygiene-agent | Real client work for B2B SaaS sales teams | Indexed; 5 + 5 + 1 impr. | **Keep**, list them after the trade, HVAC and clinic studies on /work, and give them datePublished in schema | Real proof of delivery; just not the lead story |
| /work/small-business-sales-os | US$59 Notion CRM template on Gumroad | Indexed; 7 impr. | **Keep**, state the currency ("US$59") and link to /solutions/crm-automation | Harmless product page; currency should be explicit on an AU site |
| /blog/clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach | Sales-tool comparison, retitled "for Australian B2B teams" | Indexed; 111 impr. at 6.6, mostly US and India | **Keep, no further investment**. Make it the home for the B2B outreach topic (see next row) | The site's highest-ranking page; off-ICP traffic does no harm, and removing it gains nothing |
| /blog/automate-sales-outreach-ai-playbook, /blog/ai-lead-research-system-make-openai | Outbound and lead research for B2B teams | Discovered / crawled, not indexed | **Merge into the Clay vs Apollo post and 308** | Google has already declined both; three outreach posts split one off-ICP topic |
| /blog/ai-automation-for-sales-professionals-a-practical-guide | "AI automation for small Australian sales teams" | Discovered, not indexed; 1 inlink | **Rewrite for the ICP** as "quote follow-up automation for trades", reusing its quote follow-up section, with a new slug and a 308 | Quote follow-up is a core trades pain point; "sales professionals" is not the buyer |
| /blog/how-to-use-gpt4o-in-make-com-guide | Make + OpenAI how-to | Indexed; 63 impr. at 19.0, non-AU | **Keep**; add a link to /integrations/n8n and /solutions/business-process-automation | Earns impressions; developer-leaning but harmless |
| /blog/prompt-engineering-vs-ai-systems-operators, /blog/what-is-agentic-ai-operators-explained, /blog/building-internal-ai-tools, /blog/designing-ai-workflows-that-actually-ship, /blog/manual-tasks-to-autonomous-systems, /blog/ai-productivity-systems-for-small-teams, /blog/ai-workflows-replace-hiring-roles | Already rewritten for Australian small businesses (titles and H1s now ICP); slugs still carry "operators" wording | Mostly discovered or crawled, not indexed; 1 to 3 inlinks each | **Keep**; link each from one relevant service or industry page. Do not change slugs again (they have just been retitled) | Content is now on-ICP; the problem is discovery and links, not topic |
| /blog/ai-call-recording-laws-australia, /blog/privacy-act-automated-decisions-small-business | Legal guides, noindex by decision on 30 Nov | Linked from 10 and 9 pages | **Keep noindex** unless a lawyer reviews them. Note: AI visibility prompt 6 asks exactly the call-recording question, so a reviewed, indexable version would be a citation asset | Risk decision for the owner |
| /work-with-me, /services/system-care, /blog/*-2025 merged posts | 308 redirects | Still in Google's index as of 27 Nov | **No action**; Google will drop them | Redirects are correct |

---

## 9. Conversion path

- **/contact** renders a booking form that posts to `/api/leads` (method POST). Required: time zone, name, email, company, region, team size, problem, consent; plus 1 to 3 time windows from a 15-checkbox grid (Mon to Fri by morning, midday, afternoon). Optional: website, systems (8 checkboxes), frequency (3 radios), software. A hidden `fax` field acts as a honeypot. The page also offers email (shahzo@bajwaa.dev) and promises a reply within one business day.
- **Call-back form** on 54 pages (city, industry, integration, /pricing, /solutions/ai-receptionist and every post) posts to `/api/leads?kind=callback`. Required: name, phone, problem, consent; email is optional. It is short, which is good, but it sits at the end of the page.
- **Header CTA** "Book" links to `/contact#book` on every page; home has 8 such links in content, city pages 4.
- Endpoint check without submitting: `GET /api/leads` returns 405, `OPTIONS` returns 204.

**Friction, most important first**
1. No phone number. Trades owners often prefer to call or text. Even a mobile number with "texts welcome" would help, and it gives ProfessionalService schema a `telephone`.
2. The call-back form is the lowest-friction path, but it sits under 1,800 to 2,500 words. Add a compact version (or a jump link to it) after the first section of each city, industry and solution page.
3. /contact asks 8 required questions before a free 20-minute call. Make company, region and team size optional, or move them to the confirmation email.
4. The time-window grid asks for calendar work up front. Offer "any time this week" as a one-click option.
5. Not checked (needs GA4 or the leads store): whether either form has produced a submission since 1 Dec, and whether spam is reaching it.

---

## 10. Prioritised fix list

Effort: S = under 1 hour, M = half a day, L = 1 day or more. Nothing here has been changed.

| # | URL | Change | Why | Effort |
| --- | --- | --- | --- | --- |
| 1 | /solutions/ai-receptionist, /industries, /, city pages, /ai-implementation | Add in-content links to the not-yet-indexed round 2 pages: /industries/plumbing and /industries/electricians from /solutions/ai-receptionist and from every city page ("AI for plumbers", "AI for electricians"); /integrations/xero and /integrations/n8n from / and /ai-implementation; /blog/how-to-choose-ai-automation-agency-australia from / and /ai-implementation | 9 round 2 URLs are unknown to Google or discovered but not crawled; they have 2 to 4 inlinks each | M |
| 2 | Search Console (owner action, after fix 1 deploys) | Request indexing, in this order: /industries/plumbing, /industries/electricians, /integrations/xero, /ai-implementation-brisbane, /ai-implementation-adelaide, /blog/virtual-receptionist-vs-ai-receptionist-australia, /blog/how-to-choose-ai-automation-agency-australia, /integrations/n8n, /blog/servicem8-vs-tradify-vs-simpro-vs-aroflo | Quota is about 11 a day; these are the commercial pages still outside the index | S |
| 3 | City, industry, integration and solution pages; all posts | Put a compact call-back form, or a "Request a call back" jump link, after the first section; keep the full form at the end | The short form is the easiest path and currently sits at about 95% of page depth | M |
| 4 | Site-wide (footer and contact) and ProfessionalService schema | Publish a contact phone number (mobile is fine) with a `tel:` link and add `telephone` to the schema | No phone anywhere; trades buyers call | S |
| 5 | /ai-implementation-perth | Add a "Business process automation in Perth" section linking to /solutions/business-process-automation; one Perth worked example per industry, each linking to /industries/*; tidy the title to the city-first pattern ("Perth AI consultant and automation agency"); add links to Perth from /work, /about and /solutions/business-process-automation | Takes 48% of AU impressions at about position 62; only 7 inlinks | M |
| 6 | /blog/hubspot-xero-integration-guide and /integrations/xero | Make the guide the single owner of "xero hubspot integration": remove the duplicate FAQ and HubSpot section from /integrations/xero (link to the guide instead); link to the guide from / and /solutions/crm-automation's first section; open the guide with a 2-sentence answer plus the price | Closest page to page 1 in AU (about 23); the integration page competes with it | S |
| 7 | /pricing and /blog/ai-implementation-cost-australia | Remove the two FAQ questions shared with the guide from /pricing; add "AI consultant cost" wording to the guide; change one of the two template links on every post from the guide to /pricing | Two pages answer the same question; the guide is already being tested for "ai consulting cost australia" | S |
| 8 | Post template (all 39 posts) | Replace the fixed "reduce manual CRM updates" related link with a topic-matched commercial link (receptionist posts to /solutions/ai-receptionist, trade posts to the matching /industries page, integration posts to /integrations/*) | The two template slots carry the most internal link weight on the site and point at two posts | M |
| 9 | /blog/ai-receptionist-cost-australia | Add a link to /solutions/ai-receptionist near the top, anchor "AI receptionist" | The money keyword's guide does not link to its service page | S |
| 10 | www.bajwaa.dev (Vercel domain settings) | Make www a 308 redirect to the apex instead of serving pages | Duplicate host; Google lists www as an alternate | S |
| 11 | /ai-implementation-os, /services/websites | Add `noindex, follow`; remove from any internal link; remove /product's redirect into the OS page later | Off-offer pages indexed and attracting non-AU impressions | S |
| 12 | 7 sales-era /tools pages, /workflows | Noindex and drop the 7 tools from the sitemap; 308 /workflows to /work | Thin, off-ICP, orphaned; they take crawl from round 2 pages | S |
| 13 | /blog/automate-sales-outreach-ai-playbook, /blog/ai-lead-research-system-make-openai | Merge into /blog/clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach, 308 both | One off-ICP topic in three posts; Google has declined two of them | M |
| 14 | /blog/ai-automation-for-sales-professionals-a-practical-guide | Rewrite as "quote follow-up automation for trades" under a new slug with a 308 | Moves a not-indexed post onto a core ICP problem | M |
| 15 | /industries/plumbing vs /industries/electricians | Add trade-specific sections (licensing and compliance, certificates of compliance, emergency call rules) to lower the 24% shared text | Highest text overlap between two pages on the site | M |
| 16 | City pages | Each city page: add links to the 2 most relevant industry pages (plumbing, electricians or air conditioning) and /integrations/xero; keep city-first titles | City pages link to at most one industry page and never to plumbing, electricians, air conditioning or /integrations/xero | S |
| 17 | All blog posts | Add BreadcrumbList (Home > Insights > post) | Missing on all 39 posts; other page types have it and validate | S |
| 18 | /work/* case studies | Add datePublished, dateModified and image to the Article schema; replace the generic `Thing` entries with SoftwareApplication or drop them | Incomplete Article markup | S |
| 19 | /ai-operations-audit | Put "AI readiness audit" or "AI audit" in the H1 | H1 has no target term; "ai readiness audit australia" already shows up | S |
| 20 | /industries, /integrations | Add a 150 to 250 word intro and a "which page fits you" table; link from / | Hubs are 240 to 280 words and linked only from their children | S |
| 21 | /tools, /tools/readiness-quiz | Rebuild /tools as a 3-calculator hub for trades and link it from the footer; give the quiz visible result text | Orphaned hub; quiz is "Crawled, not indexed" at 97 words | M |
| 22 | Organization and Person schema | Add ServiceM8, simPRO, Cliniko, AroFlo and Tradify to `knowsAbout`; confirm the LinkedIn `sameAs` handle and make the profile show "Shahzaib" | Matches the target industries; helps AI engines join the name variants | S |
| 23 | Bing Webmaster Tools (owner action) | Resubmit the sitemap (Bing last read 30 Nov, 74 URLs); confirm the IndexNow key file is reachable and that submissions show in the IndexNow report | Bing has not seen round 2; Copilot citations are 0 | S |
| 24 | /work/hvac-enquiry-response-system, /ai-operations-audit, /blog/what-is-agentic-ai-operators-explained | Trim meta descriptions to 155 characters or fewer | 171, 157 and 157 characters | S |
| 25 | Home page | Find what holds the hero (LCP is the header button at 2.5 s and TBT is 300 ms on mobile) and render the H1 without waiting for the animation | Only page under 100 in Lighthouse; low priority | M |
| 26 | Response headers (next.config) | Add `x-content-type-options: nosniff`, `referrer-policy: strict-origin-when-cross-origin` | Hygiene, no ranking effect | S |

**Re-check dates:** the Pages report (it should refresh after 27 Nov) and AU performance on about 10 December, when round 2 data reaches Search Console; then the planned 20 December check against this file.

---

## Appendix A: per-URL crawl table (3 Dec 2026)

87 URLs: the 85 in the sitemap plus 2 noindexed legal guides found through links. "Links in" counts distinct linking pages (content only / including header, nav and footer). "Links out" counts distinct internal targets. Every page has the header "Book" CTA to /contact#book; the last column shows forms in addition to that. JSON-LD: Org+PS is the site-wide Organization, ProfessionalService, Person and WebSite graph.

| URL | In sitemap | Status | Title (chars) | Desc chars | H1 | Canonical | Robots | Words (main) | JSON-LD | Links in (content / all) | Links out (content / all) | Form / CTA |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| / | yes | 200 | AI automation agency for Australian SMEs (53) | 152 | AI automation agency for Australian businesses : Your business, wit... | self | index | 1194 | Org+PS | 0 / 86 | 19 / 27 | header CTA only |
| /about | yes | 200 | About Shahzaib Bajwa and bajwaa.dev (48) | 147 | Built by someone who has carried the pipeline. | self | index | 576 | Org+PS Breadcrumb | 39 / 86 | 5 / 21 | header CTA only |
| /ai-implementation | yes | 200 | AI consultant and implementation services (54) | 150 | AI consultant and implementation services for Australian businesses. | self | index | 830 | Org+PS Service Breadcrumb Offer | 35 / 86 | 11 / 21 | header CTA only |
| /ai-implementation-adelaide | yes | 200 | AI consultant and AI agency for Adelaide (53) | 148 | AI consultant and AI agency for Adelaide businesses, working remote... | self | index | 1991 | Org+PS Service FAQ Breadcrumb | 7 / 86 | 15 / 25 | callback form |
| /ai-implementation-brisbane | yes | 200 | AI agency and AI automation for Brisbane (53) | 155 | An AI agency for Brisbane businesses: AI automation set up remotely... | self | index | 2009 | Org+PS Service FAQ Breadcrumb | 7 / 86 | 15 / 25 | callback form |
| /ai-implementation-melbourne | yes | 200 | AI agency and AI consultant for Melbourne (54) | 146 | An AI agency and AI consultant for Melbourne businesses, delivered ... | self | index | 1801 | Org+PS Service FAQ Breadcrumb | 7 / 86 | 15 / 25 | callback form |
| /ai-implementation-perth | yes | 200 | AI Automation & Consulting: Perth AI Consultant (60) | 149 | AI automation and consulting for Perth businesses, delivered remotely. | self | index | 2157 | Org+PS Service FAQ Breadcrumb | 7 / 86 | 18 / 28 | callback form |
| /ai-implementation-sydney | yes | 200 | AI consultant and automation agency in Sydney (58) | 147 | AI consultant and automation agency for Sydney businesses, working ... | self | index | 2001 | Org+PS Service FAQ Breadcrumb | 7 / 86 | 14 / 24 | callback form |
| /ai-operations-audit | yes | 200 | AI Readiness & Operations Audit, A$1,000 (53) | 157 | Know where AI will help before you pay for a build. | self | index | 1078 | Org+PS Service Breadcrumb Offer | 71 / 86 | 7 / 24 | header CTA only |
| /blog | yes | 200 | Insights on AI Implementation and Automation (57) | 131 | AI implementation guides. | self | index | 1970 | Org+PS | 40 / 86 | 40 / 60 | header CTA only |
| /blog/ai-automation-for-sales-professionals-a-practical-guide | yes | 200 | AI automation for small sales teams (48) | 150 | AI automation for small Australian sales teams: practical uses | self | index | 1417 | Org+PS FAQ Article | 1 / 1 | 13 / 30 | callback form |
| /blog/ai-automation-stack-local-service-businesses-2026 | yes | 200 | Automation stack for service businesses (52) | 155 | The automation stack for an Australian service business in 2026 | self | index | 1724 | Org+PS FAQ Article | 2 / 2 | 11 / 27 | callback form |
| /blog/ai-booking-workflow-n8n-twilio-google-calendar | yes | 200 | SMS booking with n8n, Twilio and Calendar (54) | 148 | Booking jobs by SMS with n8n, Twilio and Google Calendar in Australia | self | index | 1683 | Org+PS FAQ Article | 2 / 2 | 11 / 28 | callback form |
| /blog/ai-call-recording-laws-australia | no | 200 | AI call recording laws in WA and Australia (55) | 150 | Is it legal to record calls with an AI receptionist in Australia? | self | noindex, follow | 2159 | Org+PS FAQ Article | 10 / 10 | 9 / 25 | callback form |
| /blog/ai-for-wa-small-businesses | yes | 200 | AI help and grants for WA small businesses (55) | 150 | AI help for Perth and WA small businesses: late 2026 update | self | index | 1824 | Org+PS FAQ Article | 2 / 2 | 9 / 24 | callback form |
| /blog/ai-implementation-cost-australia | yes | 200 | AI automation cost Australia: from A$3,500 (55) | 155 | How much does AI automation cost in Australia? | self | index | 2024 | Org+PS FAQ Article | 43 / 43 | 11 / 26 | callback form |
| /blog/ai-lead-research-system-make-openai | yes | 200 | AI lead research with Make and OpenAI (50) | 144 | AI lead research with Make and OpenAI for Australian B2B teams | self | index | 1829 | Org+PS FAQ Article | 4 / 4 | 10 / 26 | callback form |
| /blog/ai-lead-response-service-businesses-10-day-build | yes | 200 | Lead response build: 10 working days (49) | 153 | A lead response system in 10 working days: what the build looks like | self | index | 1500 | Org+PS FAQ Article | 1 / 1 | 11 / 28 | callback form |
| /blog/ai-operations-audit-checklist-australia | yes | 200 | AI audit checklist for Australian businesses (57) | 142 | AI operations audit checklist for Australian small businesses | self | index | 1501 | Org+PS FAQ Article | 4 / 4 | 9 / 26 | callback form |
| /blog/ai-productivity-systems-for-small-teams | yes | 200 | AI productivity for a team of 5 to 20 (50) | 152 | AI for a team of 5 to 20: reports, handovers and internal answers | self | index | 1599 | Org+PS FAQ Article | 1 / 1 | 10 / 27 | callback form |
| /blog/ai-receptionist-cost-australia | yes | 200 | AI receptionist cost Australia: 2026 prices (56) | 144 | How much does an AI receptionist cost in Australia? | self | index | 2011 | Org+PS FAQ Article | 4 / 4 | 12 / 28 | callback form |
| /blog/ai-stack-selection-guide | yes | 200 | Choosing AI tools that fit Xero, MYOB and more (59) | 152 | Choosing AI tools when you already run Xero, MYOB or job software | self | index | 1829 | Org+PS FAQ Article | 1 / 1 | 12 / 28 | callback form |
| /blog/ai-use-cases-small-business-australia | yes | 200 | 10 AI use cases for Australian small business (58) | 155 | 10 AI use cases for Australian small business | self | index | 1788 | Org+PS FAQ Article | 2 / 2 | 9 / 26 | callback form |
| /blog/ai-workflow-roi-calculator-how-to-measure-automation | yes | 200 | How to calculate automation ROI in AUD (51) | 151 | How to measure the return on an automation in AUD | self | index | 1443 | Org+PS FAQ Article | 3 / 3 | 9 / 26 | callback form |
| /blog/ai-workflows-replace-hiring-roles | yes | 200 | Five admin jobs AI can take off your team (54) | 155 | Five admin jobs AI can take off your team | self | index | 1473 | Org+PS FAQ Article | 2 / 2 | 10 / 27 | callback form |
| /blog/automate-sales-outreach-ai-playbook | yes | 200 | Automate sales outreach with AI, legally (53) | 150 | How to automate sales outreach with AI and stay inside the Spam Act | self | index | 1644 | Org+PS FAQ Article | 3 / 3 | 11 / 27 | callback form |
| /blog/automated-weekly-report-system-make-notion | yes | 200 | Weekly report from Xero and job software (53) | 149 | A weekly report from Xero and your job software, built once | self | index | 1441 | Org+PS FAQ Article | 3 / 3 | 10 / 26 | callback form |
| /blog/best-no-code-ai-tools-for-operators-2026 | yes | 200 | No-code AI tools worth paying for in 2026 (54) | 147 | No-code AI tools worth paying for in an Australian small business | self | index | 1733 | Org+PS FAQ Article | 1 / 1 | 10 / 27 | callback form |
| /blog/building-internal-ai-tools | yes | 200 | Build or buy an internal AI tool (45) | 153 | Build or buy: when a small team should make its own AI tool | self | index | 1609 | Org+PS FAQ Article | 1 / 1 | 10 / 26 | callback form |
| /blog/business-process-automation-vs-ai-agents | yes | 200 | Business process automation vs AI agents (53) | 150 | Rules, AI or agents: choosing automation for a small business | self | index | 1572 | Org+PS FAQ Article | 8 / 8 | 10 / 26 | callback form |
| /blog/clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach | yes | 200 | Clay vs Apollo vs Sales Navigator (46) | 145 | Clay vs Apollo vs LinkedIn Sales Navigator for Australian B2B teams | self | index | 1779 | Org+PS FAQ Article | 2 / 2 | 9 / 26 | callback form |
| /blog/designing-ai-workflows-that-actually-ship | yes | 200 | Designing AI workflows that survive real use (57) | 152 | Designing an AI workflow that survives real use | self | index | 1490 | Org+PS FAQ Article | 2 / 2 | 10 / 26 | callback form |
| /blog/how-to-audit-your-workflow-for-ai-automation | yes | 200 | How to audit a workflow for automation (51) | 150 | How to audit one workflow before you pay anyone to automate it | self | index | 1473 | Org+PS FAQ Article | 8 / 8 | 10 / 27 | callback form |
| /blog/how-to-build-an-ai-workflow-without-coding | yes | 200 | How to build an AI workflow without coding (55) | 144 | How to build an AI workflow without coding: a first office build | self | index | 1831 | Org+PS FAQ Article | 3 / 3 | 12 / 27 | callback form |
| /blog/how-to-choose-ai-automation-agency-australia | yes | 200 | How to choose an AI automation agency (AU) (55) | 144 | How to choose an AI automation agency in Australia: a checklist | self | index | 1987 | Org+PS FAQ Article | 2 / 2 | 13 / 25 | callback form |
| /blog/how-to-use-gpt4o-in-make-com-guide | yes | 200 | How to use GPT-4o and OpenAI models in Make (56) | 145 | How to use GPT-4o and newer OpenAI models in Make.com | self | index | 2100 | Org+PS FAQ Article | 4 / 4 | 11 / 27 | callback form |
| /blog/hubspot-xero-integration-guide | yes | 200 | Xero HubSpot integration guide (Australia) (55) | 152 | Xero HubSpot integration: a practical Australian guide | self | index | 2561 | Org+PS FAQ Article | 5 / 5 | 10 / 26 | callback form |
| /blog/manual-tasks-to-autonomous-systems | yes | 200 | Moving a manual task to automation (47) | 152 | How to move one task from manual to automated, step by step | self | index | 1460 | Org+PS FAQ Article | 2 / 2 | 12 / 28 | callback form |
| /blog/missed-call-text-back-systems-home-services | yes | 200 | Missed-call text-back for Australian trades (56) | 154 | Missed-call text-back for Australian trades: how it works | self | index | 1723 | Org+PS FAQ Article | 11 / 11 | 12 / 28 | callback form |
| /blog/n8n-vs-make-vs-zapier-australia | yes | 200 | n8n vs Make vs Zapier in Australia (47) | 151 | n8n vs Make vs Zapier for Australian small businesses | self | index | 2218 | Org+PS FAQ Article | 16 / 16 | 11 / 28 | callback form |
| /blog/privacy-act-automated-decisions-small-business | no | 200 | Privacy Act automated decisions checklist (54) | 155 | Automated decisions and the Privacy Act: a small business checklist | self | noindex, follow | 1972 | Org+PS FAQ Article | 9 / 9 | 8 / 25 | callback form |
| /blog/prompt-engineering-vs-ai-systems-operators | yes | 200 | Why ChatGPT alone will not fix your admin (54) | 152 | Why ChatGPT alone will not fix your admin: prompts vs systems | self | index | 1382 | Org+PS FAQ Article | 1 / 1 | 12 / 29 | callback form |
| /blog/reduce-manual-crm-updates | yes | 200 | How to reduce manual CRM updates (45) | 153 | How to cut manual CRM updates in HubSpot, Pipedrive or Salesforce | self | index | 1490 | Org+PS FAQ Article | 42 / 42 | 11 / 27 | callback form |
| /blog/servicem8-vs-tradify-vs-simpro-vs-aroflo | yes | 200 | ServiceM8 vs Tradify vs simPRO vs AroFlo (AU) (58) | 154 | ServiceM8 vs Tradify vs simPRO vs AroFlo: prices and fit in 2026 | self | index | 2185 | Org+PS FAQ Article | 3 / 3 | 9 / 26 | callback form |
| /blog/speed-to-lead-2026-service-businesses | yes | 200 | Speed to lead for service businesses (49) | 154 | Speed to lead: why slow replies lose Australian service jobs | self | index | 1356 | Org+PS FAQ Article | 5 / 5 | 12 / 28 | callback form |
| /blog/train-your-team-to-use-ai | yes | 200 | AI training for small business staff (49) | 144 | AI training for small business staff: a guide | self | index | 2021 | Org+PS FAQ Article | 6 / 6 | 10 / 26 | callback form |
| /blog/virtual-receptionist-vs-ai-receptionist-australia | yes | 200 | Virtual receptionist vs AI receptionist (AU) (57) | 149 | Virtual receptionist vs AI receptionist vs text-back in Australia | self | index | 1995 | Org+PS FAQ Article | 4 / 4 | 14 / 30 | callback form |
| /blog/what-is-agentic-ai-operators-explained | yes | 200 | What is agentic AI? A plain-English guide (54) | 157 | What is agentic AI, and is it safe for a small business? | self | index | 1710 | Org+PS FAQ Article | 2 / 2 | 10 / 26 | callback form |
| /blog/why-ai-automations-fail | yes | 200 | Why AI automations fail in small businesses (56) | 148 | Why AI automations fail in small businesses, and how to fix them | self | index | 1786 | Org+PS FAQ Article | 3 / 3 | 12 / 29 | callback form |
| /contact | yes | 200 | Book a Free 20-Minute AI Discovery Call (52) | 151 | Bring us one task that eats your week. | self | index | 440 | Org+PS | 77 / 86 | 4 / 21 | booking form |
| /how-it-works | yes | 200 | How AI Implementation Works, Step by Step (54) | 150 | How our AI implementation process works. | self | index | 934 | Org+PS | 36 / 86 | 3 / 21 | header CTA only |
| /industries | yes | 200 | AI for Australian Industries (41) | 151 | Industries we work with | self | index | 280 | Org+PS Breadcrumb | 5 / 86 | 9 / 26 | header CTA only |
| /industries/air-conditioning | yes | 200 | AI for air conditioning and HVAC businesses (56) | 149 | AI for air conditioning and HVAC businesses | self | index | 1650 | Org+PS Service FAQ Breadcrumb | 3 / 3 | 11 / 25 | callback form |
| /industries/builders | yes | 200 | AI for builders and renovators (43) | 151 | AI and automation for builders and renovators | self | index | 1248 | Org+PS Service FAQ Breadcrumb | 4 / 4 | 10 / 24 | callback form |
| /industries/clinics | yes | 200 | AI for clinics and allied health (45) | 142 | AI and automation for clinics and allied health | self | index | 1381 | Org+PS Service FAQ Breadcrumb | 2 / 2 | 10 / 24 | callback form |
| /industries/electricians | yes | 200 | AI for electricians: calls, quotes and invoices (60) | 150 | AI for electricians: calls, quotes and paperwork | self | index | 2009 | Org+PS Service FAQ Breadcrumb | 2 / 2 | 11 / 26 | callback form |
| /industries/plumbing | yes | 200 | AI for plumbers: calls, bookings and invoices (58) | 153 | AI for plumbing businesses: calls, bookings and invoices | self | index | 2089 | Org+PS Service FAQ Breadcrumb | 3 / 3 | 11 / 26 | callback form |
| /integrations | yes | 200 | Software We Connect and Automate (45) | 154 | Software we connect | self | index | 240 | Org+PS Breadcrumb | 3 / 86 | 7 / 24 | header CTA only |
| /integrations/n8n | yes | 200 | n8n consultant for Australian businesses (53) | 151 | n8n consultant for Australian small businesses | self | index | 1690 | Org+PS Service FAQ Breadcrumb | 4 / 4 | 11 / 26 | callback form |
| /integrations/servicem8 | yes | 200 | ServiceM8 AI: what is built in and what to add (59) | 151 | ServiceM8 AI: what is built in and what to add | self | index | 1901 | Org+PS Service FAQ Breadcrumb | 11 / 11 | 13 / 27 | callback form |
| /integrations/xero | yes | 200 | Xero automation and integrations in Australia (58) | 144 | Xero automation for Australian small businesses | self | index | 2361 | Org+PS Service FAQ Breadcrumb | 8 / 8 | 10 / 25 | callback form |
| /pricing | yes | 200 | Pricing for AI and automation in Australia (55) | 154 | Pricing | self | index | 1592 | Org+PS FAQ Breadcrumb | 17 / 86 | 8 / 23 | callback form |
| /privacy | yes | 200 | Privacy Notice (27) | 103 | Privacy notice | self | index | 262 | Org+PS | 56 / 86 | 1 / 21 | header CTA only |
| /solutions/ai-receptionist | yes | 200 | AI receptionist Australia: AI answering service (60) | 153 | AI receptionist for Australian businesses, set up for the tools you... | self | index | 1878 | Org+PS Service FAQ Breadcrumb | 14 / 86 | 11 / 26 | callback form |
| /solutions/business-process-automation | yes | 200 | Business process automation in Australia (53) | 154 | Business process automation that takes recurring work out of copy-a... | self | index | 811 | Org+PS Service Breadcrumb | 8 / 86 | 8 / 23 | header CTA only |
| /solutions/crm-automation | yes | 200 | CRM Automation for HubSpot & Small Teams (53) | 154 | CRM automation that gives every enquiry an owner and a next step. | self | index | 945 | Org+PS Service Breadcrumb | 9 / 86 | 11 / 27 | header CTA only |
| /terms | yes | 200 | Website and Discovery Call Terms (45) | 94 | Terms of use | self | index | 139 | Org+PS | 0 / 86 | 2 / 21 | header CTA only |
| /tools | yes | 200 | Free AI and Workflow Automation Tools (50) | 106 | Free Tools | self | index | 179 | Org+PS | 0 / 0 | 10 / 31 | header CTA only |
| /tools/discovery-question-bank | yes | 200 | Sales Discovery Question Bank (42) | 126 | Sales Discovery Question Bank | self | index | 545 | Org+PS | 1 / 1 | 0 / 22 | tool UI (no lead form) |
| /tools/email-openers | yes | 200 | Outbound Email Opener Templates (44) | 121 | Outbound Email Opener Templates | self | index | 936 | Org+PS | 1 / 1 | 0 / 22 | tool UI (no lead form) |
| /tools/lead-enrichment-script | yes | 200 | Lead Enrichment Script Generator (45) | 111 | Lead Enrichment Script Generator | self | index | 151 | Org+PS | 1 / 1 | 0 / 22 | tool UI (no lead form) |
| /tools/missed-call-calculator | yes | 200 | Missed-Call Cost Calculator for Trades (51) | 148 | Missed-call cost calculator for trades | self | index | 826 | Org+PS Breadcrumb | 13 / 13 | 6 / 23 | header CTA only |
| /tools/prompt-library | yes | 200 | AI System Prompt Library: Free Tool (48) | 101 | AI System Prompt Library | self | index | 226 | Org+PS | 1 / 1 | 0 / 22 | tool UI (no lead form) |
| /tools/readiness-quiz | yes | 200 | Workflow Automation Readiness Quiz: Free Tool (58) | 116 | Automation Readiness Quiz | self | index | 97 | Org+PS | 3 / 3 | 0 / 22 | tool UI (no lead form) |
| /tools/roi-calculator | yes | 200 | AI Automation ROI Calculator: Free Tool (52) | 122 | AI Automation ROI Calculator | self | index | 301 | Org+PS | 8 / 8 | 2 / 24 | tool UI (no lead form) |
| /tools/routing-logic-builder | yes | 200 | Inbound Routing Logic Builder (42) | 93 | Inbound Routing Logic Builder | self | index | 206 | Org+PS | 1 / 1 | 0 / 22 | tool UI (no lead form) |
| /tools/stack-builder | yes | 200 | Automation Stack Recommender: Free Tool (52) | 93 | Automation Stack Recommender | self | index | 143 | Org+PS | 1 / 1 | 0 / 22 | tool UI (no lead form) |
| /tools/workflow-finder | yes | 200 | n8n Workflow Idea Finder: Free Tool (48) | 105 | n8n Workflow Idea Finder | self | index | 128 | Org+PS | 1 / 1 | 0 / 22 | tool UI (no lead form) |
| /work | yes | 200 | AI Implementation Case Studies & Examples (54) | 154 | AI automation case studies and examples. | self | index | 844 | Org+PS | 14 / 86 | 11 / 28 | header CTA only |
| /work/ai-lead-research-pipeline | yes | 200 | Case Study: AI lead research pipeline (50) | 143 | AI lead research pipeline for a B2B SaaS sales team | self | index | 529 | Org+PS Breadcrumb Article | 4 / 4 | 6 / 23 | header CTA only |
| /work/clinic-call-tracking-crm | yes | 200 | Case Study: Clinic call-tracking CRM (49) | 144 | A custom CRM for a clinic to track calls and follow-ups | self | index | 589 | Org+PS Breadcrumb Article | 7 / 7 | 6 / 23 | header CTA only |
| /work/construction-crm | yes | 200 | Case Study: Construction CRM to job handover (57) | 151 | A custom CRM for a construction business, from enquiry to handover | self | index | 643 | Org+PS Breadcrumb Article | 8 / 8 | 6 / 23 | header CTA only |
| /work/hvac-enquiry-response-system | yes | 200 | Case Study: Air conditioning enquiry response (58) | 171 | An AI enquiry system for an air conditioning owner who could not an... | self | index | 1068 | Org+PS Breadcrumb Article | 12 / 12 | 7 / 24 | header CTA only |
| /work/outbound-automation-crm-sync | yes | 200 | Case Study: Outbound engine with CRM sync (54) | 151 | Outbound automation and CRM sync for a three-person sales team | self | index | 508 | Org+PS Breadcrumb Article | 5 / 5 | 6 / 23 | header CTA only |
| /work/salesforce-crm-hygiene-agent | yes | 200 | Case Study: Salesforce CRM hygiene assistant (57) | 147 | AI-assisted Salesforce hygiene for a 15-rep B2B sales team | self | index | 531 | Org+PS Breadcrumb Article | 3 / 3 | 6 / 23 | header CTA only |
| /work/small-business-sales-os | yes | 200 | Small Business Sales OS: $59 Notion CRM template (61) | 153 | Small Business Sales OS | self | index | 590 | Org+PS | 1 / 1 | 2 / 22 | header CTA only |
| /workflows | yes | 200 | Business Workflow Examples (39) | 125 | AI Workflows That Ship | self | index | 143 | Org+PS | 0 / 0 | 2 / 22 | header CTA only |
