# SEO and AI-search launch research for bajwaa.dev (as of 29 Nov 2026)

**Bottom line:** I checked every claim on the web. Where I couldn't confirm something, it is marked **[unverified]**. Most of the AI-citation studies come from vendors and only show correlation; none proves cause and effect.

The evidence points three ways:
- **Third-party mentions matter most.** Being named on other sites (lists, directories, LinkedIn, Reddit) correlates with AI visibility far more strongly than backlinks do.
- **Technical access is the baseline.** Allow the AI search crawlers, keep pages server-rendered, and use Bing Webmaster Tools and IndexNow.
- **Many popular tactics have no evidence behind them.** That includes llms.txt, adding schema purely for AI citations, and self-ranking listicles. Google's May 2026 spam policy now names biased "best-of" listicles.

Several listings require an ABN, and some need a real address. **Confirming the ABN is the single biggest unblocker.**

---

## 1. How each AI engine sources answers

| Engine | Index / crawler that feeds it | What studies say gets cited |
|---|---|---|
| **ChatGPT search** | Its own crawler (OAI-SearchBot) and index. OpenAI says it "sometimes partners" with Bing and Shopify. Ahrefs found only about 8% of ChatGPT citations rank in Bing's top 10, and about 8% in Google's top 10 ([Ahrefs, 10 Nov 2026](https://ahrefs.com/blog/where-does-chatgpt-get-its-information/)). Rankings in either engine predict ChatGPT citations poorly. | Peec (Mar 2026): leans editorial (Forbes, TechRadar) plus Wikipedia ([Peec](https://peec.ai/blog/top-domains-cited-by-ai-search-analysis-based-on-30m-sources)). Profound (Nov 2025–Feb 2026): LinkedIn climbed from about #11 to about #5 ([Profound](https://tryprofound.com/blog/linkedin-is-the-most-cited-domain-for-professional-queries-in-ai-search)). Semrush (325k prompts, Jan–Feb 2026): LinkedIn appears in 14.3% of ChatGPT answers. 5W (Oct 2026): Wikipedia 12.5%, G2 4.2% ([5W](https://www.5wpr.com/research/citation-source-audit-q1-2026/)). Citations churn fast: only about 25% of cited pages were cited again the next day (Ahrefs). Yelp licensed its data to OpenAI ([Axios, 23 Jul 2026](https://axios.com/2026/07/23/yelp-reviews-chatgpt-geo-partnership)). |
| **Google AI Overviews / AI Mode** | Google's search index. A page only needs to be indexed and snippet-eligible. Both features "fan out" into several related searches behind the scenes ([Google AI features doc](https://developers.google.com/search/docs/appearance/ai-features)). | Leans social and community. AI Overviews: 13% of citations are social, and Reddit is 44% of those (Tinuiti/Profound, Q1 2026, [Tinuiti](https://tinuiti.com/research-insights/research/ai-citation-trends-report-q1-2026/)). 5W: YouTube 32.8%, Reddit 15.6%. AI Mode cites 143% more unique domains than AI Overviews (Tinuiti). Semrush: LinkedIn in 13.5% of AI Mode answers. |
| **Gemini app** | Google's search index for grounding, which the Google-Extended setting controls ([Google crawlers doc](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers)). | Freshest sources: 78% of cited pages updated within the past year; marketplace and comparison pages make up about half ([Seer, 24 Jul 2026](https://www.seerinteractive.com/insights/study-content-recencys-impact-on-ai-visibility-in-2026)). Reddit only 0.1% (Tinuiti). 5W found YouTube 31.9%. The studies conflict. |
| **Perplexity** | Its own crawler (PerplexityBot) plus Perplexity-User for live fetches ([Perplexity docs](https://docs.perplexity.ai/guides/bots)). | Most community-heavy: 24% of citations from Reddit (Tinuiti, Jan 2026). Blogs and guides 44%, comparison pages 22% (Seer). Most willing to cite older evergreen pages. |
| **Claude** | Brave Search, based on Anthropic's subprocessor list and testing that matched results exactly ([Simon Willison, Mar 2025](https://simonwillison.net/2025/Mar/21/anthropic-use-brave/)). Anthropic has also launched its own Claude-SearchBot ([Anthropic support](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler)). | 5W: Wikipedia 13.6%, Forbes 10.2%, YouTube 0%. Academic work finds Claude the most "earned-media"-heavy engine: 65% earned vs 1% social ([arXiv 2601.16858](https://arxiv.org/pdf/2601.16858)). |
| **Microsoft Copilot** | Bing's index via Bingbot; there is no separate Copilot crawler ([eseospace, Oct 2026](https://eseospace.com/blog/bing-webmaster-tools-indexnow-ai-search/)). | Little published domain data. Bing Webmaster Tools now reports Copilot citations directly (see section 6). |

**Cross-engine patterns:**
- Reddit, YouTube and LinkedIn are top-cited across ChatGPT, AI Mode, Gemini, Perplexity and AI Overviews ([Peec 30M-source study, Mar 2026](https://peec.ai/blog/top-domains-cited-by-ai-search-analysis-based-on-30m-sources)).
- AI engines show an "overwhelming" bias toward earned (third-party) media over brand-owned content, plus a big-brand bias ([Chen et al., arXiv 2509.08919, Sep 2025](https://arxiv.org/html/2509.08919v1)).
- Branded web mentions correlate 0.664 with AI Overview visibility, against 0.218 for backlinks ([Ahrefs, 75k brands](https://ahrefs.com/blog/ai-overview-brand-correlation/)).
- Each engine cites different sources, so track them separately ([5W](https://www.5wpr.com/research/citation-source-audit-q1-2026/)).

## 2. What raises citation odds: evidence vs myth

**Has evidence:**
- **Freshness through maintenance.** 75% of cited pages were updated within a year, but only 42% were first published within a year. The last-updated date matters more than the publish date (Seer, Jul 2026). AI-cited content is on average 25.7% newer than Google's top-10 organic results (Ahrefs, via [secondary summary](https://somethinginc.com/blog/2026-ai-citation-data-review/)) **[unverified primary]**.
- **Statistics, cited sources and quotations.** Lifts of +30–41% in the Princeton GEO study (Aggarwal et al., 2024). This was a lab benchmark and is older evidence.
- **Answer-first passages.** About 44% of citations come from the first 30% of a page's body text **[vendor data, unverified]**.
- **Comparison and marketplace page formats** (Seer).
- **Third-party mentions and LinkedIn posts or articles.** Posts, articles and newsletters make up 35% of LinkedIn citations in ChatGPT (Profound).
- **Visible text matters; hidden markup doesn't.** A searchVIU test found AI systems extract only the visible HTML and ignore JSON-LD ([Ahrefs, 12 May 2026](https://ahrefs.com/blog/schema-ai-citations/)).

**Lacks evidence, or contradicted:**
- **Adding schema to win AI citations.** Ahrefs tracked 1,885 pages that added schema against 4,000 controls: "no major uplift," and a slight drop in AI Overviews (same source). Schema is still worth doing for Google rich results and entity clarity.
- **Chunking content into small pieces.** Google calls this a myth ([Google AI optimisation guide, 15 May 2026](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)).
- **Inauthentic mentions.** Google says this "isn't as helpful as it might seem" (same guide).
- **Self-ranking "best-of" listicles.** Large SaaS blogs lost 29–49% visibility after the January 2026 volatility ([Lily Ray, SEJ, 5 Feb 2026](https://www.searchenginejournal.com/is-google-finally-cracking-down-on-self-promotional-listicles)). Google's spam policy has applied to AI Overviews and AI Mode since 15 May 2026 ([SER](https://www.seroundtable.com/google-spam-policies-apply-ai-responses-41331.html)).

**llms.txt verdict: skip it, or treat it as a five-minute nice-to-have.**
- Google says it "will neither harm nor help" (AI optimisation guide).
- OpenAI and Anthropic name only robots.txt as the control mechanism.
- Ahrefs (May 2026, about 38k sites): 97% of llms.txt files got zero requests.
- Across five OpenAI and Anthropic fetchers there were 40 requests for llms.txt against 195,245 for ordinary pages, and no verified GPTBot or ClaudeBot fetches ([Arrivl, 16 Sep 2026](https://arrivl.ai/blog/does-anything-fetch-your-llms-txt)).
- Across about 300k domains, having the file showed no correlation with citations ([Timpson](https://josephtimpson.com/insights/does-llms-txt-work)).

## 3. Technical checklist

**robots.txt.** Recommendation: allow every crawler below. A tiny brand gains from being in model training data, so don't block the training bots.

| User-agent | Purpose | Notes |
|---|---|---|
| OAI-SearchBot | ChatGPT search index | Required for inclusion in ChatGPT search; changes take about 24h ([OpenAI](https://developers.openai.com/api/docs/bots)) |
| GPTBot | OpenAI model training | One crawl may serve both purposes |
| ChatGPT-User | Live fetch when a user asks | May ignore robots.txt |
| OAI-AdsBot | Checks ChatGPT ad landing pages | Only relevant if you run ads there |
| PerplexityBot / Perplexity-User | Search index / live fetch | User fetches generally ignore robots.txt |
| Claude-SearchBot / ClaudeBot / Claude-User | Search / training / live fetch | [Anthropic](https://support.claude.com/en/articles/8896518) |
| Googlebot (+ Google-Extended token) | Search, AI Overviews and AI Mode / Gemini training and grounding | Google-Extended doesn't affect Search |
| bingbot | Bing and Copilot | Copilot has no separate crawler |
| Applebot (+ Applebot-Extended) | Siri and Spotlight / Apple training | Applebot-Extended is a control token, not a crawler |
| CCBot, meta-externalagent, Amazonbot, PetalBot | Common Crawl, Meta training, Amazon (purpose disputed) | Low priority; allow them |

Also check that Vercel's firewall or bot protection isn't challenging these crawlers.

**Bing and IndexNow (do this in week 1):**
- Verify the site in Bing Webmaster Tools (it can import from Search Console) and submit the XML sitemap.
- Bing says accurate `lastmod` dates directly affect how fast updates reach AI answers ([Bing blog, Jul 2025](https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search)).
- Implement IndexNow: a key file plus a POST request on every publish, done in a build or deploy hook. It feeds Bing, Yandex, Naver, Seznam and Amazon, but not Google. It is a discovery signal, not a ranking factor.
- No first-party source says IndexNow affects ChatGPT. Do it for Copilot and Bing.

**Rendering:**
- AI crawlers don't execute JavaScript; GPTBot and ClaudeBot fetch JS files without running them ([Vercel/MERJ](https://vercel.com/blog/the-rise-of-the-ai-crawler)).
- Make sure all body text, prices, FAQs and tool explanations are in the server-rendered HTML.
- The interactive tools (ROI calculator, quiz) need a static explainer, methodology and example output on the page itself.

**Schema:**
- **Worth doing for Google and entity clarity:** Organization / ProfessionalService (with `areaServed: AU`, `sameAs` links to every profile), Person (founder), WebSite, BreadcrumbList, Article (with `dateModified`), Service, and SoftwareApplication or WebApplication for the free tools.
- **No longer produces rich results:** FAQ rich results ended for every site on 7 May 2026 ([SEJ](https://www.searchenginejournal.com/google-drops-faq-rich-results-from-search/574429/)). HowTo was deprecated in 2023. Leaving the markup in place does no harm.
- Markup must match the visible text.

**Markdown alternates:** Google says they aren't needed. Optional `.md` routes are low priority.

**Canonicals and dates:**
- Self-referencing canonicals on every page.
- Sitemap `lastmod` only for significant changes ([Google](https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping)). Wrong dates are worse than none.
- Show "Updated" dates that match `dateModified`.

## 4. Off-site source list

Flags: **ABN** = ABN required; **ADDR** = real Australian address required; **PH** = phone needed; **none** = no known requirement. "?" = not verified.

### Tier 1 (first two weeks)

| Source | URL | Type | Cost | Needs | Google value | AI value | How to get in |
|---|---|---|---|---|---|---|---|
| Bing Webmaster Tools + Bing Places | bing.com/webmasters | Index / local | Free | Places: address needed for verification but can be hidden for service-area businesses ([Whitespark](https://whitespark.ca/guides/the-ultimate-guide-to-your-bing-places-listing/)) | Low | **High** (Copilot) | Self-serve |
| LinkedIn company page + founder posts and articles | linkedin.com | Social | Free | none | Low | **High** (#2–5 cited domain) | Weekly posts, 2 articles a month |
| Apple Business (replaced Business Connect, Apr 2026) | business.apple.com | Local | Free | Online-only businesses allowed ([Apple](https://www.apple.com/au/newsroom/2026/03/introducing-apple-business/)) | — | Medium (Siri) | Self-serve |
| Clutch | clutch.co/au/consulting/ai | Directory | Free; Verified tier US$499/yr | Verification uses business records; 3 reviews can substitute ([Clutch](https://help.clutch.co/en/knowledge/get-verified)) | Medium | Medium | Profile + client reviews (LinkedIn-verified) |
| GoodFirms (Perth AI page) / DesignRush (Perth AI page) | goodfirms.co/directory/city/artificial-intelligence/perth; designrush.com/agency/ai-companies/au/perth | Directory | Free; "Sponsored" spots are paid | ? | Low–Med | Medium | Free profile only; don't pay for placement |
| Crunchbase, G2 services profile | crunchbase.com; sell.g2.com | Entity / review | Free | none | Low | Medium (G2 in top 10 cited) | Claim profile; G2 grids need 10 reviews ([G2](https://company.g2.com/news/g2-expands-software-marketplace-with-grids)) |
| Make Solution Partner | make.com/en/solution-partners | Partner directory | Free | Training + 1 expert | Med (strong link) | Medium | Apply, pass the build test |
| Zapier Solution Partner | zapier.com/l/solution-partner | Partner directory | Free | Silver tier = foundational training; reply within 21 business days | Med | Medium | Apply |
| Retell / Synthflow solution partners | retellai.com/solution-partner; synthflow.ai/partners | Voice-AI directory | Free | Certification | Med | Medium (AI receptionist queries) | Certify, publish profile |

### Tier 2 (first two months)

| Source | URL | Type | Cost | Needs | Google value | AI value | How to get in |
|---|---|---|---|---|---|---|---|
| Google Business Profile | business.google.com | Local | Free | **ADDR + PH.** Eligible only with a real location customers visit, or if you travel to customers; virtual offices and unstaffed co-working are banned ([Google](https://support.google.com/business/answer/3038177)) | High *if eligible* | Med–High | Only if the founder genuinely meets Perth clients on-site (as a service-area business with hidden home address). Fully remote delivery is likely ineligible. |
| NAIC AI Directory | aidirectory.industry.gov.au | Government directory | Free | **ABN** (name must match) | High trust (.gov.au) | High | Nomination form. **New registrations are currently paused** ([NAIC](https://aidirectory.industry.gov.au/)); check monthly. |
| Third-party Australian listicles: workvolve.com/blog/top-ai-automation-companies-perth (updated 15 Nov 2026); thatsheaps.com/reviews/best-ai-automation-agency-australia (scored /60, updated 23 Nov 2026); automataai.com.au, edisonai.au, team400.ai, leadsnow.ai, factoryjet.com, truespeak.io, forgeandlever.com (Perth) | — | Listicles | Free (pitch) | none | Medium | **High** (these are what AI engines read for "best X" prompts) | Most are written by competing agencies. That's Heaps scores on published evidence (price transparency, build evidence, independent verification). Email a factual correction or inclusion request with a public pricing page and case studies. **Never pay for placement.** |
| n8n Expert Partner / creator templates | n8n.io/partners | Partner + templates | Free | Expert programme is a closed pilot ([nordflux, Aug 2026](https://nordflux.de/en/insights/n8n-partner-freelancer-or-agency-how-to-tell-the-difference)) | Med | Med | Publish templates now; apply to the pilot |
| ServiceM8 partner directory | servicem8.com/partners | Partner directory | Free | Bronze+ status; removed after 180 days with no new customer connection ([ServiceM8](https://servicem8.com/updates/partner-directory-improvements)) | Med | Med (trades) | Only once you're actively onboarding ServiceM8 clients |
| Yellow Pages AU, True Local, Hotfrog, StartLocal | yellowpages.com.au/free-listing etc. | Citations | Free | Most need ADDR; ABN often requested; Yellow free listing is at Thryv's discretion | Low | Low | Only with a real address and consistent name, address and phone. Otherwise skip. |
| SourceBottle, Qwoted, Featured (runs the relaunched HARO) | sourcebottle.com; qwoted.com; featured.com | Journalist requests | Free tiers | none | Med (links) | Med–High (earned media) | 3–5 credible pitches a week ([summary](https://fluxwriter.com/blog/haro-shutdown-alternatives-2026)). Help a B2B Writer status **[unverified]**. |
| SmartCompany / Dynamic Business contributor pieces | smartcompany.com.au/contribute; dynamicbusiness.com/page/write-with-us-contribution-guidelines | Media | Free | none | High | High | Exclusive op-ed or practical guide; Dynamic Business also runs weekly expert-comment call-outs |

### Tier 3 (ongoing)

| Source | Type | Cost / needs | Notes |
|---|---|---|---|
| Reddit: r/smallbusiness (Q&A plus a weekly promo thread), r/AusSmallBusiness, r/n8n, r/automation, r/perth | Community | Free | Answer questions with no links unless the rules allow; disclose your affiliation; promotion only in designated threads ([r/smallbusiness](https://lr.in.psf.lt/r/smallbusiness/comments/1bn1bpy/promote_your_business_week_of_march_25_2024)). AI engines cite Reddit heavily, but spam gets banned. Current sidebar rules **[unverified]**. |
| YouTube walkthroughs (n8n, Twilio, ServiceM8 AI receptionist demos) | Video | Free | YouTube is #2 overall and top for AI Overviews and Gemini ([Peec](https://docs.peec.ai/research/youtube-in-ai-search)) |
| Trades podcasts: The Site Shed, The Profitable Tradie, Jimmy Talks Construction, Toolbox for the Trades | Podcast | Free | Guest pitch with a specific tradie data point ([search results](https://podcasts.apple.com/podcast/id1079948635)) |
| AIRAH *Ecolibrium* | Trade journal | Peer-reviewed technical papers only ([AIRAH](https://airah.org.au/EcoLibrium)) | Long shot. Master Electricians has no contributor route found; the US NECA magazine refuses contributed articles. |
| Business News WA, Startup News WA list, StartupWA Navigator, Dealroom WA | WA ecosystem | Free form for Startup News WA ([link](https://startupnews.com.au/wa-startups-tech-businesses/)) | Business News WA's Data & Insights is a paid subscription, not a listing |
| GitHub (public workflow repos), Medium/Substack syndication, Product Hunt (free tools) | Community | Free | Medium is in Peec's top 10 |
| Whirlpool forums | Forum | Free | Disclose your commercial interest; its rules aren't published in what I found |

**Dead or skip:**
- **Oneflare:** closed 30 June 2026 ([Airtasker](https://support.airtasker.com/hc/en-au/articles/59294413002393-Oneflare-has-retired-here-s-what-you-need-to-know)).
- **UpCity:** likely shut down **[unconfirmed]** ([report](https://www.searchengineprojects.com/?p=20225)).
- **HubSpot Solutions Directory:** now costs US$400/month unless you hit that in HubSpot spend (since 15 Jul 2026) ([HubSpot](https://www.hubspot.com/2026-entry-and-tiers-policy-for-hubspot-solutions-partners)). Skip it.
- **Xero advisor directory:** open only to accounting practices with a registered accountant ([Xero](https://www.xero.com/au/partner-programme)). Not eligible.
- **Vapi expert directory:** reported down.
- **Not verified at all:** Bark, ServiceSeeking, Sortlist, TechBehemoths, ProductReview.com.au, CCIWA, Kochie's Business Builders, Flying Solo, Pipedrive, GoHighLevel, simPRO, Tradify, OpenAI/Anthropic partner showcases.

## 5. Link-earning plays

| Play | Effort | Realistic yield | Notes |
|---|---|---|---|
| Original data story, e.g. a survey of AU trades on missed calls or after-hours enquiries | High (4–6 wks) | Benchmark: 42 referring domains per campaign average ([Digitaloft, undated](https://digitaloft.co.uk/insights/digital-pr-link-building-statistics)). A new brand should plan for 5–15. | Best fit for AI (earned media, quotable stats). Must use real data; no invented numbers. |
| Expert-quote platforms | Low, ongoing | ~1–3 placements/month **[estimate]** | Builds entity mentions |
| Free tools as link magnets (ROI calculator, readiness quiz) | Done; needs outreach | Low–Med | Add a published methodology page and pitch to resource pages, chambers, councils |
| Integration tutorials and templates (n8n/Make + ServiceM8, Xero, Twilio) | Medium | Steady links from template galleries and communities | Also qualifies you for partner directories |
| Vendor testimonials and case studies (Retell, Make, Zapier partner stories) | Low–Med | 1–3 high-authority links | Make publishes partner success stories ([Apr 2026](https://www.make.com/en/success-stories/five-make-partners-turn-integration-challenges-into-growth-engine)) |
| Podcast guesting | Medium | 1 link + transcript mention per episode | Transcripts get indexed |
| Unlinked-mention reclamation | Low | Small but quick | Once mentions exist |
| Local sponsorship (Perth trade events, chamber) | Low–Med | 1–2 local links | Only if genuine |

## 6. Google specifics

- **Ranking a .dev domain in Australia:** Google removed country targeting in Search Console in 2022 ([Google](https://support.google.com/webmasters/answer/12474899)), and ignores geo meta tags. Remaining signals: hreflang `en-AU` (plus `x-default`), AUD pricing, Australian spelling, `areaServed` in schema, Australian links and mentions, and GBP if eligible. Bing still offers geo-targeting in Bing Webmaster Tools.
- **E-E-A-T:**
  - A real founder page with credentials, a Person schema with `sameAs` links, and bylines.
  - Case studies with named clients only where they consent.
  - Google now warns against fabricated authors and AI headshots, and calls manual fact-checking of AI content "critical" (guidance updated about 1 Oct 2026, [SER](https://seroundtable.com/google-updates-ai-content-guidelines-factcheck-review-42217.html)).
  - AI-assisted content isn't penalised in itself.
- **Spam policies that apply here:**
  - Scaled content abuse (spam updates in Aug and Sep 2026 targeted it).
  - Biased "best-of" listicles aimed at AI answers (May 2026).
  - Site reputation policy, renamed with EEA enforcement changes on 28 Aug 2026 ([Google](https://developers.google.com/search/blog/2026/08/update-site-reputation-policy)).
  - Expired-domain abuse: don't buy old domains.
- **Industry, integration and location pages:**
  - Build each page only when you have unique substance: a real workflow, pricing range, case study and FAQ for that trade or tool.
  - Use one Perth/WA page, not one per suburb.
  - Never publish a "best AI agencies" list that ranks yourself first.
- **Refreshing the 36 existing posts:**
  - Make substantive edits, then update `dateModified`, the visible "Updated" date and sitemap `lastmod`.
  - Keep the original publish date.
  - Keep slugs where you can. If one changes, use a 301 redirect, update internal links and ping IndexNow.
  - Merge thin posts with 301s.
  - Don't re-date posts without real changes (one of the problems Ray flagged, Feb 2026).
- **Topic clusters:** Build pillars (AI receptionist for trades and clinics; AI automation cost in Australia; CRM/Xero automation; AI audit) with posts, tools and case studies linking to each pillar and to its service page.

## 7. Measurement

- **GA4:**
  - GA4 added a native "AI Assistant" channel on 14 May 2026; Google names ChatGPT, Gemini and Claude as examples ([SEJ](https://www.searchenginejournal.com/google-analytics-adds-ai-assistant-as-default-channel-group/574974/)). Perplexity and Copilot coverage is uncertain.
  - Add a custom channel with an anchored regex: `chatgpt\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai|chat\.openai\.com`. Don't match bare google.com.
  - Visits from AI mobile apps often land in Direct.
- **Search Console:** A "Generative AI" report launched 3 Jun 2026 and reached all sites by 31 Aug ([Google](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports)). It shows **impressions only**, by page, country, device and date, with AI Overviews and AI Mode combined, no query data, and data from 18 May 2026.
- **Bing Webmaster Tools:** AI Performance report (public preview 10 Feb 2026, [Bing](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview)). It shows Copilot and Bing AI citations, cited pages and the queries that triggered them; intent, topic and citation-share were added in June 2026. It has no click data and doesn't cover ChatGPT.
- **Cheap tracking:**
  - Manual panel: 25 prompts (Perth, trades, cost, clinics) run monthly in each engine, logged in a sheet.
  - Paid tools: Otterly from about US$29/mo; Peec US$95/mo for 50 prompts; Semrush AI toolkit US$99/mo; Profound US$499+ ([pricing roundup](https://dev.to/saaswithalex/best-ai-search-tracking-tools-2026-pricing-and-tradeoffs-b1o)) **[prices change often]**.
- **90-day leading indicators:**
  - Pages indexed in Google and Bing.
  - Bing AI citations above 0.
  - Search Console generative-AI impressions.
  - Branded search volume.
  - Number of third-party mentions (directories, partner pages, lists).
  - LinkedIn post impressions.
  - AI Assistant sessions in GA4.
  - Monthly mention rate across the prompt panel.
  - Calls booked from organic and AI sources.

## 8. Top 12 recommendations in priority order

1. Confirm whether the business has an ABN and an Australian address; it decides access to GBP, the NAIC directory and the citation sites.
2. Allow all AI crawlers in robots.txt, check Vercel's firewall isn't blocking them, and keep all content server-rendered.
3. Set up Bing Webmaster Tools with sitemap import, IndexNow on deploy, and Bing Places.
4. Fill out a full LinkedIn company page and founder profile, and post weekly. Use identical `sameAs` links everywhere.
5. Add Organization/ProfessionalService, Person and Article schema with `dateModified`, plus hreflang `en-AU` and AUD.
6. Publish a transparent "AI automation cost in Australia" page using your real prices and ranges. It's citable and satisfies listicle scoring criteria.
7. Create profiles on Clutch, GoodFirms, DesignRush, Crunchbase, G2 and Apple Business, and request 3–5 verified client reviews.
8. Apply to the Make, Zapier and Retell or Synthflow partner programmes, and publish n8n templates.
9. Pitch the existing Australian listicles (That's Heaps, Workvolve and others) with evidence.
10. Refresh the 36 posts by cluster with honest updated dates; merge thin ones.
11. Run an original data study (tradie missed-call survey) by month 2, and pitch it through SmartCompany, Dynamic Business and SourceBottle.
12. Build a Reddit/YouTube habit (helpful answers, demo videos), track the 25-prompt panel monthly, and review the Bing and GSC AI reports.

## 9. Gaps and low-confidence items

- **ChatGPT's index mix:** it runs its own index, but how much it draws from Bing or Google is unsettled.
- **Claude using Brave:** inferred from Anthropic's subprocessor list and testing, not stated by Anthropic.
- **Most citation shares are vendor data** (Profound, Peec, Semrush, 5W, Tinuiti); figures conflict and are mostly US-based. No Australia-specific citation study found.
- **Copilot domain-level citation data:** none found.
- **Unverified directories:** TechBehemoths, Sortlist, Bark, ServiceSeeking, Hotfrog, StartLocal, ProductReview.com.au, True Local's current status, CCIWA, Kochie's Business Builders, Flying Solo, and Pipedrive, GoHighLevel, simPRO, Tradify, OpenAI/Anthropic partner programmes.
- **GBP for a remote business:** the eligibility judgement is my reading of Google's rules, not a Google ruling.
- **NAIC AI Directory:** reopening date unknown.
- **Link-yield estimates for a new brand:** my own estimates.
- **Subreddit and Whirlpool rules:** current text not confirmed.
