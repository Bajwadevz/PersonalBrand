# SEO and AI search best practice for bajwaa.dev (as of 3 December 2026)

Round 3 research. This file builds on `2026-11-29-ai-search-offsite-sources.md` (crawler table, llms.txt verdict, off-site source list, measurement basics), `2026-12-competitor-analysis.md` (our own SERP runs, 1 December 2026) and `launch-plan.md`. It does not repeat what those settle. Where 2026 evidence changes an earlier conclusion, section 0 says so.

Source labels used throughout:
- **Primary**: Google, Microsoft/Bing, OpenAI, Anthropic, Perplexity, Cloudflare or a standards body describing its own product or policy.
- **Study**: independent or vendor research with a stated method and sample. Vendor studies are flagged "vendor" because the publisher sells a related tool.
- **Reporting**: trade press (Search Engine Land, Search Engine Journal, SE Roundtable) describing something it observed or was told.
- **Our data**: the team's own SERP runs or Search Console.

Nearly all AI citation research is correlational, US-heavy and vendor-run. Treat percentages as direction, not precision.

---

## Rules for bajwaa.dev (ranked by expected impact)

For a young (live in Australian positioning since 20 November 2026), low-authority, remote Australian service site.

1. **Do earn third-party mentions before building more pages.** Lists, directories, partner pages, podcasts, journalist quotes. For an established brand, 94% of new AI mentions came from third-party content (Ahrefs, Jul 2026). Section 4.
2. **Do treat ranking in Google and Bing as the AI strategy.** Pages at retrieval position 1 are cited about four times as often as position 10 (AirOps, Apr 2026), and Google's AI features retrieve with core ranking systems (Google). Section 3.
3. **Don't run city pages that differ only by city name.** Keep each of the five only if it carries substance the other four do not (state rules, local client work, local industry facts). Otherwise fold them into one remote "Australia-wide" page plus Perth. Never add suburb pages. Section 1.
4. **Don't create a Google Business Profile, virtual office or borrowed address.** Online-only businesses are ineligible (Google). Concede the map pack and compete in the organic results under it, where remote firms already rank. Section 2.
5. **Do say "remote" plainly on every city and service page.** Our SERP runs show firms based elsewhere ranking for Adelaide and Perth by explaining remote delivery. Section 2.
6. **Do put real AUD prices in cost guides, comparison pages and service pages, not only on /pricing.** AI Overviews quote small firms' prices (our data). Pricing pages themselves are rarely cited (vendor studies). Section 6.
7. **Do build honest "X vs Y" and cost pages for buyer-stage questions** (AI receptionist vs answering service, n8n vs Make, build vs buy). Comparison content is over-cited relative to its share of prompts (vendor studies). Section 6.
8. **Don't publish a list that ranks bajwaa.dev best.** Google's spam policies cover AI Overviews and AI Mode since 15 May 2026. Ahrefs found self-promotional citations temporary and often ignored. Section 1.
9. **Do write one page per question, answer in the first paragraph, and put the question's wording in a heading.** 44% of ChatGPT citations come from the first 30% of a page. Focused pages of 500 to 2,000 words beat long guides (vendor studies). Section 4.
10. **Do show first-hand evidence on every page:** real build details, screenshots, client-reported figures, named tools. Google's AI guide asks for "first-hand experience" and "non-commodity" content. Section 5.
11. **Do keep one real author identity:** an About page, Person and ProfilePage schema, and identical `sameAs` links. Google warned against fabricated authors on 1 October 2026. Section 5.
12. **Do refresh money pages every quarter with real changes,** and keep visible updated dates honest. Pages 30 to 89 days old are cited most; pages over two years old are cited least (AirOps). Section 6.
13. **Don't let two URLs chase one query.** City pages, /ai-implementation and blog posts each need a distinct intent, with internal links pointing at the one owner. Section 6.
14. **Do keep content and links in server-rendered HTML.** GPTBot, ClaudeBot and PerplexityBot do not run JavaScript (Vercel/MERJ). Navigation must use real `<a href>` links. Section 7.
15. **Do leave Search Console's "Search generative AI" control on include,** allow OAI-SearchBot, PerplexityBot and Claude-SearchBot, and check Vercel's firewall lets them through. Section 7.
16. **Do run Bing Webmaster Tools, IndexNow and an accurate `lastmod`.** They feed Copilot and Microsoft's grounding service (Web IQ), which ChatGPT also uses. Google does not use IndexNow. Section 7.
17. **Do spend social effort on LinkedIn and YouTube first and Reddit second.** ChatGPT's Reddit citations fell about 80% to 86% in August 2026. Reddit still matters for Google AI Overviews and Perplexity. Answer genuinely, never seed threads. Section 4.
18. **Do publish one original Australian data piece** (the missed-call survey). Statistics and quotable findings are what lists, journalists and AI answers reuse. Section 5.
19. **Do measure AI traffic with a custom channel, not GA4's default.** The default misses Perplexity, now omits Claude, and counts AI Overviews and AI Mode as organic. Section 8.
20. **Don't judge progress weekly.** Re-running the same prompt returns only 20% to 33% of the same businesses (BrightLocal). Expect months for Google page one. Review at days 30, 60 and 90. Section 8.

