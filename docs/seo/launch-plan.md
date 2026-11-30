# bajwaa.dev SEO and AI search launch plan

Prepared 30 November 2026. Owner: Shahzaib Bajwa. Project manager: Claude Code.

Goal: make bajwaa.dev the inbound funnel for Australian businesses. That means ranking in Google for Australian commercial searches and being named by AI assistants (ChatGPT, Google AI Overviews and AI Mode, Gemini, Perplexity, Claude, Copilot) when an Australian owner asks who can fix their admin, calls or CRM.

Supporting documents:
- Research: `docs/seo/research/` (three specialist reports, 29 November 2026)
- Writing rules: `docs/seo/writing-style-guide.md`
- Earlier work this plan builds on: `keyword-map.md`, `offpage-plan.md`, `rank-check-2026-11-20.md`, `gsc-baseline-2026-11-20.md`

## 1. Where we start (Search Console, 28 days to 27 November 2026, Australia)

| Measure | Value |
| --- | --- |
| Clicks | 0 |
| Impressions | 208 |
| Average position | 40.3 |
| Indexed pages | 44 (30 not indexed) |
| External links | 14, all from linkedin.com to the home page. One referring domain. |

Top Australian queries: hubspot xero integration (23 impressions, position 26), ai automation perth (23, position 66), ai consulting perth (14, position 65), xero hubspot integration (9, position 35), business process automation perth (9, position 63), ai consultant perth (9, position 64), ai services perth (9), ai agency perth (5).

Two things stand out. Google is already testing the site for Perth and HubSpot plus Xero searches, so the topics are right and authority is the gap. And conversational searches are arriving ("we need to integrate xero with hubspot, who can build this in australia?"), which is how people ask AI assistants.

Site audit findings:
- Card hover underlines every word. Cause: one global rule, `.agency a:hover`, in `src/app/agency.css` outranks the card rules.
- 16 places label work as "anonymised".
- 125 em dashes and 124 en dashes in site copy.
- The featured item on /work is a US sales case study. The Australian trades and clinic work sits below it.
- 36 blog posts. Most of the older ones are US flavoured, call readers "operators", and name US tools (Housecall Pro, Jobber) where Australians use ServiceM8, simPRO, AroFlo and Tradify.
- Seven industry demos exist (air conditioning, plumbing, construction, renovation, law, clinic, consulting) but are set to noindex and no indexable industry page points to them.
- No pages for industries, software integrations, pricing or the AI receptionist topic, which is the largest search cluster in this niche.
- Blog posts cannot show an updated date, and `dateModified` always equals the publish date.
- Founder profiles are inconsistent: two LinkedIn URLs, two GitHub accounts, two spellings of the name.
- Analytics is Vercel Web Analytics only. No Bing Webmaster Tools, no IndexNow, no view of AI assistant referrals.

## 2. The team

| Role | Who | Job |
| --- | --- | --- |
| Project manager | Claude Code (main session) | Plan, briefs, code changes to shared files, quality gate, deploys, Search Console |
| Researcher A | Agent | Australian industries, software stacks, pain points, the air conditioning dollar model |
| Researcher B | Agent | Australian search demand, who ranks, competitor teardown, content gaps, question bank |
| SEO specialist | Agent | How AI engines pick sources, technical checklist, off-site source list, measurement |
| Council chair | Agent | Challenges this plan against the three reports before the heavy work starts |
| Creative writers 1 to 3 | Agents | Rewrite the blog for Australia in three batches |
| Creative writers 4 to 6 | Agents | New industry pages, integration pages, new guides and pricing copy |
| Copy editor | Agent | Remove dashes and machine-sounding copy from every page and component |
| Front-end developer | Agent | Templates for the new pages, blog dates, redirects, the copy lint |
| Quality editor | Agent | Final read of all new and rewritten copy against the style guide |

## 3. Council decisions

Where the specialists disagreed, or where research ran into the owner's standing rules, this is what we decided.

