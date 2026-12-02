# Australian market and search demand, round 3 (3 December 2026)

Prepared 3 December 2026 by the market and search-demand researcher. This builds on `2026-12-keyword-demand-by-city.md`, `2026-12-competitor-analysis.md`, `2026-11-29-au-demand-industries-hvac-model.md`, `2026-11-29-au-search-trends-serps-competitors.md`, `round-2-plan.md` and `keyword-map.md`. Nothing from those files is repeated unless it is needed to read a new finding.

## Read first: the 10 most useful findings for winning Australian SME enquiries

1. **Call-answering demand peaks in October and November, before the Christmas shutdown, and is high right now.** "phone answering service" (same number as "telephone answering service") hit 880 searches in October 2026 against 170 in May. "virtual receptionist" hit 1,000, "ai receptionist" 2,400 and "ai receptionist australia" 1,300 in October 2026. "answering service" plus Sydney, Melbourne or Brisbane ran at 50 to 70 in November 2025 and about 10 in every other month. A Christmas and January after-hours call cover offer, published in the next two weeks, matches the one seasonal spike in this market. (Google Ads AU via DataForSEO, 1 Dec 2026 pull; section 2.)
2. **The AI receptionist product market is crowded and cheap, so sell set-up and integration, not a product.** One comparison site lists 55 AI phone answering vendors, 47 with AUD prices, starting at A$19 a month; ServiceM8's own Phone Agent is estimated at A$49 for 100 calls (aistaff.au, fetched 3 Dec 2026). Cliniko's app directory lists about ten AI receptionists. Human answering starts at A$22 a month minimum (Vodafone Business Answering). bajwaa.dev wins where the call has to land correctly in ServiceM8, simPRO, Cliniko or Xero.
3. **Every major trades and accounting platform shipped its own AI in 2026, and owners now search "[tool] ai".** simPRO Group launched Lightning (13 May), RAIN (July) and the JustDo admin agent across simPRO, AroFlo and BigChange (12 Nov). MYOB launched AI BAS and Smart Invoice Reminders (1 Mar, widened to employers in September). Xero added the XeroForce month-end agent (19 Aug). Autocomplete now offers "servicem8 ai receptionist", "simpro ai receptionist", "halaxy ai receptionist", "cliniko ai scribe", "xero jax overdue invoices" and "myob ai bas". Short "what [tool]'s AI does, and what still needs building" pages are the bridge from these searches to an enquiry.
4. **Job software searches drop in December and peak in March.** "job management software" fell to 170 in December 2025 and hit 720 in March 2026. "simpro" fell from 9,900 to 6,600 in December and rose to 12,100 in March; "servicem8" and "cliniko" both hit 27,100 in March. Publish the software comparison and switching content in January.
5. **Problem-led searches are real but small and unmeasured; the result pages are weak.** Autocomplete returns "quote follow up email template", "quote follow up automation", "quote follow up system", "invoice chasing software", "overdue invoice reminder xero", "tradie admin services" and "admin support for tradies" with `gl=au`. The pages that rank are US vendor templates (Jobber, Housecall Pro), Xero App Store listings and VA agencies. No Australian page ties a template to an automation inside ServiceM8, Tradify or Xero.
6. **The Privacy Act automated decision-making rule starts in 7 days (10 December 2026) and AI engines cite two small competitors, not bajwaa.dev.** Searches for "automated decision making privacy act" reached 320 in October 2026. In the team's 2 December AI visibility run, answers cited basicsolutions.com.au and responsibleaiaustralia.com.au; bajwaa.dev's existing post was not cited.
7. **Branded SMS is now regulated, which affects every missed-call text-back build.** Since 1 July 2026, SMS sent under a business name that is not on the ACMA SMS Sender ID Register shows as "Unverified" (ACMA, June 2026). Missed-call text-back pages and builds should say how this is handled.
8. **Adoption numbers disagree widely; quote the source every time.** Figures in the last seven months range from 12 percent of all businesses (ABS, 25 Jun 2026) and 25 percent of SMEs (Tech Council of Australia with Google, 22 Oct 2026) to 40 to 44 percent (NAB, NAIC) and 69 percent "regular use" (QuickBooks, May 2026). Privacy is the top barrier in two separate surveys (39 percent each).
9. **Very few grants are open this summer.** Digital Solutions Round 3 (free or subsidised advice, AI listed as a topic) is running. SA's AI Capability Pilot intake is full. WA Growth Grants round 2 is funded (A$1.4m) with no date. Queensland's CSIRO Innovate to Grow closed 20 September. Grant searches peak February to May (Google Trends), so refresh the grants content in February, not now.
10. **New competitors since 1 December are trade-specific product companies, not agencies.** LeadAI (Melbourne, "AI staff" for 25 trades, A$3,800 a year plus GST, 244 guides) was cited in 4 of 25 prompts in the team's AI visibility run. Also new: aistaff.au (comparison site), Trade Magnet (ServiceM8 certified partner, Melbourne), OP Digital (Perth, AI receptionist from A$647 a month), Basic Solutions (Gold Coast), Codingclave (India, 22 Australian city pages, builds from A$1,950 excluding GST) and Chime Labs (A$900k pre-seed for a tradie AI receptionist).

**Two seasonal assumptions did not hold.** EOFY searches do not start until May (Trends: "eofy" averages 1 to 2 from December to March, 29 in May, 81 in June). "emergency plumber" and "emergency electrician" peak in July and August, not summer. Summer is an air-conditioning story: "aircon service" averages 61 in December and 64 in January against 18 in April.

---

## 0. Method, sources and what failed

| Source | Result | Cost |
|---|---|---|
| Google autocomplete (`suggestqueries.google.com`, `client=firefox&gl=au&hl=en-AU`) | 264 seed queries, fetched 3 Dec 2026. Used for new keyword discovery and question searches. Partly localised: US and UK suggestions leak in, as noted in the 1 Dec file. | Free |
| Google Trends public endpoints, `geo=AU`, 5 years weekly to 30 Nov 2026 | 9 comparison groups returned; 4 groups hit HTTP 429 at first and 1 (aircon) succeeded on the third try. Month-of-year averages use December 2023 to November 2026. | Free |
| Google Ads AU volumes via DataForSEO, from the 1 Dec 2026 Apify pull (`automation-lab/bulk-keyword-metrics-checker`, location 2036) | 886 keywords were pulled on 1 Dec, but the 1 Dec report printed only about 90. I re-read the raw dataset. 114 of my 477 new candidate keywords were in it; the other 363 have **no measured volume** and are marked "unknown". | Already paid on 1 Dec |
| Apify, new runs (keyword volume and google.com.au SERP) | **Failed.** First call refused (5 concurrent runs in use by teammates). Two runs were rejected by the actor before charging. The final call returned "You've used the $5.00 of monthly usage included in the Free plan". | **US$0.00 spent by me** |
| treg (DataForSEO, SERP) | **Failed**: "not signed in, or this token is invalid or expired". | US$0 |
| WebSearch and WebFetch | Market news, regulation, vendor pages, and approximate SERP checks. WebSearch runs from a US index, so it is not a google.com.au result. | Included |
| Team AI visibility run, 2 Dec 2026 (25 prompts x 6 engines, in the shared scratchpad) | Read only for competitor names. Not my data; the AI visibility researcher owns it. | n/a |