---

## 0. What changed since the 29 November report

| Earlier position | 2026 evidence now | Effect |
|---|---|---|
| "Google's May 2026 spam policy names biased best-of listicles." | The policy page itself says only that the spam policies "also apply to generative AI responses in Google Search" ([Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies), Primary, change dated 15 May 2026 per [SE Roundtable](https://www.seroundtable.com/google-spam-policies-apply-ai-responses-41331.html), Reporting). The "best-of listicle" wording comes from coverage and from Google's own AI answer quoted by [Search Engine Land](https://searchengineland.com/google-updates-search-spam-policies-to-clarify-it-applies-to-generative-ai-responses-477657) (Reporting). | Same conclusion (don't self-rank), weaker wording. Don't quote it as policy text. |
| ChatGPT search uses its own index, with some Bing. | Peec maps ChatGPT's own "Labrador" index plus at least eight providers, including Google scraping (via Bright Data and Oxylabs), Google Maps, Yelp, Tripadvisor and Microsoft's Web IQ ([Peec, Sep 2026](https://docs.peec.ai/research/chatgpt-search-result-providers), Study, vendor). | Google rankings feed ChatGPT too. A Bing-only strategy is not enough. |
| Reddit is a top cited domain in ChatGPT. | Reddit's share of ChatGPT Search citations fell from about 3.8% to 0.5% between 7 and 14 August 2026 (Promptwatch data via [Search Engine Land](https://www.searchengineland.com/reddit-chatgpt-search-citations-fall-report-485473), Reporting; [Axios, 20 Aug 2026](https://axios.com/2026/08/20/chatgpt-reddit-citations-geo-strategy), Reporting). Share moved to owned sites and review sites. | Reddit is lower priority for ChatGPT. Owned pages and review profiles matter more. |
| GA4's AI Assistant channel covers ChatGPT, Gemini and Claude. | By June 2026 the documented list was ChatGPT, Gemini, DeepSeek, Copilot and Grok. Claude was dropped; Perplexity was never on it ([SEJ, 15 Jul 2026](https://searchenginejournal.com/ga4s-ai-assistant-channel-undercounts-your-ai-traffic-how-to-build-one-that-doesnt/580133), Reporting). | Build a custom channel (section 8). |
| (New) | Search Console's "Search generative AI" control reached all sites by 31 August 2026. Excluding a site removes its links and content from AI Overviews and AI Mode; Google says it is not a ranking signal elsewhere ([Google help](https://support.google.com/webmasters/answer/16908024), Primary). | Confirm it is set to include. |
| (New) | The November 2026 core update started 10 November with a stated two-week rollout ([SE Roundtable](https://www.seroundtable.com/google-november-2026-core-update-42504.html), Reporting). I found no confirmed completion note. | The 20 November launch landed mid-update. Early ranking swings are noise. |
| Launch plan: "One Perth page, not one per capital." | The site now has five city pages. | Section 1 sets the test each page must pass. |

---

## 1. Google core updates and spam policies

### What happened in 2025 and 2026

| Claim | Source | Type |
|---|---|---|
| The helpful content system was folded into core ranking in March 2024; that update also created the scaled content abuse, site reputation abuse and expired domain abuse policies. There is no separate "helpful content update" any more. | [Google Search Central blog, 5 Mar 2024](https://developers.google.com/search/blog/2024/03/core-update-spam-policies) | Primary |
| 2026 core updates: March (27 Mar to 8 Apr), May (21 May to 2 Jun), November (started 10 Nov). | [Search Engine Land, Mar](https://searchengineland.com/google-march-2026-core-update-rollout-is-now-complete-473883); [SE Roundtable, May](https://www.seroundtable.com/google-may-2026-core-update-done-41435.html); [SE Roundtable, Nov](https://www.seroundtable.com/google-november-2026-core-update-42504.html); [Google Search Status Dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) | Reporting, Primary |
| Spam updates in August (18 to 21 Aug) and September (24 Sep to 8 Oct) 2026. Case studies of the August update show programmatic and AI-generated sites with over a million URLs dropping. | [GSQi (Glenn Gabe), Aug 2026](https://gsqi.com/marketing-blog/august-2026-google-spam-update-case-studies/); [RankMath](https://rankmath.com/google-update/august-2026-spam-update/) | Study (case studies), Reporting |
| Scaled content abuse: "many pages are generated for the primary purpose of manipulating search rankings". Doorway abuse: "sites or pages are created to rank for specific, similar search queries". | [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies) | Primary |
| Google's AI optimisation guide warns against creating separate pages for query fan-out variations "primarily to manipulate rankings", and says this can be scaled content abuse. | [Google, Optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), published 15 May 2026 per [Google blog](https://developers.google.com/search/blog/2026/05/a-new-resource-for-optimizing) | Primary |
| Site reputation abuse: from 30 August 2026, manual actions work differently for searchers in the EEA (affected sections ranked separately). Outside the EEA, including Australia, manual actions still apply. | [Google Search Central blog, 28 Aug 2026](https://developers.google.com/search/blog/2026/08/update-site-reputation-policy) | Primary |
| Mueller (2019): 1,300 city-plus-keyword landing pages are doorway pages. No newer Google statement on city pages was found. | [SE Roundtable](https://www.seroundtable.com/google-city-landing-pages-doorway-pages-28670.html) | Reporting |

### What it means for bajwaa.dev's location and programmatic pages

- **Five city pages are not "scaled" by volume, but the doorway definition turns on similarity, not count.** Five near-identical pages that funnel to the same booking link fit the doorway example. Five pages that each answer a different local question do not.
- **The test for each city page** (my synthesis of the policies above, not a Google rule): would a Sydney owner learn something on the Sydney page that the Perth page does not tell them? Material that passes:
  - state-specific rules (call recording consent, which differs by state; state small business grants and programs);
  - time zone and how the call and support windows work for that state;
  - real client work in that state, if any, with consent;
  - the local industry mix from public data (ABS counts), linked to the relevant industry page;
  - state government directories or programs (for example the South Australian AI Capability Directory, which ranks first for Adelaide in our runs).
- **Pages that fail the test** should be merged into one "AI automation across Australia (remote)" page with 301 redirects, keeping Perth if it remains the strongest. A merged page can still name every capital in its text.
- **Industry and integration pages:** the same test. Ship only where there is a real workflow, price range and example. The HELD pages in the launch plan stay held until they pass.
- **AI-assisted drafting is allowed.** Google targets the purpose and value, not the tool (spam policies, Primary). Every page still needs a human fact check (section 5).

---

## 2. Local SEO for a service business with no office

### Eligibility

| Claim | Source | Type |
|---|---|---|
| "A business must make in-person contact with customers during its stated hours." Ineligible: "Brands, organizations, artists, and other online-only businesses", and any address that is a P.O. box or remote mailbox. | [Google Business Profile eligibility](https://support.google.com/business/answer/13763036) | Primary |
| Service-area businesses must travel to customers; virtual offices are not allowed unless staffed during business hours. | [Guidelines for representing your business](https://support.google.com/business/answer/3038177) | Primary |
| Google's AI guide tells local businesses to use Business Profile and Merchant Center to appear in AI responses. | [Google AI optimisation guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Primary |

**Verdict (unchanged, now firmer):** bajwaa.dev delivers remotely and is ineligible. A profile with a borrowed or virtual address risks suspension and conflicts with the owner's standing rules. Revisit only if in-person client work starts.

### Local pack versus organic for "ai consultant sydney" style queries

| Claim | Source | Type |
|---|---|---|
| Local packs appeared for the Sydney, Melbourne, Brisbane and Perth agency terms and for "AI consultant Australia", but not for Adelaide. Pack winners had GBPs with 1 to 39 reviews. Organic city pages do not get a site into the pack. Firms based elsewhere rank organically for Adelaide and Perth by explaining remote delivery. | `2026-12-competitor-analysis.md` sections 2.26 and 4.3 | Our data |
| The Local Search Ranking Factors survey scores pack and local organic separately. Primary GBP category is the top pack factor; reviews and behavioural signals rose and citation signals slipped in the 2026 edition. | [Whitespark LSRF 2026, Nov 2025](https://whitespark.ca/local-search-ranking-factors/) | Study (expert survey, vendor) |
| In local AI answers, GBP is the largest single source (28.5% of citations). AI Mode and AI Overviews rely on it heavily; ChatGPT hardly uses it. Business websites are 42% of citations. Google's AI picks cluster near the searcher (53% to 59% within 5 km); ChatGPT's spread much wider (90% within about 287 km). Storefronts are named slightly more than service-area businesses (33.6% vs 29.4%). | [BrightLocal Local AI Visibility Study, 16 Sep 2026](https://www.brightlocal.com/research/local-ai-visibility-study/) (200k prompts, 1,300 locations, US) | Study (vendor) |

**What it means:** Google's local AI answers lean on GBP and proximity, which bajwaa.dev cannot have. ChatGPT is less proximity-bound and draws on business websites and directories. That makes ChatGPT and organic city results the realistic local channels. City pages should target the organic results under the pack and the "who can do this in Australia" prompts.

### Australian citations and directories

| Directory | Status for bajwaa.dev | Source | Type |
|---|---|---|---|
| True Local, Yellow Pages (both Thryv) | Need a real address in most cases. Low value without a GBP to corroborate. | [BrightLocal AU citation list](https://www.brightlocal.com/resources/australian-citation-sites/); [Whitespark AU sources](https://whitespark.ca/top-local-citation-sources-by-country/australia/) | Study (vendor list) |
| Hotfrog, StartLocal | Free. Possible for entity consistency if a no-address listing is accepted. Do not invent an address. | Same | Vendor list |
| Word of Mouth | Consumer reviews for trades and home services. Wrong audience for an agency. Skip. | Same | Vendor list |
| hipages | A lead marketplace for tradies. No category fits an AI agency. Skip. Useful only as context for clients. | Same | Vendor list |
| Oneflare | Closed 30 June 2026 (see 29 Nov report). | Airtasker | Primary |

**Verdict:** citations mainly help pack rankings by corroborating a GBP (Whitespark). Without a GBP their ranking value is small. Do the few that accept a service-area listing with no street address, for consistent name, phone and URL. The industry directories in the 29 Nov report (Clutch, GoodFirms, partner directories) are worth more because they rank for the queries and feed AI lists.

---

## 3. Google AI Overviews and AI Mode in Australia

| Claim | Source | Type |
|---|---|---|
| AI Overviews launched in Australia in October 2024; AI Mode launched in Australia in English on 8 October 2025. | [Google Australia blog](https://blog.google/intl/en-au/products/explore-get-answers/ai-mode-in-australia/) | Primary |
| Ads in AI Mode are scaling in Australia and other markets in 2026. | [Google Ads blog](https://blog.google/products/ads-commerce/ads-in-ai-mode-global/) | Primary |
| An AI Overview appeared at least once for all 25 tracked bajwaa.dev terms (16 of 25 in a standard run). It named small agencies and repeated their prices. | `2026-12-competitor-analysis.md` sections 2.26 and 4.7 | Our data |
| AI features use retrieval-augmented generation built on "core Search ranking systems". Query fan-out is "a set of concurrent, related queries generated by the model". To be eligible, a page must be indexed and eligible for a snippet. | [Google, AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) | Primary |
| "Structured data isn't required for generative AI search" and no special schema exists. It is still useful for rich results. | Same, and [AI optimisation guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Primary |
| AI Overviews cut position-1 click-through rate by 58% (300k keywords, Dec 2025, up from 34.5% in Apr 2025). | [Ahrefs, Feb 2026](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/) | Study (vendor) |
| US users clicked a result 8% of the time when an AI summary appeared, against 15% without. | [Pew Research Center, 22 Jul 2025](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) | Study (independent) |
| For brands cited in an AI Overview, CTR fell 61% but clicks held roughly level, because impressions grew. | [Seer Interactive via SEJ, 2026](https://www.searchenginejournal.com/ai-overview-ctr-fell-61-but-clicks-didnt-collapse/572993/) | Study (agency), Reporting |
| ChatGPT issues about two sub-searches per prompt. Retrieval rank predicts citation (58% at position 1, 14% at position 10). Headings that match the query lift citation (41% vs 30%). | [AirOps with Kevin Indig, 13 Apr 2026](https://www.airops.com/research/the-fan-out-effect-what-happens-between-a-query-and-a-citation) | Study (vendor) |

**What it means:**
- Expect fewer clicks per impression on informational queries. Being the cited source keeps clicks roughly flat (Seer). Commercial queries with a local or price intent still click through.
- Fan-out means one page should answer the main question and its obvious follow-ups (cost, time to set up, what software, when not worth it). Do not split each follow-up into its own thin page; Google names that as a risk.
- Keep the existing schema for entity clarity and Google features. Don't expect it to win AI citations.

---

## 4. ChatGPT, Perplexity, Gemini, Copilot and Claude

### Index dependencies and crawlers (updates only; the full crawler table is in the 29 Nov report)

| Engine | What feeds it (2026) | Source | Type |
|---|---|---|---|
| ChatGPT | Own index ("Labrador") plus Google results via scrapers, Google Maps, Yelp, Tripadvisor, Microsoft Web IQ; Bing mainly in Deep Research. OAI-SearchBot controls inclusion; ChatGPT-User fetches may not follow robots.txt; changes take about 24 hours. | [Peec, Sep 2026](https://docs.peec.ai/research/chatgpt-search-result-providers) (Study, vendor); [OpenAI crawler docs](https://developers.openai.com/api/docs/bots) (Primary) | Mixed |
| Perplexity | PerplexityBot (honours robots.txt, not used for training) and Perplexity-User (generally ignores robots.txt). Publishes IP ranges as JSON and gives WAF allow-rule steps; Cloudflare Bot Fight Mode may still challenge it. | [Perplexity bots docs](https://docs.perplexity.ai/guides/bots) | Primary |
| Claude | Claude-SearchBot (search index), Claude-User (live fetch), ClaudeBot (training). All honour robots.txt and Crawl-delay. Anthropic does not name a search provider; Brave is used for Claude's web search connectors and was a listed subprocessor in 2025. | [Anthropic support](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) (Primary); [Anthropic MCP web search](https://support.claude.com/en/articles/14503775-mcp-web-search) (Primary); [Simon Willison, Mar 2025](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/) (Reporting) | Mixed |
| Brave | No webmaster console. A URL submission form exists at search.brave.com/submit-url; results are reported as inconsistent. | [Brave community](https://community.brave.com/t/how-do-i-index-my-website-domain-with-brave/432079/2) | Reporting (forum) |
| Gemini | Grounds on Google Search. Google-Extended controls training and Gemini app grounding only; it does not keep content out of AI Overviews or AI Mode (that is the Search Console control). One vendor reports 44% of Gemini citations come from Google's top organic results. | [Google crawlers](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers) (Primary); SE Ranking via [dev.to summary](https://dev.to/searchless_ai/how-gemini-chooses-sources-citation-mechanics-data-sources-and-what-gets-recommended-in-2026-34ch) (Study, unverified) | Mixed |
| Copilot | Bing index. Bing's AI Performance report shows Copilot citations, grounding queries mapped to pages, intents, topics and citation share (no clicks). | [Bing, Feb 2026](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview); [Bing, Jun 2026](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare) | Primary |

Applebot-Extended and Bingbot are unchanged from the 29 Nov table.

### What correlates with being cited (2026 additions)

| Finding | Source | Type |
|---|---|---|
| Retrieval rank is the strongest predictor. Domain authority and backlinks showed no positive link once relevance is controlled. Focused 500 to 2,000 word pages beat pages over 5,000 words. Four to ten H2 to H4 headings worked best for articles. | [AirOps, Apr 2026](https://www.airops.com/research/the-fan-out-effect-what-happens-between-a-query-and-a-citation) | Study (vendor) |
| 44.2% of ChatGPT citations come from the first 30% of a page; 78.4% of question-linked citations came from headings. | Kevin Indig via [Search Engine Land](https://searchengineland.com/chatgpt-citations-content-study-469483) | Study, Reporting (sample size inconsistent in coverage) |
| 88% of URLs ChatGPT cites are taken directly from search results. | [Ahrefs, ChatGPT citations study](https://ahrefs.com/blog/chatgpt-citations-study/) | Study (vendor) |
| Self-promotional pages: a new brand gained 82% of its new AI mentions from its own pages; an established brand only 6% (94% from third parties). 43% of answers citing a self-promotional conference page still left the brand out. About a quarter of pages were cited once and never again. | [Ahrefs, 6 Jul 2026](https://ahrefs.com/blog/self-promotional-content-ai-seo-experiment/) (34 pages, 9,886 answers, Feb to May 2026) | Study (vendor experiment) |
| "Best X" lists were the most common cited page type in ChatGPT (43.8%), including self-ranked lists. Seer later saw ChatGPT listicle citations fall about 30% month on month in early 2026. | [Ahrefs, 4 Dec 2025](https://ahrefs.com/blog/best-lists-research/); [Seer](https://www.seerinteractive.com/insights/the-listicle-window-is-closing-in-ai-search-30-decline-mom) | Study (vendor, agency) |
| Branded web mentions correlate 0.664 with AI Overview visibility vs 0.218 for backlinks. | [Ahrefs](https://ahrefs.com/blog/ai-overview-brand-correlation/) | Study (vendor), in 29 Nov report |
| Engines rarely agree: AI Mode and AI Overviews share about 29% of named local businesses; ChatGPT overlaps about 20%. Across four AI engines, the same top pick appeared in only 4% of query and market pairs. | [BrightLocal, Sep 2026](https://www.brightlocal.com/research/local-ai-visibility-study/); [Yext](https://www.yext.com/research/articles/four-ais-four-different-answers) | Study (vendor) |
| Statistics, quotations and cited sources lifted visibility 30% to 41% in a lab benchmark. | Aggarwal et al., Princeton GEO (2024), in 29 Nov report | Study (academic, older) |

**What it means for a young brand:**
- The Ahrefs experiment cuts both ways. Owned comparison pages that include bajwaa.dev factually can win mentions while the brand has none. Self-ranking as "best" carries Google spam risk and the citations fade. Include yourself in honest comparisons; never rank yourself first.
- Comparison tables help on product and comparison pages. On articles the evidence is weak (AirOps).
- Freshness: see section 6.

### llms.txt and Markdown copies

- llms.txt: no change from 29 Nov (skip). Google's guide repeats that Search ignores llms.txt, special markup and Markdown versions ([Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), Primary).
- Markdown for agents: Cloudflare converts HTML to Markdown at the edge when a client sends `Accept: text/markdown` (launched 12 Feb 2026). Cloudflare names coding agents (Claude Code, OpenCode) as the clients that send it, not search crawlers ([Cloudflare docs](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents), Primary). No study links it to citations. Not needed on Vercel. Skip.

### Entity and knowledge graph

| Claim | Source | Type |
|---|---|---|
| A Wikidata item needs a "clearly identifiable" entity describable with "serious and publicly available references". Items without independent sources get deleted. | [Wikidata:Notability](https://www.wikidata.org/wiki/Wikidata:Notability) | Primary |
| SEO guides put the practical bar at two or three independent sources. | [evolveamz, May 2026](https://evolveamz.com/wikipedia-wikidata-ecommerce-ai-search/) | Reporting (unofficial) |
| Wikipedia's company notability bar (significant independent coverage) is far higher. Not reachable now. | [Wikipedia:NCORP](https://en.wikipedia.org/wiki/Wikipedia:Notability_(organizations_and_companies)) | Primary |

**What it means:**
- Do now: identical name, URL and description on LinkedIn (company and founder), Crunchbase, Clutch, GitHub (one account), Apple Business and partner directories, all listed in Organization and Person `sameAs`.
- Do later: create a Wikidata item only once two independent references exist (a press article, a government directory listing). An item created too early is likely deleted. Wikipedia is not realistic.

---

## 5. E-E-A-T for a one-person agency

| Claim | Source | Type |
|---|---|---|
| Google asks "Who, How, Why": clear bylines, information about the author, and how the content was made. | [Google, Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | Primary |
| On about 1 October 2026 Google added a warning that invented creator profiles (made-up names, AI headshots, false credentials) are deceptive. It is not a ban on AI-assisted content. | [Search Engine Land](https://searchengineland.com/google-warns-against-using-fake-author-information-on-your-content-493701); [SE Roundtable](https://seroundtable.com/google-warns-against-deceptive-authorship-information-42238.html) | Reporting |
| The AI guide asks for "a unique point of view, such as first-hand experience" and "non-commodity" content beyond common knowledge, and says to keep facts accurate. | [Google AI optimisation guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Primary |
| ProfilePage structured data marks up a creator's profile page (name, `sameAs`, works). | [Google ProfilePage docs](https://developers.google.com/search/docs/appearance/structured-data/profile-page) | Primary |

**Practice for bajwaa.dev:**
- **Be the one-person agency openly.** "Shahzaib Bajwa builds and supports every system" is a trust signal. Inventing a team would breach Google's guidance and the style guide.
- **Author page:** real photo, the work he has done (with dates), the tools certified in (Make, Zapier, Retell once earned), links to the canonical LinkedIn and GitHub, and Person plus ProfilePage schema. Every post links its byline there.
- **First-hand evidence:** screenshots of real flows (client data blurred), build time, what broke, running costs. This is the "non-commodity" content the guide asks for, and competitors mostly lack it.
- **Case studies:** the three Australian ones, client-reported figures only. Ask each client for a Clutch review (no incentive). Reviews on third-party sites feed the lists AI engines read.
- **Original data:** the missed-call survey of Australian trades. Publish the method and sample size. It gives journalists, list writers and AI answers something to quote.

---

## 6. Content practice for service businesses in 2026

| Claim | Source | Type |
|---|---|---|
| Versus pages were the strongest predictor of AI search traffic among B2B content types. Having a pricing page mostly stood in for having a comparison program. | [Siege Media](https://www.siegemedia.com/?p=45082) | Study (agency) |
| Pricing pages were 1.2% of LLM citations across 28 B2B SaaS firms; pricing comparison blog posts converted better than long deep dives. | [TripleDart](https://www.tripledart.com/research/which-pages-do-llms-cite) | Study (agency, small sample) |
| Comparison prompts produced about a third more citations than their share predicted; product pages were the most cited page type at evaluation stage (24.1%). | Ten Speed via [SEJ](https://www.searchenginejournal.com/product-pages-get-24-of-ai-citations-reddit-youtube-4/) | Study (agency), Reporting |
| 75% of AI-cited pages were updated within a year; the last updated date matters more than publish date. | Seer, Jul 2026, in 29 Nov report | Study (agency) |
| Citation rate peaked for pages 30 to 89 days old (32.8%), fell to 25.3% under 30 days and about 27.5% over two years. Freshness helps mainly when the page already matches the query well. | [AirOps, Apr 2026](https://www.airops.com/research/the-fan-out-effect-what-happens-between-a-query-and-a-citation) | Study (vendor) |
| "Reduce duplicate content"; there is "no ideal page length"; don't write differently for AI. | [Google AI optimisation guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Primary |

**Page types worth building, in order:**
1. **Cost and pricing explainers** with real AUD figures and worked examples (the cost guide, receptionist cost post). Put the prices in the body text, because AI Overviews quote them (our data).
2. **Comparison pages:** AI receptionist vs answering service vs a person; n8n vs Make vs Zapier (exists); build in Make vs buy a SaaS receptionist; ServiceM8 built-in automation vs custom. Include bajwaa.dev only where it is genuinely one option, and say when another option is better.
3. **"Alternatives" pages** only for tools Australian owners actually weigh (for example, ServiceM8 add-ons). Avoid alternatives to other agencies.
4. **Calculators and tools** (missed-call calculator, ROI calculator) with the method and an example output in server-rendered text. They earn links; on their own they rarely get cited.
5. **Templates** (n8n workflow templates on GitHub and n8n.io) for links and partner eligibility.

**Refresh cadence:**
- **Quarterly:** pricing, cost guides, comparison pages, the AI receptionist page.
- **Twice a year:** tool comparisons, and whenever a vendor changes pricing.
- **Annually:** legal guides, and immediately when the law changes (Privacy Act automated decision changes from 10 December 2026).
- Each refresh must change substance. Update `dateModified`, the visible date and `lastmod` together.

**Internal linking and clusters:** keep the pillars from the 29 Nov report. Every post links to its pillar and to one service page with descriptive anchor text. City pages link to the industry and integration pages that apply.

**Avoiding cannibalisation:**
- One owner URL per intent. "AI implementation Perth" belongs to the Perth page, "AI implementation Australia" to /ai-implementation, and "cost" questions to the cost guide (/pricing is the transactional page).
- Check Search Console monthly for queries where two bajwaa.dev URLs swap positions. Merge or re-target the weaker page.
- The five city pages are the highest cannibalisation risk with each other and with /ai-implementation.

---

## 7. Technical

| Topic | Finding | Source | Type |
|---|---|---|---|
| Core Web Vitals | Thresholds unchanged: LCP 2.5s, INP 200ms, CLS 0.1 at the 75th percentile. No 2026 Google change was found; blogs claiming tighter thresholds are not supported. Page experience is a light signal and relevance comes first. | [web.dev INP](https://web.dev/articles/inp); [Google page experience](https://developers.google.com/search/docs/appearance/page-experience) | Primary |
| JavaScript and AI crawlers | GPTBot, ClaudeBot and PerplexityBot fetch HTML and do not run JavaScript; Googlebot renders. A 2026 experiment repeated the result for GPTBot and ClaudeBot. Links that exist only after JavaScript runs are invisible to these crawlers. | [Vercel and MERJ](https://vercel.com/blog/the-rise-of-the-ai-crawler) (Study, vendor); [Search Engine Land, 2026](https://searchengineland.com/javascript-links-pages-invisible-ai-search-485228) (Reporting) | Mixed |
| JavaScript and Google | Follow JavaScript SEO basics; semantic HTML where practical, "perfect markup" not required. | [Google AI optimisation guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) | Primary |
| IndexNow | Bing, Yandex, Naver, Seznam and Yep take part; Google does not use it. It is a discovery signal, not a ranking factor. | [IndexNow.org](https://www.indexnow.org/); [Bing IndexNow](https://www.bing.com/indexnow) | Primary |
| Sitemaps `lastmod` | Unchanged from 29 Nov: only real significant changes; Bing says accurate dates speed updates into AI answers. | 29 Nov report | Primary |
| Canonicals | Self-referencing canonicals. Do not canonical one city page to another; merge with a 301 if they are duplicates. | [Google canonicalisation](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) | Primary |
| FAQ rich results | Ended for all sites on 7 May 2026; the Search Console report and Rich Results Test support were scheduled for removal in June and the API in August 2026. FAQPage markup is harmless. | [SEJ](https://www.searchenginejournal.com/google-drops-faq-rich-results-from-search/574429/); [SE Roundtable](https://www.seroundtable.com/google-drops-faq-rich-results-41298.html) | Reporting |
| HowTo rich results | Removed from desktop and mobile in 2023. | [Google blog, Aug 2023](https://developers.google.com/search/blog/2023/08/howto-faq-changes) | Primary |
| Search generative AI control | A Search Console setting to include or exclude a site from AI Overviews and AI Mode; global from 31 Aug 2026. | [Google help](https://support.google.com/webmasters/answer/16908024) | Primary |
| WAF and bot protection | Perplexity says to allow its bots by user agent plus published IP ranges, above any challenge rules. | [Perplexity](https://docs.perplexity.ai/guides/bots) | Primary |

**Checks for the Next.js build:**
- Fetch key pages with `curl -A "GPTBot"`. Body text, prices, FAQ answers and navigation links should all be in the raw HTML.
- Make sure menus and "related" links render as `<a href>` on the server, not only after client JavaScript.
- Check Vercel Firewall and Attack Challenge Mode logs for 403 or challenge responses to OAI-SearchBot, PerplexityBot, Claude-SearchBot and Bingbot.
- Run INP field data in Search Console. The calculators are the most likely INP risk.

---

## 8. Measurement and realistic timelines

### Tracking AI referrals

| Claim | Source | Type |
|---|---|---|
| GA4's AI Assistant channel (from 13 May 2026) covers ChatGPT, Gemini, DeepSeek, Copilot and Grok. It misses Perplexity (lands in Referral), referrer-less app traffic (Direct), and puts AI Overviews and AI Mode under Organic Search. | [SEJ, 15 Jul 2026](https://searchenginejournal.com/ga4s-ai-assistant-channel-undercounts-your-ai-traffic-how-to-build-one-that-doesnt/580133) | Reporting |
| ChatGPT adds `utm_source=chatgpt.com` to some links but not consistently (about 39% of answers in one tracker), with no `utm_medium`, so GA4 can file it as Unassigned. Tagging was dropped and then restored in October 2026. | [SE Roundtable, Oct 2026](https://seroundtable.com/utm-parameters-missing-chatgpt-42299.html); [LLM Pulse](https://llmpulse.ai/data-studies/chatgpt-utm-tracking) | Reporting, Study (vendor) |
| Perplexity and Gemini pass a referrer (perplexity.ai, gemini.google.com); Claude passes one inconsistently. | [SearchPilot reference](https://www.searchpilot.com/hubfs/pdfs/ai-traffic-source-reference.pdf) | Vendor |
| Search Console's generative AI report shows AI Overview and AI Mode impressions by page (no queries); Bing's AI Performance report shows Copilot citations by page and grounding query (no clicks). | [Google](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports); [Bing](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare) | Primary |
| AI referral conversion is contested: one 94-site study found ChatGPT converting at 1.81% vs 1.39% for non-branded organic; a 973-site ecommerce study found it worse than Google. Google organic still drove 27 times the conversions of all LLMs combined. | [Search Engine Land](https://searchengineland.com/chatgpt-vs-non-branded-organic-search-conversions-470321); [Search Engine Land](https://searchengineland.com/llms-google-referral-conversion-study-463747) | Study, Reporting |

**Set-up:**
- **GA4** (if adopted): a custom channel "AI" above Referral and Organic. Source matches regex `(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|deepseek\.com|grok\.com)$`, plus a rule for `utm_source` = `chatgpt.com`. Never match bare `google` or `gpt`.
- **Vercel Web Analytics:** filter Referrers by the same hostnames, and check whether the current plan shows the `utm_source` query parameter. Log monthly counts in the baseline sheet.
- **Ask on the form:** "How did you hear about us?" with "ChatGPT or another AI assistant" as an option. This catches the referrer-less app traffic that analytics files as Direct.

### AI visibility tracking

- Single prompt runs mislead. Repeat runs share only 20% to 33% of the named businesses (BrightLocal), and about a quarter of cited pages are cited once only (Ahrefs). Run each panel prompt three times per engine and record the mention rate.
- Keep the 25-prompt panel from the launch plan. The AgentGrown `ai_visibility` tool can automate ChatGPT, Perplexity and Gemini once bajwaa.dev is added. Copilot is covered by Bing's report.

### Realistic timelines (my estimates from the sources above, not promises)

| Milestone | Expected | Basis |
|---|---|---|
| New pages indexed in Google and Bing | Days to 3 weeks | Sitemap, IndexNow, GSC requests |
| Bing or Copilot AI citations above zero | 2 to 8 weeks | Bing report; Bing cites smaller sites earlier |
| Long-tail and integration terms (HubSpot Xero, ServiceM8) on page one | 1 to 4 months | Already at positions 11 to 35 (`launch-plan.md`) |
| City commercial terms on page one (organic, below the pack) | 4 to 12 months, needing off-site mentions | Ahrefs: about 95% of new pages miss the top 10 within a year ([Ahrefs](https://ahrefs.com/blog/how-long-does-it-take-to-rank/), older study) |
| Named in ChatGPT or Perplexity for "AI automation agency Perth" style prompts | 2 to 6 months after list inclusion or page-one ranking | Ahrefs experiment: mentions followed citations within weeks |
| AI referrals as a meaningful lead source | 6 to 12 months; Google stays the larger channel | Google organic 27 times LLM conversions |

---

## Myths to ignore

- **llms.txt, Markdown copies or "AI files" help rankings or citations.** Google ignores them; there is no citation evidence.
- **Schema wins AI citations.** Google says it is not required, and Ahrefs found no uplift. Keep it for entities.
- **Write in small chunks for AI.** Google calls this unnecessary; focused pages beat fragments.
- **GEO and AEO are separate disciplines.** Google calls them SEO, and citation follows ranking.
- **Domain authority decides AI citations.** AirOps found no positive link once relevance is controlled. Rank and relevance matter.
- **More city or suburb pages mean more local rankings.** They don't get you into the pack, and they invite doorway problems.
- **A virtual office unlocks the map pack.** It is against the rules and the profile gets suspended.
- **Reddit seeding is the AI shortcut.** ChatGPT cut Reddit citations in August 2026, and seeded threads are spam.
- **A self-ranked "best agencies" list is a safe hack.** It is a spam risk, the citations fade, and answers often skip the brand.
- **IndexNow gets you into Google or ChatGPT.** It feeds Bing and its partners only.
- **Blocking Google-Extended keeps you out of AI Overviews.** It doesn't; that is the Search Console control (keep it on include).
- **FAQ schema still earns rich results.** That ended on 7 May 2026.
- **Core Web Vitals thresholds tightened in 2026.** There is no Google source for this.
- **Ultimate guides win AI answers.** Pages over 5,000 words underperform focused ones.
- **AI traffic will replace Google within a year.** Google organic still drives most conversions.

---

## Gaps and low-confidence items

- **No Australia-specific AI citation study exists.** Everything above is US or global except our own SERP runs.
- **November 2026 core update completion** is not confirmed in the sources found. Check the Status Dashboard.
- **ChatGPT provider mix** (Peec) is mapped from server events, with no share per provider.
- **Claude's search source** is not stated by Anthropic for consumer Claude.
- **The city-page test in section 1** is my reading of Google's doorway and scaled content definitions, not a Google ruling.
- **Directory requirements** (address, ABN) for Hotfrog and StartLocal are not confirmed for 2026.
- **Timelines in section 8** are estimates.