| Question | Decision | Why |
| --- | --- | --- |
| Google Business Profile | Not now | Researcher B recommended it. Google only allows it if customers visit you or you travel to them, and virtual offices are banned. Revisit only if the owner confirms in-person client work in Perth. |
| City pages for every capital | No. One Perth page, made stronger | Competitors run 8 to 35 city pages. Google's scaled content policy targets exactly this, and we have no presence to back them. |
| A "best AI agencies in Perth" list ranking ourselves | No | Google's May 2026 spam policy names self-serving listicles, and sites lost 29 to 49 percent visibility. We pitch for inclusion in other people's lists instead. |
| Industry pages | Yes, four to start | Only where we have a real case study or demo behind the page: air conditioning, plumbing, builders, clinics. |
| Integration pages | Yes, four to start | Least contested by agencies. ServiceM8, simPRO, Xero, Cliniko. Every vendor claim checked against the vendor's page. |
| llms.txt | Skip | 97 percent of these files get zero requests and Google says it neither helps nor harms. |
| Schema for AI citations | Keep what we have, add dates | No evidence schema lifts AI citations. Visible text does. We keep schema for Google and entity clarity. |
| Dollar figures in the air conditioning example | Worked example with sources and stated assumptions, labelled as such | The client has not shared figures. We never invent client results. The low case, where the system does not pay for itself, is shown. |
| Missed-call statistics | Australian sources first, US data labelled | No Australian missed-call measurement exists. Vendor claims such as "62% of calls missed" are not used. |
| Thin and duplicate posts | Merge three, rewrite the rest | Three near-duplicates fold into stronger posts with 301 redirects. |
| Dates on rewritten posts | Keep the publish date, add a visible updated date | Re-dating without real change is a known risk. These are real rewrites. |

## 4. Workstreams