**Consequences.** There is no new google.com.au SERP data in this report and no AI Overview check for the new terms. Section 3 gives approximate US-index observations and a ready-to-run list of 20 terms. Volumes for 363 of the new keywords are unknown.

---

## 1. The Australian market, September to early December 2026

Items older than 90 days are included only where they are the latest available figure, and are marked "(older)".

### 1.1 SME AI adoption data

| Finding | Publisher, date | Link |
|---|---|---|
| About 25% of Australian SMEs use AI and about 5% use it broadly. Broad adoption could add A$93 billion a year; about A$136,000 a year for an average adopting SME. Biggest opportunities named: construction, hospitality, retail (quoting, rosters, ordering, payroll). Sample size not given on the page. | Tech Council of Australia report, supported by Google, Employment Hero and Deputy; Google AU blog, 22 Oct 2026 | https://blog.google/intl/en-au/company-news/ai-could-add-93-billion-to-australian-small-businesses/ |
| 5.7% of SMEs under A$5m turnover spend directly on AI (health care 7.4%). Already in the 29 Nov file; still the newest bank-data figure. | Westpac-DataX, 13 Nov 2026 | https://www.westpac.com.au/news/money-matters/2026/11/which-aussie-businesses-are-leading-the-ai-race/ |
| OpenAI-commissioned survey of 1,000+ Australian SME owners: 62% say quoting, invoicing or scheduling takes more of their week than the work; 45% of construction respondents lost work through slow response; 7 in 10 have had no formal AI training; barriers among non-users: data privacy 39%, output quality 35%, not knowing which tools 30%. CommBank launched a tradie "Business Masterclass AI" series and two free ChatGPT business seats for 60 days for eligible sole-trader and single-director customers. | Dynamic Business, 6 Sep 2026 | https://dynamicbusiness.com/news/commbank-and-openai-are-betting-ai-can-fix-the-tradie-admin-problem |
| Workforce readiness for AI scored 3.8 out of 10; 1 in 5 AI-using SMEs report transformational improvement (citing NAB). | National AI Centre blog (Lee Hickin), 24 Aug 2026 | https://www.ai.gov.au/news-and-insights/blog/building-ai-capability-through-collaboration |
| 23% of SMEs say they do not want or need AI. | NAB "Beyond the hype", Aug 2026 | https://www.nab.com.au/content/dam/nab/documents/news/beyond-the-hype-what-smes-want-from-ai.pdf |
| 40% of SMEs actively used AI in Q1 2026; a further 13% planned to. | NAB, 1 Jul 2026 (older) | https://www.nab.com.au/news/technology-ai/ai-changing-how-australian-smes-get-work-done |
| 12% of all Australian businesses used AI in 2024-25 (about 7,000 surveyed Oct 2025 to Feb 2026). Small and micro businesses about 11% (third-party summary of ABS tables). The 2026-27 survey will add more AI questions. | ABS, 25 Jun 2026 (older) | https://www.abs.gov.au/media-centre/media-releases/business-adoption-artificial-intelligence-accelerates-2024-25 |
| SME adoption 44% in February 2026. No NAIC quarterly write-up after February 2026 was found; the tracker is monthly (Fifth Quadrant, 400+ businesses a month). | National AI Centre, published 7 May, updated 3 Jun 2026 (older) | https://www.ai.gov.au/news-and-insights/blog/ai-adoption-insights-december-2025-february-2026 |
| 69% of Australian SMB owners use AI regularly (Jan 2026), up from 40% (Jul 2024); top uses data processing 38%, admin 36%, customer service 32%, bookkeeping 32%; top barrier privacy and security 39%. n=3,790 Australian owners. | QuickBooks / Intuit with University of Chicago economists, 12 May 2026 (older) | https://quickbooks.intuit.com/au/blog/news/ai-impact-report-australia-2026/ |

Not found in the window: a MYOB Business Monitor, Reckon report, CommBank small business insights report or CSIRO SME AI release dated September to November 2026.

**How to use these on the site.** The gap between "12%" (ABS, all businesses), "25%" (TCA) and "69%" (QuickBooks, regular use) is definitional. Do not pick the flattering one. A defensible line is: "Between a quarter and two-fifths of Australian SMEs use AI (TCA, Oct 2026; NAB, Jul 2026), and privacy is the most common reason others hold back (OpenAI-commissioned survey, Sep 2026; QuickBooks, May 2026)."

### 1.2 Government programs and grants

| Program | Status at 3 Dec 2026 | Eligibility and dates | Source |
|---|---|---|---|
| Australian Small Business Advisory Services, Digital Solutions Round 3 (federal) | Running. More than 265 businesses signed up in the first month. AI is one of the listed topics. Free and subsidised advice, delivered by regional providers (for example BUSY Group for WA, Qld and NT; Melbourne Innovation Centre for Vic, SA and Tas). | Small businesses; access through business.gov.au/digitalsolutions. End date not stated. | Treasury ministers, 3 Aug 2026, https://ministers.treasury.gov.au/ministers/anne-aly-2025/media-releases/small-businesses-embrace-digital-support ; program page https://business.gov.au/grants-and-programs/australian-small-business-advisory-services-digital-solutions-round-3 |
| AI Adopt Centres (federal) | Open to SMEs in National Reconstruction Fund priority sectors. No new 2026 funding found. | NRF sectors only. | https://business.gov.au/grants-and-programs/artificial-intelligence-ai-adopt-program |
| AI Capability Pilot Program (SA) | **Current intake full; waitlist.** 9 hours of tailored support plus resources, delivered by simplefy.ai. | Fewer than 20 FTE; operating in SA for more than 2 financial years. | https://business.gov.au/grants-and-programs/ai-capability-pilot-program-sa |
| Industrial AI SME Grant Program (SA, University of Adelaide AIML) | Status not verified. | SA SMEs under 200 employees and under A$20m turnover. | https://www.adelaide.edu.au/aiml/our-key-initiatives/industrial-ai-program/industrial-ai-sme-grant-program |
| Small Business Growth Grants (WA SBDC) | Round 2 planned with A$1.4m; **no opening date**. Round 1 (4 Aug to 3 Oct 2025) offered 50% matched funding up to A$10,000 for expert services. | WA business with ABN; terms for round 2 not published. | SBDC, 2026-27 budget note, https://www.smallbusiness.wa.gov.au/blog/wa-government-2026-27-budget-small-business-lens |
| Innovate to Grow: Digital Technologies and AI (Qld, CSIRO) | **Closed 20 Sep 2026.** | Qld SMEs developing digital or AI solutions (not adopters). | https://www.csiro.au/en/work-with-us/funding-programs/SME/Innovate-to-Grow/Digitech-and-AI |
| National AI Plan | Released Dec 2025. A$29.9m to set up an AI Safety Institute in 2026. Mostly coordinates existing programs. | n/a | Department of Industry, https://industry.gov.au/news/australia-launches-national-ai-plan-capture-opportunities-share-benefits-and-keep-australians-safe ; critique, SmartCompany, https://www.smartcompany.com.au/artificial-intelligence/national-ai-plan-small-business-problem/ |
| Victoria, NSW | No open AI or digital adoption grant for small business found. | Check Business Victoria and Service NSW. | WebSearch, 3 Dec 2026 |

### 1.3 Regulation that affects AI in small business

| Rule | What changed or was confirmed in the window | Source |
|---|---|---|
| **Automated decision-making transparency (APP 1.7 to 1.9)** | Starts **10 Dec 2026**. OAIC's final guidance reads broadly: software that is "substantially and directly related" to a decision, including tools that materially assist a human, can trigger disclosure; "significant" means more than trivial (OAIC example: a pricing difference of about $132 a year). Disclosures go in the existing privacy policy. Applies to APP entities, so most businesses under A$3m turnover are outside it unless an exception applies (for example health service providers). | Allens, Oct 2026, https://www.allens.com.au/insights-news/insights/2026/10/mandatory-automated-decision-making-disclosure-requirements-are-coming-key-takeaways-from-the-oaic-guidance/ ; OAIC APP 1 guidelines, https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-1-app-1-open-and-transparent-management-of-personal-information |
| **Privacy Act tranche 2** | Exposure draft "Privacy Amendment (Personal Data Protection) Bill 2026" released about 1 Sep 2026; consultation to 18 Sep. **Keeps the small business exemption** (A$3m). No introduction date or go-live date found as of 3 Dec. | CBP, 1 Sep 2026, https://www.cbp.com.au/insights/publications/privacy-amendment-(personal-data-protection)-bill-2026-exposure-draft-released-for-second-tranche-o ; HSF Kramer, Sep 2026, https://www.hsfkramer.com/insights/2026-09/the-draft-tranche-2-privacy-act-reforms-whats-there-whats-new-and-whats-missing ; MinterEllison, https://www.minterellison.com/articles/draft-tranche-2-privacy-reforms-what-they-mean-for-businesses |
| **SMS Sender ID Register (Spam Act ecosystem)** | Live from 1 Jul 2026. Branded (alphanumeric) SMS from an unregistered sender ID is relabelled "Unverified" and grouped in one thread; messages via non-participating Australian providers are blocked. Businesses register through each SMS provider and need current ABR details. | ACMA, Jun 2026, https://www.acma.gov.au/articles/2026-06/sms-sender-id-register-goes-live-help-protect-australians-scams ; ACMA, May 2026, https://www.acma.gov.au/articles/2026-05/unregistered-branded-sms-be-labelled-unverified-1-july-acma-warns |
| **AI voices in outbound calls** | ACMA treats commercial calls using pre-recorded or AI voices as telemarketing; express consent recommended; calling hours apply. No 2026 change found. Matters only for outbound AI calls, not an inbound receptionist. | ACMA, Jun 2024 (older), https://www.acma.gov.au/articles/2024-06/consent-expectations-businesses-using-direct-marketing |
| **State call-recording laws** | No 2026 amendment found. Victoria's Surveillance Devices Act 1999 consolidated version is current as at 10 Dec 2025. The existing call-recording post covers the state differences. | Victorian legislation (version note); WebSearch 3 Dec 2026 |
| **Guidance for AI Adoption (replaced the voluntary AI safety standard's 10 guardrails with 6 practices)** | No change since 21 Oct 2025. Includes editable AI policy templates. Government response to the Senate AI adoption inquiry tabled 1 Apr 2026. | https://www.industry.gov.au/publications/guidance-for-ai-adoption ; https://www.industry.gov.au/publications/australian-government-response-senate-select-committee-adopting-artificial-intelligence-ai-report |

### 1.4 Trades, clinic and accounting software news (AI features in 2026)

| Vendor | 2026 AI news | Date | Source |
|---|---|---|---|
| simPRO Group (simPRO, AroFlo, BigChange) | **Lightning**, an "AI-native" platform with the Cooper orchestration layer and task agents. | 13 May 2026 | https://simprogroup.com/company/press/simpro-group-unveils-lightning |
| simPRO Group | **RAIN** release: 100+ AI enhancements; AI Scheduler that weighs technician location, skills, certifications and availability (suggestions a dispatcher accepts). | July 2026 (rollout over months) | CFOtech, https://cfotech.com.au/story/simpro-launches-rain-with-ai-tools-for-field-service ; https://www.simprogroup.com/features/ai-scheduler |
| simPRO Group | **JustDo** admin agent across simPRO, AroFlo and BigChange (Lightning customers): turns emailed requests into draft jobs, starts quotes from emails or PDFs, raises POs, checks job cards; every action previewed; credit-based pricing. Cites an internal benchmark of **about 18.5 hours of admin a week** per business. | 12 Nov 2026 | IT Brief, https://itbrief.com.au/story/simpro-launches-justdo-ai-agent-for-trade-businesses |
| AroFlo | AroFlo Lightning with "JustAsk". | Date not shown | https://aroflo.com/blog/aroflo-lightning-ai-field-service-management |
| ServiceM8 | **Phone Agent** (AI receptionist add-on to ServiceM8 Phone, Connect Plus and Unlimited plans) dates from September 2025; rebuilt ServiceM8 Phone iOS app August 2026. No new 2026 AI receptionist. | Sep 2025 (older); Aug 2026 | https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-phone-agent/introducing-the-servicem8-phone-agent |
| Fergus | AI features for quoting and invoicing (voice quotes on site, "why is this job losing money"), reported as included in the subscription for now. **Secondary source only.** | 13 Sep 2026 (reported) | https://completeaitraining.com/news/fergus-launches-ai-first-job-management-for-tradespeople/ |
| Tradify | AI limited to SmartRead and SmartWrite on its top plan (third-party comparison; not confirmed with Tradify). | Not dated | https://sagnikbhattacharya.com/blog/tradify-fergus-plumbers-electricians-ai-compared |
| Xero | Xerocon US: **XeroForce** custom agent builder with a month-end agent; **Xero Ultra** launched first in Australia. Xerocon London (July): smart document capture, auto bank reconciliation, SMS invoicing, Microsoft 365 Copilot integration. | 19 Aug 2026; Jul 2026 | https://www.xero.com/au/media-releases/new-ai-innovations-xerocon-denver/ ; https://blog.xero.com/us/product-updates/xerocon-london-2026-agentic-era-small-business-finance/ |
| MYOB | AI suite: **AI BAS** (agentic BAS suggestions; does not lodge), AI Business Insights, Smart Reconciliation, **Smart Invoice Reminders** (suggested actions by late-payer history, tone options, scheduling). AI BAS beta widened to businesses with 1 to 19 employees in mid-September. MYOB also linked SME data to Claude and ChatGPT, and launched "Iris by MYOB" (dates not confirmed). | 1 Mar 2026; Sep 2026 | https://www.myob.com/au/press-releases/myob-rolls-out-suite-of-ai-products-to-power-up-sme-productivity ; https://itbrief.com.au/story/myob-widens-ai-bas-beta-to-australian-small-employers ; https://cfotech.com.au/story/myob-links-small-business-data-to-claude-chatgpt ; https://www.accountantsdaily.com.au/technology/23060-myob-launches-agentic-ai-foundation-for-businesses-iris-by-myob |
| Cliniko | **No own AI feature found.** Its connected-apps directory lists AI receptionists including Aeva, Lyngo, Summit, AI Jane, HealthVoice, Intavia, Solium, 2care.ai and BookedSolid. | Checked 3 Dec 2026 | https://www.cliniko.com/connected-apps/artificial-intelligence/ |
| Halaxy | No official AI receptionist found (a third-party vendor demo exists). | Checked 3 Dec 2026 | WebSearch |
| Heidi Health (AI scribe, Melbourne) | Raised new funding (reported as US$340m in total, including a US$100m Series C led by Blackbird); launched **Heidi II**, which moves from documentation into clinical admin. | 23 and 28 Sep 2026 | https://itbrief.com.au/story/heidi-raises-us-340m-to-expand-ai-agents-in-healthcare ; https://itbrief.com.au/story/heidi-ii-expands-ai-scribe-into-clinical-admin-work |
| Splose, Zanda (allied health) | Splose markets embedded AI notes (Ask AI, Transcribe and Dictate); Zanda (formerly Power Diary) lists an AI scribe. Review-site pricing only. | 2026 | https://splose.com/resources/the-handover/what-is-ai-clinical-documentation-and-how-is-it-transforming-allied-health |

**What this means for bajwaa.dev.** The vendors now cover in-product admin (draft jobs, schedule suggestions, invoice reminders, BAS suggestions). They do not cover the joins: phone to job, job to CRM, CRM to Xero, clinic booking to recall SMS, and exceptions. Integration pages should state what each vendor's AI now does, then the remaining gaps.

### 1.5 Labour shortages and admin pain

| Finding | Publisher, date | Link |
|---|---|---|
| 279 occupations (27% of those assessed) in shortage in 2026, down from 36% in 2023. Trades and health professionals have the most persistent shortages. Occupation-level ratings for electricians, plumbers and air-conditioning mechanics were **not verified** (the spreadsheet was not reached). | Jobs and Skills Australia, Oct 2026 | https://www.jobsandskills.gov.au/news/occupation-shortages-continue-ease-while-new-analysis-reveals-whats-driving-persistent-gaps ; key findings PDF https://www.jobsandskills.gov.au/sites/default/files/2026-10/2026_osl_key_findings_report.pdf |
| About 18.5 hours of admin a week per trade business (vendor internal benchmark). | simPRO Group via IT Brief, 12 Nov 2026 | link in 1.4 |
| 62% say quoting, invoicing or scheduling outweighs the work; 45% of construction respondents lost work to slow response. | OpenAI-commissioned, via Dynamic Business, 6 Sep 2026 | link in 1.1 |
| Sole traders spend 13.5 hours a week on lower-value tasks. | Airtasker, Aug 2026 | https://itbrief.com.au/story/airtasker-says-founders-lose-aud-92-billion-on-admin |
| Off-hours calls are 10.7% to 12.1% of inbound trade calls (ServiceTitan platform data). **US-weighted vendor data.** | ServiceTitan, quarterly | https://www.servicetitan.com/toolbox/state-of-the-trades/trends/quarterly-industry-trends |
| Invoices paid 6.0 days late on average, June quarter 2026 (already in the 29 Nov file; no newer Australian release found). | Xero Small Business Insights, 30 Jul 2026 | https://www.xero.com/au/guides/xsbi-late-payments-australia/ |
| Clinics: an allied health AI scribe study (Gold Coast, Lyrebird Health) found less admin burden. | Peer-reviewed, 2026 | https://openjournals.library.sydney.edu.au/DHW/article/view/21517 |

Not found: an independent Australian measure of missed-call rates. LeadAI cites "152,529 calls to trade businesses, only about 1 in 12 reached a person" on its own home page; it is a vendor claim with no published method, so do not cite it.

---

## 2. Search demand: new keyword opportunities

### 2.1 How to read the table

- **Volume** is the Google Ads monthly average for Australia from the 1 Dec 2026 DataForSEO pull (raw rows that the 1 Dec report did not print), with the October 2026 figure where it differs. "unknown" means the keyword was never measured: Apify and treg were both unavailable on 3 Dec. "AC" means Google autocomplete offered the phrase with `gl=au` on 3 Dec, which shows it is typed often but gives no count.
- **ICP fit** 1 to 5: 5 is a 5 to 50 staff trades, clinic or service owner close to buying what bajwaa.dev sells.
- **Difficulty guess**: Low (forums, US templates, thin pages, app listings), Medium (Australian vendors and small agencies), High (big brands, government, vendor help docs). Judgement only; no KD tool was available for the new terms.
- **Current best page** uses live routes in `src/app` and posts in `src/content/posts`.
- Terms already in the 1 Dec table are excluded unless the new data changes the advice (marked "update").

### 2.2 Scored keyword opportunity table

| # | Keyword (cluster) | AU volume (source) | Intent | ICP fit | Difficulty guess | Current best bajwaa.dev page | Recommended page type |
|---|---|---|---|---|---|---|---|
| 1 | telephone answering service / phone answering service (update) | 390 avg; **880 Oct 2026**, 720 Nov 2025; CPC US$40.80 (1 Dec pull) | Compare, hire | 5 | High (Vodafone, OfficeHQ, callin.io) | /blog/virtual-receptionist-vs-ai-receptionist-australia | Seasonal landing page: "Christmas and January call cover for tradies and clinics" (human vs AI vs hybrid, prices) |
| 2 | answering service australia | 40; 110 Nov 2025 (1 Dec pull) | Hire | 5 | Medium | /solutions/ai-receptionist | Same seasonal page; add phrase to /solutions/ai-receptionist H2 |
| 3 | answering service sydney / melbourne / brisbane / adelaide | 10 each; 50 to 70 in Nov 2025 (1 Dec pull); "answering service perth" no data | Hire, local | 4 | Medium | City pages | One section per city page: "after-hours and overflow call answering" |
| 4 | ai answering service australia | 40; CPC US$30.78 (1 Dec pull) | Hire | 5 | Medium (product home pages) | /solutions/ai-receptionist | Put exact phrase in H1 or first H2 |
| 5 | ai phone answering service australia | 20; 0 until May 2026, 50 to 70 since (1 Dec pull); CPC US$42.57 | Hire | 5 | Medium | /solutions/ai-receptionist | Same page, FAQ |
| 6 | ai receptionist for small business australia | 20; 0 until Jul 2026, **90 Oct 2026**; CPC US$26.27 (1 Dec pull); AC | Hire | 5 | Medium | /solutions/ai-receptionist | Section and FAQ; rising fastest in the cluster |
| 7 | after hours answering service / after hours phone answering service | unknown; AC (mostly US job-seeker suggestions) | Hire | 4 | High (Vodafone out-of-hours page) | none | Fold into the seasonal page (row 1), not its own page |
| 8 | hvac answering service / ai receptionist for hvac | 10; 20 in Nov and Dec 2025 (1 Dec pull) / unknown, AC | Hire | 4 | Low | /industries/air-conditioning | Add "summer overflow and after-hours" section with demo link |
| 9 | ai voice agent australia | 70; 110 Oct 2026; CPC US$20.32 (1 Dec pull) | Hire | 4 | Medium | /solutions/ai-receptionist | H2 on the receptionist page |
| 10 | ai phone agent | 40; CPC US$45.74 (1 Dec pull) | Hire | 4 | Medium | /solutions/ai-receptionist | Synonym in copy |
| 11 | ai customer service | 140; CPC US$113.56, highest CPC in the set (1 Dec pull) | Mixed | 3 | High | none | Not a page; use the phrase on /services/lead-response |
| 12 | servicem8 ai receptionist / servicem8 ai agent / servicem8 voice ai | unknown; AC (all three) | Compare | 5 | Low to Medium (ServiceM8 help, aistaff.au "best" page, usecarly) | /integrations/servicem8 | Section: "ServiceM8 Phone Agent vs a connected AI receptionist", with ServiceM8's own plan requirement and what each writes into the job card |
| 13 | simpro ai receptionist / simpro ai agent / simpro ai scheduling / simpro ai lightning | unknown; AC | Compare | 4 | Low | /integrations/simpro | Explainer: "simPRO Lightning, AI Scheduler and JustDo: what they do and what still needs connecting" |
| 14 | aroflo ai / aroflo ai scheduler | 10; 30 in Oct 2026 (1 Dec pull) / unknown, AC | Learn | 3 | Low | none | Section in the simPRO explainer (same group) |
| 15 | halaxy ai receptionist / halaxy ai booking agent | unknown; AC | Compare | 4 | Low | /industries/clinics | Section on clinics page: Halaxy and Cliniko booking options |
| 16 | cliniko ai scribe / cliniko ai reception / heidi ai cliniko | 0 / unknown / unknown; AC | Compare | 4 | Medium (Cliniko directory) | /integrations/cliniko | Section: which AI receptionists and scribes connect to Cliniko, and what a set-up includes |
| 17 | ai receptionist for physio / physiotherapy / allied health | unknown; AC (all) | Hire | 5 | Medium (Cliniko app listings, Frontli A$329/mo) | /industries/clinics | Section on clinics page; consider /industries/physiotherapy only with a case study |
| 18 | ai receptionist for medical practice / dental office | 10 each; medical 20 in Aug to Oct 2026 (1 Dec pull) | Hire | 4 | Medium | /industries/clinics | FAQ on clinics page |
| 19 | ai receptionist for property management / ai for property management | 10, CPC US$43.96 / 10 (1 Dec pull) | Hire | 3 | Low | none | Hold; no case study |
| 20 | ai receptionist for plumbing company / best ai receptionist for plumbers / ai answering service for plumbers | unknown / unknown / 0 (1 Dec pull); AC | Hire | 5 | Medium (aistaff.au, LeadAI, plumbai) | /industries/plumbing | Exact phrases in the plumbing page FAQ |
| 21 | missed call cost calculator / how much are missed calls costing your business | unknown; AC (both) | Learn, calculate | 5 | Low | /tools/missed-call-calculator | Retitle the tool to the exact phrase; add AU worked example |
| 22 | missed call text back software / service / ai | 10 each; software CPC US$46.67 (1 Dec pull); "missed call text back australia" and "automation" no data | Hire | 4 | Low to Medium (BizEdge A$39 to A$69, MissedCalls A$35, OP Digital) | /blog/missed-call-text-back-systems-home-services | Update post: Sender ID Register, AUD prices, when text-back is enough vs an AI receptionist |
| 23 | quote follow up email template / quote follow up template / quote follow up email | unknown; AC (top suggestions) | Learn | 5 | Low (Jobber, Housecall Pro, Method: all US) | none | New guide: "Quote follow-up for tradies: 3 templates and how to automate them in ServiceM8, Tradify and Xero" |
| 24 | quote follow up automation / quote follow up system | 0 (1 Dec pull, automation) / unknown; AC | Hire | 5 | Low | /services/lead-response | Same guide, with a "done for you" section |
| 25 | invoice chasing software / invoice chasing service / chasing overdue invoices | unknown; AC | Hire, compare | 4 | Medium (Xero App Store: Chaser, Invoice Tracker) | none | New guide: "Chasing unpaid invoices in Xero and MYOB: built-in reminders, JAX, Smart Invoice Reminders, and when to add Chaser or a custom flow" |
| 26 | overdue invoice reminder xero / xero jax overdue invoices / how to automate invoices in xero | unknown; AC (all) | How-to | 4 | Medium (Xero Central) | /integrations/xero | Same guide; link from /integrations/xero |
| 27 | tradie admin services / admin support for tradies / virtual assistant for tradies / tradie virtual assistant | unknown; AC (all) | Hire, compare | 5 | Medium (TradieVA, Office Shed, Carbon VA from A$150/wk) | none | Comparison post: "Tradie admin: VA, office manager, or automation? Costs per week" |
| 28 | receptionist salary australia / receptionist wage australia per hour | unknown; AC | Learn | 3 | High (SEEK, Indeed) | /blog/ai-receptionist-cost-australia | Cite in the cost post; not a target |
| 29 | job management software | 320; 170 Dec 2025, **720 Mar 2026**; CPC US$41.90 (1 Dec pull) | Compare | 4 | High (vendors, Capterra) | /blog/servicem8-vs-tradify-vs-simpro-vs-aroflo | Add H2 with exact phrase; refresh before March |
| 30 | job management software that integrates with xero | unknown; AC | Compare | 5 | Low | same post | H2 and table column "Xero sync: what moves, what doesn't" |
| 31 | aroflo pricing | 110; CPC US$19.60 (1 Dec pull) | Cost | 3 | Medium (AroFlo) | same post | Price table row with date checked |
| 32 | servicem8 vs simpro / simpro vs aroflo / aroflo vs simpro / servicem8 vs fergus / servicem8 vs aroflo | 20 / 20 / 20 / 10 / 10 (1 Dec pull); AC for all | Compare | 4 | Low to Medium | same post | Add Fergus; jump links per pair |
| 33 | fergus (brand) / fergus pricing / fergus xero integration | 4,400 (1 Dec pull) / unknown, AC / unknown, AC | Navigational, cost | 3 | High for brand | none | Add Fergus to the comparison; note its 2026 AI |
| 34 | simpro integrations / servicem8 integrations | 50, CPC US$7.48 / 20, CPC US$61.79 (1 Dec pull) | Compare | 4 | High (vendor marketplaces) | /integrations/simpro, /integrations/servicem8 | Exact phrase in H2 |
| 35 | jobber australia | 90; 170 Aug 2026 (1 Dec pull) | Compare | 3 | Medium | none | One row in the comparison; Jobber now sells an AI receptionist |
| 36 | gohighlevel australia | 110; CPC US$29.77 (1 Dec pull) | Compare | 3 | Medium (agencies, affiliates) | none | Hold. Competitors (Basic Solutions, Trade Magnet) build on GoHighLevel; a "GoHighLevel vs HubSpot vs job software for tradies" post is a later option |
| 37 | buildxact (brand) / buildxact xero / buildxact ai | 6,600 / 10 / 10 (1 Dec pull) | Navigational | 4 (builders) | High for brand | /industries/builders | Section on builders page: Buildxact plus Xero plus CRM handoffs |
| 38 | cliniko vs halaxy / cliniko vs splose / cliniko vs zanda / halaxy pricing / cliniko pricing australia | unknown; AC (all) | Compare | 4 | Low to Medium (Cliniko declines to compare; Aivy pricing page; aggregators) | /integrations/cliniko | New post: "Cliniko vs Halaxy vs Splose vs Zanda for Australian allied health: pricing, AI and integrations" |
| 39 | ai scribe australia / heidi health | 20 (1 Dec pull) / unknown | Learn | 3 | High (Heidi, RACGP) | none | Not a target; mention in the clinics comparison |
| 40 | jax xero / xero ai agent | 110 / 30 (1 Dec pull) | Learn | 3 | Medium (Xero) | none | Explainer post planned in round 2 ("xero jax" 140): add XeroForce and the month-end agent |
| 41 | myob ai bas / myob ai assistant / myob invoice automation | unknown; AC | Learn | 3 | Medium (MYOB, trade press) | none | Section in the invoice-chasing guide |
| 42 | xero integration with claude / xero automation with claude / hubspot integration with claude | unknown; AC (all three) | How-to | 3 | Low | none | Short guide: "Connecting Claude or ChatGPT to Xero and HubSpot safely" (MYOB also links to both); fits the existing "claude for business" (320) gap |
| 43 | chatgpt for small business | 70; 140 May 2026 (1 Dec pull) | Learn | 3 | High | /blog/ai-use-cases-small-business-australia | H2 only |
| 44 | automated decision making privacy policy / automated decision making 10 december 2026 / does the privacy act apply to small business | unknown; AC (all); parent term 320 in Oct 2026 (1 Dec pull) | Legal | 3 | Medium (law firms; Basic Solutions cited by AI engines) | /blog/privacy-act-automated-decisions-small-business | Update before 10 Dec: add a sample privacy policy clause, the A$3m test, the health-provider exception, and the tranche 2 status |
| 45 | call recording laws victoria / nsw | unknown; AC (both) | Legal | 3 | Medium | /blog/ai-call-recording-laws-australia | State H2s with exact phrasing |
| 46 | sms sender id register / spam act sms | unknown | Legal | 3 | Medium (ACMA) | none | Section in the missed-call text-back post |
| 47 | small business grants [state] 2026 / ai grants australia | unknown; AC for NSW, Vic, Qld, WA / 40 (1 Dec pull) | Learn | 3 | High (government, Xero, banks) | /blog/ai-for-wa-small-businesses | Refresh in February with a national table; do not chase head terms |
| 48 | christmas closure message to customers / christmas shutdown period 2026 | unknown; AC (both); Trends peaks in December | Learn | 3 | Medium (business.gov.au, BizCover, QuickBooks) | none | Short post or LinkedIn asset with phone and email scripts, linking to the seasonal call-cover page |
| 49 | ai automation for small businesses / ai automation companies | 40; 140 Sep 2026 / 40 (1 Dec pull) | Hire | 4 | Medium | / | Phrases in home copy |
| 50 | how to automate my business with ai / how to automate admin tasks | unknown; AC | Learn | 4 | Medium | /blog/how-to-audit-your-workflow-for-ai-automation | H2 with exact phrasing |

**Ten best new or under-served targets, in order:** rows 1 to 2 (seasonal call cover, now), 23 to 24 (quote follow-up guide), 12 (ServiceM8 Phone Agent comparison), 21 (missed-call calculator retitle), 25 to 26 (invoice chasing in Xero and MYOB), 27 (tradie admin: VA vs automation), 38 (clinic software comparison), 13 (simPRO AI explainer), 6 (AI receptionist for small business Australia), 30 (job software that integrates with Xero).

### 2.3 New question searches (autocomplete, `gl=au`, 3 Dec 2026)

Not in the 1 Dec list of 30. No volumes unless shown.

- how much are missed calls costing your business
- can ai book appointments / can ai schedule appointments / can ai make appointments for me
- can claude ai answer phone calls / can i use ai to answer phone calls
- can ai do my bookkeeping / can ai do my business accounting
- does xero automatically send invoices / how to automate statements in xero / how to automate reconciliation in xero
- how to automate my business with ai / how to automate my small business / how to use ai to automate administrative tasks
- how can ai help my small construction business
- how can ai help physiotherapy
- how to use claude ai for small business
- is chatgpt safe for company data / is copilot safe for confidential information / is copilot safer than chatgpt
- does the privacy act apply to small business
- how long can you chase an unpaid invoice
- how to reduce patient no shows / how to reduce no shows and cancellations
- how much does an answering service cost / answering service cost per month

Owners do not search "missed calls" as a business problem: "missed calls" autocomplete is about phones and scams ("missed calls not showing on iphone", "missed call from centrelink"). They search the cost ("missed call cost calculator") or the fix ("answering service", "missed call text back"). "is ai worth it for small business" and "answering service for tradies" returned no suggestions.

---

## 3. SERP notes

### 3.1 What was and was not done

The planned google.com.au SERP run for 20 terms (Apify `apify/google-search-scraper`, `countryCode: au`, AI Overview add-on; list price on the free tier US$0.0045 a page plus US$0.003 per captured AI Overview, so about US$0.15 for 20 terms) **could not run**: the Apify account hit its US$5 monthly free-plan cap during the team's 2 Dec AI visibility run. treg was signed out. Scraping Google from this machine was ruled out.

The notes below come from WebSearch on 3 Dec 2026 (US index), so they show which page types exist and compete, **not** Australian positions. AI Overview presence was **not measured** for any new term. For reference, the 1 Dec runs showed an AI Overview at least once on all 25 terms tested then.

| Term | What came back (US index, 3 Dec) | Page type that wins | Read |
|---|---|---|---|
| telephone answering service australia | Vodafone Business Answering (from A$22/mo minimum), OfficeHQ (A$33/mo), Moneypenny, many callin.io pages | Provider service pages; programmatic blog pages | Hard head term; win the seasonal and trade angle instead |
| after hours answering service australia tradies | Vodafone trade and out-of-hours pages, tradiescaler.pages.dev comparisons, vocphone.com, sophiie.ai | Provider pages, affiliate comparisons | Affiliate sites rank with thin "best of" pages; an honest priced comparison can compete |
| missed call text back australia | BizEdge (A$39 to A$69 + GST), MissedCalls (A$35; AI receptionist A$399), Telstra and SpinTel carrier features, Capterra listings | Product listings | No guide explains text-back vs AI receptionist vs carrier feature |
| servicem8 ai receptionist | ServiceM8 help centre (Phone Agent), ElevenLabs integration docs, NextPhone, LANA (A$399/mo tier), Agentzap, several pages.dev sites | Vendor docs and integration pages | Few Australian set-up providers; bajwaa.dev's ServiceM8 page could compete |
| best job management software for tradies australia | Connecteam, ServiceTitan list (US), Scalesuite, AroFlo blog, Capterra, tradiescaler.pages.dev, softwarehq.pages.dev | List articles | Lists dominate; add Fergus and the Xero angle to the existing comparison |
| cliniko vs halaxy | Cliniko's "Not a Cliniko vs Halaxy review", Slashdot, Carepatron, Aivy pricing page, Zanda and Power Diary comparison pages | Vendor comparison pages | Gap: no neutral Australian comparison with prices and AI |
| quote follow up email template tradies | Jobber, Housecall Pro, Coda template, Method, InvoiceOwl | US vendor guides with templates | Low difficulty in Australia; templates plus local automation would be unique |
| ai receptionist for physio clinic australia | Cliniko connected-apps listings (Aeva, Lyngo, Summit, AI Jane, HealthVoice, Intavia, 2care), myaifrontdesk blogs | App directory listings | Product-led; bajwaa.dev fits as the set-up partner for clinics |
| tradie admin services australia | TradieVA and Office Shed (simPRO partner listings), Carbon VA (from A$150/wk + GST), OnlineJobs.ph posts, tradiescaler.pages.dev | VA agency pages and partner listings | Comparison angle open: VA vs automation, with weekly costs |
| invoice chasing software australia xero | Xero App Store debtor-tracking category (Chaser 4.98 rating, Invoice Tracker, Solido, Trove, CreditorWatch Collect) | App marketplace | Guide needed above the app store: built-in vs JAX vs add-on vs custom |
| christmas closure message to customers | business.gov.au festive closure dates, QuickBooks AU template, BizCover, BOQ checklists, vocphone, thinkpickle | Checklists and templates | Informational, December only |
| gohighlevel australia | Capterra, agency and affiliate pages, US-priced plan guides | Affiliates | Not a priority |

**Pattern worth knowing.** Several result sets now include programmatic comparison sites on `pages.dev` hosts (tradiescaler, softwarehq, tradiebuddyai, atelierlabs). They are thin, affiliate-linked and dated "Updated April 2026". They show that "best X for tradies" pages rank with little substance, and that a priced, dated, honest comparison has room.

### 3.2 Ready-to-run list for the google.com.au check (20 terms)

Run when Apify resets or treg is signed in, with the same settings as the 1 Dec R1 run:

1. phone answering service
2. answering service australia
3. ai receptionist for small business australia
4. ai answering service australia
5. servicem8 ai receptionist
6. simpro ai
7. cliniko ai receptionist
8. ai receptionist for physio
9. missed call cost calculator
10. missed call text back australia
11. quote follow up email template
12. quote follow up automation
13. invoice chasing software
14. overdue invoice reminder xero
15. tradie admin services
16. job management software that integrates with xero
17. cliniko vs halaxy
18. aroflo pricing
19. automated decision making privacy policy
20. christmas closure message to customers

---

## 4. Competitor notes: new since the 1 December file

"AI citations" refers to the team's 2 Dec 2026 AI visibility run (25 prompts across ChatGPT, Copilot, Gemini, Google AI Mode, Google AI Overview and Perplexity). Page facts were checked by fetching each site on 3 Dec 2026.

| Competitor | What they are | Content they publish | Pricing shown | Where they appear and bajwaa.dev does not |
|---|---|---|---|---|
| **LeadAI** (leadai.com.au), Melbourne | "AI staff" product for 25 trades: office manager, receptionist, quotes, invoices, reviews; job management and Xero built in. Founder ran a renovation business. | 244 guides, calculators, a prompt library, quote and invoice templates, a free 2-minute audit. Claims a 152,529-call study (no method published). | Growth plan A$3,800 a year + GST, billed quarterly, no lock-in | AI citations on 4 of 25 prompts: AI receptionist for air conditioning, AI for plumbers, AI for builders, AI lead follow-up. bajwaa.dev cited on none of those four. |
| **AI Staff AU** (aistaff.au) | Independent comparison directory for AI receptionists: 55 vendors, 47 with AUD prices. | Buyer guides, "best for" lists by trade and by software (for example "best ServiceM8 AI receptionist"), statistics page, 2026 price index, price-change log, cost calculators. | Paid featured listings A$99/mo (labelled); entry vendor plans from A$19/mo | AI citations for "ServiceM8 AI receptionist options" (3 of 6 engines), receptionist cost, AI for plumbers. **Action:** ask to be listed as a set-up partner, if they list services. |
| **Trade Magnet** (trademagnet.com.au), Melbourne | AI automations, custom software and websites for trades and construction. ServiceM8 Certified Partner, simPRO Registered Partner; also Xero, MYOB, QuickBooks, GoHighLevel. | ServiceM8 and simPRO service pages | No fixed prices; "instant estimate" tool | Cited for "Who can connect ServiceM8 to Xero and automate quotes?", simPRO automation, AI lead follow-up. Partner-directory status is the edge. |
| **OP Digital** (opdigital.com.au), Perth | Managed AI receptionist for trades and services | Missed-call text-back explainer ("missed-call-text-back-australia") | From A$647/mo, 8-day free trial, no setup fee | Cited for missed call text back and AI receptionist for air conditioning. A Perth firm with published price. |
| **Basic Solutions** (basicsolutions.com.au), Gold Coast | CRM, automation and AI: GoHighLevel and Zoho One partner; AI receptionist in beta | Blog: Privacy Act automated decisions for small business, AI receptionist vs hiring a receptionist, quote follow-up templates, AI data safety | None; 20-minute intro call | Cited for the Privacy Act ADM prompt and receptionist cost, both topics where bajwaa.dev has posts. |
| **Codingclave** (codingclave.com), Lucknow, India | Remote builds for Australian clients: n8n, Make, Zapier, chatbots, CRMs. States no Australian office, staff or ABN. | 22 Australian city pages; competitor price comparisons on its own pages (updated 6 Oct 2026) | Builds A$1,950 to A$23,500 (no GST); hosting A$80 to A$240/mo | City-page pattern at scale; undercuts on price. |
| **Kenomont** (kenomont.com) | Writes on CRM and accounting sync | "HubSpot, Salesforce, Xero, MYOB sync problems" | Not checked | Cited for "HubSpot Xero integration problems" alongside HubSpot's own docs. |
| **Code Squirrel** (codesquirrel.com.au) | System integration firm | /system-integration/hubspot and /xero pages | Not checked | Cited by 4 of 6 engines for "integrate Xero with HubSpot, who can build this in Australia". bajwaa.dev cited by 1. |
| **Get in the Cloud** (getinthecloud.com.au), **Platinum Consultants**, **Pro Suite**, **simPRO Training and Consulting** | simPRO and ServiceM8 partner consultancies | Partner pages | Not checked | Own "simPRO automation consultant Australia" in AI answers (simPRO partner directory feeds them). |
| **Pivot 2 Thrive** (pivot2thrive.com.au), South Brisbane | AI consulting, AI receptionist, training, "AI Agency in a Box" | Blog, podcast, A$27 events | Fixed-fee review, price on request | Cited for WA call-recording and AI cost prompts. |
| **usecarly.com** (Carly, AI assistant product, country not stated) | Explainer posts such as "ServiceM8 AI" (19 Jul 2026) | Tool-plus-AI explainers | Agents from $35/mo (currency not stated) | 13 URL mentions across the run's answers; shows "[tool] ai" explainers get cited. |
| Products to know | Chime Labs (Sydney, A$900k pre-seed, AI receptionist for tradies; Forbes Australia); TransferToAI (from A$99/mo, launched 9 Feb 2026); MissedCalls.com.au (text-back A$35/mo, AI receptionist A$399/mo); BizEdge (A$39 to A$69 + GST); PingMate, TradeCalls, Fusion Kong (text-back); Frontli (physio, A$329/mo); OfficeHQ AI (from A$49/mo, secondary source) | Mostly product pages | As listed | Product pages win "AI receptionist" head terms, as the 1 Dec file found. |

**Agencies repeating the 1 Dec pattern with trade content:** Sandlabs now publishes "AI for Australian Trades Software in 2026: AroFlo vs Simpro vs ServiceM8" and an AroFlo API agent guide; Aivy publishes "AI tools for tradies Australia" and a Cliniko, Halaxy and Nookal pricing page; Flowtivity has an AI automation cost guide for 2026; Enterprise DNA (location not stated) published Australian trades AI articles in July 2026.

**What they rank or get cited for that bajwaa.dev does not (summary).**
1. Software-specific receptionist and AI explainers (aistaff.au, usecarly, Sandlabs).
2. Partner-directory status for simPRO and ServiceM8 (Trade Magnet, Get in the Cloud, Platinum Consultants). Becoming a listed ServiceM8 or simPRO partner is an off-site action worth checking.
3. Missed-call text-back product pages with prices (OP Digital, Fusion Kong, BizEdge).
4. Privacy ADM explainers (Basic Solutions, Responsible AI Australia) despite bajwaa.dev having a post.
5. HubSpot and Xero integration "who can build this" (Code Squirrel, Hello People).

---

## 5. Seasonal calendar, December 2026 to March 2027

Evidence: Google Ads monthly volumes for November 2025 to October 2026 (1 Dec pull) and Google Trends month-of-year averages for December 2023 to November 2026 (relative interest, 0 to 100 within each comparison).

| Month | What peaks or dips (evidence) | What to publish or change |
|---|---|---|
| **December 2026** | Answering-service demand is at its yearly high going into December ("phone answering service" 880 Oct 2026, 720 Nov 2025, 480 Dec 2025; "virtual receptionist" 1,000 Oct 2026; city "answering service" 50 to 70 in Nov 2025). "christmas closure" Trends 7.5 in Dec vs under 1 most months. "aircon service" Trends 61 in Dec (vs 18 Apr). Privacy ADM rule starts 10 Dec ("automated decision making privacy act" 320 Oct 2026). Software brand searches dip (servicem8 18,100, simpro 6,600, cliniko 18,100 in Dec 2025). | By 10 Dec: update the Privacy ADM post. By mid-December: seasonal "Christmas and January call cover" page (rows 1 to 3, 7, 8) with human, AI and hybrid prices; closure message scripts. HVAC page: summer overflow section. |
| **January 2027** | "aircon service" peaks (Trends 64); "air conditioning repair" also peaks (28). Software brands recover (servicem8 and cliniko back to 22,200 in Jan 2026; tradify 14,800). "ai receptionist" rose from 590 (Dec 2025) to 880 (Jan 2026). Emergency plumbing and electrical are low (Trends 23 and 11). | Publish the software comparison refresh (add Fergus, AroFlo pricing, "integrates with Xero") and the simPRO AI and ServiceM8 Phone Agent explainers. Quote follow-up guide. |
| **February 2027** | Small business grants rising (Trends 37 in Feb, peak 45 in May). "claude for business" and "chatgpt for small business" rose from February in 2026 (110 and 90). Software brand searches at full level. | Refresh the grants content (WA round 2, Digital Solutions, SA waitlist). Invoice-chasing guide (Xero and MYOB AI features). Clinic software comparison. |
| **March 2027** | Job software peak: "job management software" 720, "servicem8" 27,100, "simpro" 12,100, "cliniko" 27,100, "buildxact" 8,100 (all Mar 2026). "ai for accountants" 1,900. "ai customer service" 320. | Make sure the comparison and integration pages are indexed and linked before March. Tradie admin VA vs automation post. |
| Not in this window | EOFY ("eofy" Trends 1 to 2 Dec to Mar, 29 May, 81 Jun; "instant asset write off" flat and low). Emergency plumbing and electrical peak July and August (Trends 51 and 40). | Plan EOFY content for May. Plan plumber after-hours content for June to August. |

---

## 6. Gaps and low-confidence items

- **Volumes for 363 of 477 new candidate keywords are unknown.** The keyword list is saved in the scratchpad (`kw_final.txt`). One run of the same Apify actor (about US$0.33 + US$0.0008 a row, so about US$0.71) or one treg DataForSEO batch would fill it.
- **No google.com.au SERP, People Also Ask or AI Overview data for the new terms.** The list in 3.2 is ready.
- **Occupation-level shortage ratings** for electricians, plumbers and air-conditioning mechanics were not read from the Jobs and Skills Australia spreadsheet.
- **Secondary-only items:** Fergus AI launch date, Tradify AI tier, OfficeHQ AI price, Splose AI pricing. Confirm with vendors before quoting.
- **Not found:** NAIC adoption figures after February 2026, a MYOB Business Monitor from November 2026, any Reckon or CommBank report in the window, a Halaxy AI receptionist, any new Australian law on disclosing AI on calls.
- **Teammate data:** competitor citation counts in section 4 come from the AI visibility researcher's 2 Dec run and should be read with that report.