### A. Site fixes
1. Hover: underline only plain text links. Cards keep the border change and lose the underline.
2. Remove every "anonymised" label. Keep one plain note that figures are client-reported.
3. Remove all em and en dashes from site copy. Add `npm run check:copy` so they cannot come back.
4. Blog: `updated` field, visible updated date, correct `dateModified`, author links to About.
5. `hreflang` en-AU on every page. Sitemap `lastmod` from real dates.
6. Redirects for the three merged posts.
7. Bing Webmaster Tools and IndexNow (needs the owner's Microsoft sign-in for the first step).

### B. Work section
1. Order: air conditioning, construction, clinic first. The US sales work moves below.
2. Featured item: the air conditioning owner who cannot answer every call. The real build, plus a worked dollar example in three scenarios with sources.
3. A missed-call calculator so an owner can put in their own numbers.
4. Home page shows the three Australian trades and clinic studies.

### C. Blog rewrite
All posts rewritten for Australian owners under the style guide. See section 6 for the post-by-post map.

### D. New pages
See the URL map in section 5. Each page is built only with real substance: the workflow, the software, the price range, the honest limits, sources.

### E. Off-site: links and the places AI reads
See section 7. Nothing is submitted without the owner. Accounts and passwords are his.

### F. AI search
1. Crawlers: `robots.txt` already allows all. Confirm Vercel is not challenging AI crawlers.
2. Answer-first copy: every page opens with a direct answer. Statistics carry sources. Updated dates are visible.
3. All content is server-rendered, including an explainer and method under each tool.
4. Third-party mentions matter most (correlation 0.66 with AI visibility, against 0.22 for backlinks). That is workstream E.
5. LinkedIn, YouTube and Reddit are the most cited domains across engines. The owner posts weekly on LinkedIn and records short build walkthroughs.

### G. Funnel gaps found
| Gap | Fix | Status |
| --- | --- | --- |
| A tradie searching for help with missed calls lands on generic pages | Industry pages and the AI receptionist page, each with matching proof and one call to action | This release |
| Proof shown first is US sales work | Reorder the work section | This release |
| No price page | /pricing plus the cost guide | This release |
| No low-effort first step for someone not ready to book | Missed-call calculator | This release |
| The only way to enquire is a long form asking for three time windows | Offer a short "call me back" option with name, mobile and one line | Recommend. Changes the lead pipeline, so the owner decides. |
| No acknowledgement by SMS or email within minutes | Send an instant acknowledgement. We sell speed to lead and should show it. | Recommend |
| No phone number or live demo line | A demo number that answers with the AI receptionist is the strongest proof for trades | Recommend |
| No reviews or named testimonials | Ask each finished client once for a Clutch review | Owner |
| Legacy pages priced in USD (/services/websites, /ai-implementation-os) | Decide: rewrite in AUD, or noindex | Owner decides |

### H. Measurement
- Search Console weekly: Australian impressions, position for the Perth and integration clusters, indexed pages, the generative AI report.
- Bing Webmaster Tools: AI Performance report for Copilot citations.
- A 25-prompt panel run monthly in ChatGPT, Gemini, Perplexity and Copilot. Record mention, cited source, errors.
- Analytics: add an AI assistant channel (chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai).
- Count of third-party mentions and referring domains.
- Discovery calls booked, by landing page.

## 5. URL map

Writers link only to these.

Existing:
`/` · `/ai-implementation` · `/ai-operations-audit` · `/how-it-works` · `/work` · `/work/hvac-enquiry-response-system` · `/work/construction-crm` · `/work/clinic-call-tracking-crm` · `/work/ai-lead-research-pipeline` · `/work/outbound-automation-crm-sync` · `/work/salesforce-crm-hygiene-agent` · `/solutions/crm-automation` · `/solutions/business-process-automation` · `/ai-implementation-perth` · `/about` · `/contact#book` · `/blog` · `/tools/roi-calculator` · `/tools/readiness-quiz`

New in this release (council amendment, 30 Nov: wave 1 ships the pages below except those marked HELD; writers must not link to HELD URLs):

| URL | Page | Main search intent |
| --- | --- | --- |
| `/solutions/ai-receptionist` | AI receptionist and missed-call response, set up for your tools | ai receptionist australia, ai phone answering, ai receptionist for tradies |
| `/industries` | Industries we work with | hub |
| `/industries/air-conditioning` | AI for air conditioning and HVAC businesses | ai for hvac business australia, air conditioning missed calls |
| `/industries/plumbing` HELD | AI for plumbing businesses | ai for plumbers, after-hours plumbing enquiries |
| `/industries/builders` | AI for builders and renovators | ai for builders, construction crm automation |
| `/industries/clinics` | AI for clinics and allied health | cliniko automation, clinic call follow-up |
| `/integrations` | Software we connect | hub |
| `/integrations/servicem8` | ServiceM8 automation and AI | servicem8 ai, servicem8 automation, servicem8 xero |
| `/integrations/simpro` HELD | simPRO automation and AI | simpro ai, simpro xero automation |
| `/integrations/xero` HELD | Xero automation for service businesses | xero automation, job software to xero |
| `/integrations/cliniko` HELD | Cliniko automation and AI | cliniko automation, cliniko integration |
| `/pricing` | Pricing | ai automation pricing australia |
| `/tools/missed-call-calculator` | Missed-call cost calculator | missed call cost calculator |
| `/blog/ai-receptionist-cost-australia` | AI receptionist vs a receptionist vs an answering service: 2026 costs | ai receptionist cost australia |
| `/blog/ai-call-recording-laws-australia` | Is it legal to record calls with an AI receptionist? State by state | is ai call recording legal australia |
| `/blog/privacy-act-automated-decisions-small-business` | Automated decisions and the Privacy Act: a small business checklist | privacy act ai small business, 10 December 2026 changes |

## 6. Blog map

Action key: **R** rewrite for Australia, **E** expand a thin post, **L** light edit (already Australian), **M** merge into another post and redirect.

### Batch 1: trades, costs and return (writer 1)
| Post slug | Action | Australian angle |
| --- | --- | --- |
| ai-automation-stack-local-service-businesses-2026 | R, absorbs ai-automation-stack-operators-2025 | The stack for Australian service businesses: ServiceM8, simPRO, AroFlo or Tradify, Xero or MYOB, phone and SMS |
| ai-automation-stack-operators-2025 | M | Redirect to the post above |
| missed-call-text-back-systems-home-services | R | Missed-call text-back for Australian trades. SMS sender ID rules, landline limits, links to the air conditioning case study and calculator |
| speed-to-lead-2026-service-businesses | R | Why slow replies lose jobs. Australian construction figure (45 percent lost work through slow response), US call data labelled |
| ai-lead-response-service-businesses-10-day-build | R | What a lead response build looks like for an Australian service business, day by day |
| ai-booking-workflow-n8n-twilio-google-calendar | R | Booking by SMS with n8n and Twilio in Australia. Australian numbers, costs, Spam Act consent |
| ai-implementation-cost-australia | E | The 2026 price guide: audit, build, running costs, how published Australian agency prices compare |
| ai-workflow-roi-calculator-how-to-measure-automation | R | Measuring return in AUD. Award wage as the cost of time. Links to the calculator |
| hubspot-xero-integration-guide | L plus strengthen | Top Australian query. Add what the native sync cannot do, and the questions people type |
| automated-weekly-report-system-make-notion | R | A weekly report from Xero and job software without the manual work |
| how-to-audit-your-workflow-for-ai-automation | R | How an owner audits one workflow before paying anyone |
| ai-operations-audit-checklist-australia | E | The checklist, expanded, with what to bring to an audit |

### Batch 2: tools and platforms (writer 2)
| Post slug | Action | Australian angle |
| --- | --- | --- |
| n8n-vs-make-vs-zapier-australia | L, absorbs the 2025 comparison | AUD pricing, Australian hosting, Xero and MYOB connector depth |
| n8n-vs-make-vs-zapier-ai-automation-2025 | M | Redirect to the post above |
| best-no-code-ai-tools-for-operators-2026 | R | No-code AI tools worth paying for in an Australian small business |
| how-to-use-gpt4o-in-make-com-guide | R | Using OpenAI models in Make, updated for late 2026, with AUD cost and data location notes. Highest impression post, keep the slug |
| how-to-build-an-ai-workflow-without-coding | R | A first workflow an Australian office can build without a developer |
| ai-stack-selection-guide | R | Choosing tools when you already run Xero, MYOB or a job management system |
| ai-lead-research-system-make-openai | R | Lead research for Australian B2B teams, within the Spam Act |
| clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach | R | Which data tool has usable Australian coverage, and the consent rules |
| automate-sales-outreach-ai-playbook | R | Outbound that stays legal in Australia: consent, identification, unsubscribe |
| ai-automation-for-sales-professionals-a-practical-guide | R | AI for small Australian sales teams, practical uses only |
| building-internal-ai-tools | R | When a small team should build an internal tool, and when to buy |
| reduce-manual-crm-updates | E | Cutting manual CRM updates in HubSpot, Pipedrive or Salesforce |

### Batch 3: concepts and getting started (writer 3)
| Post slug | Action | Australian angle |
| --- | --- | --- |
| why-ai-automations-fail | R, absorbs the mindset post | Why automations fail in small businesses, from real builds |
| why-operators-fail-ai-automation-mindset | M | Redirect to the post above |
| what-is-agentic-ai-operators-explained | R | Agentic AI in plain English for Australian owners, with the privacy rules that apply |
| prompt-engineering-vs-ai-systems-operators | R | Prompts versus systems: what a business actually needs |
| manual-tasks-to-autonomous-systems | R | Moving one task from manual to automated, step by step |
| designing-ai-workflows-that-actually-ship | R | Designing a workflow that survives real use |
| ai-productivity-systems-for-small-teams | R | AI for a team of 5 to 20: reports, handovers, internal answers |
| ai-workflows-replace-hiring-roles | R | Five admin jobs AI can take off your team. No "replace staff" framing |
| business-process-automation-vs-ai-agents | E | Rules, AI or agents: choosing for an Australian small business |
| ai-use-cases-small-business-australia | L | Already Australian. Remove dashes, tighten, add sources |
| train-your-team-to-use-ai | L | Already Australian. Add free Australian training options |
| ai-for-wa-small-businesses | L | Update grant and program status for late 2026 |

Result: 36 posts become 33, plus three new guides.

## 7. Off-site: the places Google and AI assistants read

Baseline: one referring domain. This is the largest gap and the slowest to close. Research finding: brand mentions on other sites correlate with AI visibility three times more strongly than backlinks.

Rules that stay: no bought links, no fake address, no fake reviews, no Google Business Profile for a remote business.

### Tier 1: first two weeks
| Source | Cost | Needs | How |
| --- | --- | --- | --- |
| Bing Webmaster Tools, IndexNow | Free | Microsoft sign-in | Import from Search Console. Feeds Copilot. |
| LinkedIn company page, aligned founder profile, weekly posts | Free | Owner | The most cited professional source in ChatGPT and AI Mode |
| One canonical profile per platform, linked both ways (`sameAs`) | Free | Owner to choose | Fixes the split identity |
| Clutch profile (AI consulting, Australia) | Free | Business details, later three client reviews | Ranks for "AI companies Australia" |
| GoodFirms, DesignRush profiles | Free | Editorial review | Free listing only, never paid placement |
| Crunchbase, Apple Business | Free | None | Entity corroboration |
| Make Solution Partner, Zapier Solution Partner | Free | Training and a test build | Strong, relevant directory links |
| Retell or Synthflow solution partner | Free | Certification | Relevant for AI receptionist searches |
| SourceBottle, Featured, Qwoted alerts | Free tiers | None | Three to five expert pitches a week |

### Tier 2: first two months
| Source | Cost | Needs | How |
| --- | --- | --- | --- |
| Australian "best AI agency" lists (That's Heaps, Workvolve, Cipher Projects Perth guide and others) | Free | Public pricing page and case studies | Send a factual inclusion request. Never pay. |
| National AI Centre AI Directory (.gov.au) | Free | ABN | Registrations paused. Check monthly. |
| n8n creator templates | Free | None | Publish two or three real workflow templates |
| ServiceM8 partner directory | Free | Active ServiceM8 clients | Only once we are onboarding ServiceM8 customers |
| Dynamic Business, SmartCompany, Startup News WA | Free | Original piece | Practical article, exclusive, no press release |
| Trades podcasts (The Site Shed, The Profitable Tradie, Toolbox for the Trades) | Free | A specific story | Guest pitch built on the missed-call numbers |
| Referral partners: WA bookkeepers, accountants, IT providers | Free | Spam Act compliant outreach | They hold the client relationships |

### Tier 3: ongoing
- An original data piece: what missed calls cost Australian trades, built on the calculator and a short survey. Pitched through SourceBottle and to trade media.
- YouTube: six short build walkthroughs, embedded on the matching pages.
- Reddit (r/AusSmallBusiness, r/smallbusiness, r/n8n): answer questions, disclose the affiliation, link only where rules allow.
- GitHub: public workflow templates under one account.
- Ask every finished client once for a Clutch review. No incentive.

## 8. What needs the owner

1. **ABN and base.** Is there an ABN, and which city is the business run from? It decides the government directory, Clutch verification and what profiles can say.
2. **Canonical profiles.** Which LinkedIn and which GitHub are the real ones? The site links to two of each.
3. **Accounts.** Creating profiles (Bing, LinkedIn company page, Clutch, Crunchbase, partner programs) needs your sign-in. We prepare every field so each takes minutes.
4. **Real figures.** If the air conditioning client will share numbers (missed calls a week, jobs recovered), they replace the worked example.
5. **Funnel changes.** Short call-back form, instant acknowledgement, demo phone line: yes or no.
6. **Legacy pages in USD.** Rewrite in AUD or noindex.
7. **treg and AgentGrown.** Re-authorise treg and add bajwaa.dev to AgentGrown for Australian keyword volumes and AI visibility tracking.

## 9. Ninety days

| When | What |
| --- | --- |
| Week 1 | Site fixes, work section, blog rewrite, new pages live. Indexing requested for the priority pages (about ten a day). |
| Weeks 1 to 2 | Tier 1 off-site. Bing and IndexNow. LinkedIn cadence starts. Prompt panel baseline. |
| Weeks 3 to 8 | Tier 2. List inclusion requests, partner programs, first contributed article, n8n templates, partner outreach. |
| Weeks 6 to 10 | The missed-call data piece and its pitch. First YouTube walkthroughs. |
| Day 30, 60, 90 | Review: Australian impressions and positions, AI citations, referring domains, calls booked. Add industry or integration pages only where data shows demand. |

Honest expectation: content and fixes move positions from the 60s toward page two within weeks. Page one for Perth commercial terms needs the off-site work and usually takes months. Nobody can promise a position.

## 10. Checks before every deploy

1. `npm run check:copy` passes (no dashes, no banned phrases in posts).
2. `npx tsc --noEmit` and `npm run lint` pass.
3. `npm run build` passes.
4. Preview: hover every card type, open each new page, check the work section and one rewritten post on mobile width.
5. After deploy: live URLs return 200 with self canonicals, sitemap lists the new pages, redirects resolve.
6. Search Console: resubmit the sitemap, request indexing for the priority pages, log it in `gsc-baseline-2026-11-20.md`.

## 11. Council amendments adopted (30 November 2026)
1. The three Australian case studies are real client work (owner confirmed 21 Nov 2026); figures stay unpublished until the client shares them.
2. The air conditioning numbers are a separately boxed worked example: two columns (cautious, as good as a person answering), leading with profit after running cost, ceiling caveat, no high case.
3. Wave 1 pages: /pricing, /solutions/ai-receptionist, /industries/air-conditioning, /tools/missed-call-calculator, /blog/ai-receptionist-cost-australia, /blog/ai-call-recording-laws-australia (WA first), /integrations/servicem8, /industries/builders, /industries/clinics, /blog/privacy-act-automated-decisions-small-business. Held: plumbing, simPRO, Xero, Cliniko pages.
4. Perth page rebuild and a HubSpot and Xero section on /solutions/crm-automation are added to wave 1.
5. Updated dates only on substantive rewrites. Tutorials keep the stack they were built on.
6. Industry pages never link to the /demos concept sites.
7. Owner signs off legal guides and vendor claims before they go live.
8. Funnel: short call-back form with mobile and instant acknowledgement is the first funnel fix (owner decision). GA4 or drop the AI channel metric.
