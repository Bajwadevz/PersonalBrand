# Australian SMB research for the AI implementation agency (research as of 29 Nov 2026)

Every figure below has its publisher, date and URL. Figures from US sources are labelled **US**. Where I say "derived", I did the arithmetic myself from cited inputs. Some numbers came from search-result summaries rather than a page I opened; those are marked *(snippet)* and should be checked before publishing.

## 1. Ranked target industries

| # | Industry | Business count + source | Core stack | Top 3 problems | Fit (1–5) |
|---|---|---|---|---|---|
| 1 | Air conditioning / HVAC | 7,590 businesses in 2026, revenue A$14.5bn (IBISWorld, Oct 2026, https://www.ibisworld.com/australia/industry/air-conditioning-heating-services/326/). Wider proxy: 22,357 refrigerant trading authorisations at 30 Jun 2025 (ARC via HVACR News, https://hvacrnews.com.au/news/arc-releases-2024-25-permit-scheme-annual-report/) | ServiceM8, Simpro, AroFlo, Tradify, Fergus; Xero or MYOB | Missed calls in peak season; quote follow-up; booking service visits | **5**. Big-ticket jobs, demand driven by heat, already pays for SaaS with open APIs. Derived: average revenue ≈ A$1.9m per business (skewed by large firms). |
| 2 | Plumbing | 28,615 (2025) or 32,067 (2026). The two IBISWorld pages disagree (https://www.ibisworld.com/au/number-of-businesses/plumbing-services/324/) | Same as HVAC | Emergency calls they can't take; after-hours work; chasing invoices | **5**. Urgent jobs mean a missed call goes straight to a competitor. |
| 3 | Electrical (incl. solar) | 45,850 (2025), 48,800 (2026) (IBISWorld, https://www.ibisworld.com/au/number-of-businesses/electrical-services/325/). Solar installers: "8,000+" from an undated commercial site, so low confidence | Same, plus solar CRMs (not researched) | Slow quoting, quote follow-up, double entry between job software and accounting | **4**. Huge number of businesses, but many are sole traders. |
| 4 | Clinics (physio, dental, aesthetic) | Physio 9,497 (2025); dental 20,347 (2025) (IBISWorld, https://img3.ibisworld.com/australia/number-of-businesses/physiotherapy-services/619, https://img3.ibisworld.com/australia/number-of-businesses/dental-services/613) | Cliniko, Nookal, Halaxy, Zanda; Xero | No-shows, phone bookings, recalls | **4**. Steady call volume and good APIs. Health data raises the privacy bar. |
| 5 | Builders / renovation | 456,417 small construction businesses in June 2025, 17.2% of all small businesses (ABS via ASBFEO, https://asbfeo.gov.au/sites/default/files/2025-12/Number%20of%20small%20businesses%20in%20Australia_Aug%202025.pdf) | Buildxact, ServiceM8, Simpro (not verified) | Slow response: 45% of construction respondents lost work this way (OpenAI-commissioned survey, 6 Sep 2026, https://dynamicbusiness.com/news/commbank-and-openai-are-betting-ai-can-fix-the-tradie-admin-problem); quoting; client updates | **4**. Sits next to the existing construction case study. |
| 6 | Real estate / property management | 45,909 (IBISWorld 2025, https://www.ibisworld.com/au/number-of-businesses/real-estate-services/539/). REIA says 46,793 agencies, year unclear (https://reia.com.au/wp-content/uploads/2024/07/REIA-strategy-2025-wallet-card-design_Print-ready.pdf) | PropertyMe, Console Cloud, Rex, VaultRE, AgentBox | Tenant maintenance calls, lead follow-up, inspection admin | **3**. Many businesses, but PropertyMe API access is gated. |
| 7 | Law firms | 25,260 (IBISWorld 2025, https://img3.ibisworld.com/australia/number-of-businesses/legal-services/560/) | LEAP, Smokeball, Actionstep, Clio | Enquiry intake, matter setup, chasing documents | **3**. Can pay well; slower to buy. |
| 8 | Accounting / bookkeeping | 36,717 (IBISWorld 2025, https://www.ibisworld.com/australia/industry/accounting-services/561/) | Xero practice tools | Chasing client documents, onboarding | **3**. Often builds its own automations. Better as a referral partner. |

Lower priority:
- **NDIS providers.** 25,120 registered (NDIS Commission Q1 2025-26, https://www.ndiscommission.gov.au/sites/default/files/2025-11/NDIS%20Commission%20Quarterly%20Performance%20Report%20Q1_2025-26%20.pdf) and about 273,673 active, Sep 2025 quarter *(snippet)*. Fit 2: price pressure and ongoing scheme reform.
- **Mortgage brokers.** 24,000+ (MFAA 2025-26, https://www.mpamag.com/au/news/general/mfaa-in-numbers-whats-shaped-peak-broker-association-in-2026/594651). Fit 3.
- **Recruitment; pest control, cleaning and landscaping.** Counts not found.

WA picture: 257,933 small businesses at 30 Jun 2025. Construction is 17.3%, professional services 12.67%, real estate/rental 11.31% (SBDC from ABS, https://www.smallbusiness.wa.gov.au/about/small-business-landscape).

## 2. Stack and integration map

"Not verified" means I didn't check it in this pass.

| Product | Industry | API / connectors | Popularity evidence |
|---|---|---|---|
| ServiceM8 | Trades | API docs and developer program (servicem8.com). Zapier: https://zapier.com/apps/servicem8/integrations. Make: https://www.make.com/en/integrations/servicem8. n8n node maintained by ServiceM8 and verified by n8n: https://n8n.io/integrations/servicem8/ | "Over $35B in jobs" managed (servicem8.com/au, viewed Nov 2026). No customer count found. |
| Simpro (owns AroFlo) | Trades | Zapier: https://zapier.com/apps/simpro/integrations. Make community app (API key) | 250,000+ users worldwide (https://www.simprogroup.com/llms.txt) |
| AroFlo | Trades | Zapier "AroFlo HMAC": https://zapier.com/apps/aroflo-hmac/integrations | Not found |
| Fergus | Trades | Zapier: https://fergus.com/marketplace/zapier/ | Not found |
| Tradify | Trades | GetApp lists an API; no Zapier app found. Syncs with Xero, MYOB and QuickBooks | "Tens of thousands of tradies"; 4.8/5 from 9,000+ reviews (tradifyhq.com/au) |
| Xero | All | n8n node (https://docs.n8n.io/integrations/builtin/credentials/xero); Zapier | 4.9m subscribers globally (FY26, 14 May 2026); 2.7m in ANZ (H1 FY26). ASX filings: https://announcements.asx.com.au/asxpdf/20260514/pdf/06zkqzlkq0xnph.pdf |
| MYOB | All | No native n8n node found | Not found |
| Cliniko | Clinics | Official Make app: https://www.make.com/en/integrations/cliniko. Zapier only via third parties | Not found |
| Nookal | Clinics | API listed on https://nookal.com/integrations | Not found |
| Zanda (formerly Power Diary) | Clinics | API "coming soon" (https://www.zandahealth.com/features/integrations/) | Not found |
| Halaxy | Clinics | Not found | Not found |
| PropertyMe | Property management | API by application only, for partners with shared clients (https://www.propertyme.com.au/apiapplication) | 1.9m properties and 6,400+ agencies (homepage, undated). 2024 claim: more than half of ANZ property managers (https://www.propertyme.com.au/blog/propertyme/6000-customer) |
| LEAP | Legal | Zapier (https://www.leaplegalsoftware.com/us/integrations/zapier/); "Open API" mentioned on the UK enterprise page | Not found |
| ShiftCare | NDIS | API v3 on Premium/Enterprise plans (third-party source); syncs with Xero, MYOB, QuickBooks | 7,000+ to 8,000+ providers (vendor's own claim) |
| Twilio | Telephony | API | AU pricing below |
| Smokeball, Actionstep, Clio, Rex, VaultRE, Console Cloud, Brevity, 3CX, Aircall, Dialpad, Pipedrive, GoHighLevel | Various | Not verified | Not verified |

Context: 43% of Australian tradies use basic software or pen and paper (ServiceTitan / Thrive Analytics, n=1,025, Jun 2025, https://www.servicetitan.com/blog/australian-tradies-market-report-2025).

## 3. HVAC worked example

### Sourced inputs

| Input | Value | Source | Date | AU/US |
|---|---|---|---|---|
| HVAC businesses | 7,590 | IBISWorld (link above) | Oct 2026 | AU |
| Split system, supplied and installed | A$1,500–5,500 | Yellow Pages, https://www.yellowpages.com.au/articles/air-conditioning/how-much-does-air-conditioning-installation-cost | 2026 | AU |
| Split system by size (Melbourne) | Small A$1,500–3,000; medium A$2,000–3,600 | RACV, https://www.racv.com.au/royalauto/property/renovating/air-conditioning-installation-cost-melbourne.html | Not dated | AU |
| Ducted system | Entry level ≥A$5k; typical house A$10k+; large home A$15k+ | CHOICE, https://www.choice.com.au/home-and-living/heating-and-cooling/air-conditioners/articles/air-conditioner-installation-and-replacement-costs | 28 Apr 2023 | AU |
| Ducted system (alternative) | A$7,906–16,423+ | Airtasker, https://www.airtasker.com/au/costs/aircon-installation/air-conditioner-installation-cost/ | Not dated | AU |
| Service visit | A$150–250 | Vendor blog, low confidence | 2025 | AU |
| Repair call-out fee; commercial maintenance contract | **Not found** | | | |
| Seasonality | **No hard data.** Only anecdotes of firms booked out for weeks (e.g. Northern Daily Leader, undated) | | | AU |
| Calls answered by a person, home services | 52% | Invoca 2026 benchmarks, https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026 | Jul 2026 | **US** |
| Calls to home services not answered | 27% | Invoca, https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses | 23 May 2024 | **US** |
| Callers sent to voicemail who leave a message | <3% | Invoca platform data (same link) | 2024 | **US** |
| Consumers who leave a voicemail / immediately call another business / would call a competitor | 42% / 21% / 82% | CallRail survey, n=1,000, https://www.callrail.com/blog/missed-calls-cost-businesses-more-than-ever | 25 Sep 2025 | **US** |
| Construction firms that lost work through slow response | 45% | OpenAI-commissioned survey (link above) | 6 Sep 2026 | AU |
| Booking rate, all trades | Median 28–38% by region; top quarter 76–82% | ServiceTitan, https://www.servicetitan.com/toolbox/state-of-the-trades/trends/quarterly-industry-trends | May–Jul 2026 | **US** |
| Answered calls that are leads / leads converted on the call | 38% / 45% | Invoca 2026 | Jul 2026 | **US** |
| Share of calls outside business hours | 10.7–12.1% | ServiceTitan (same link) | 2025–26 | **US** |
| Gross margin | 39% of tradies report 21–30%; most report net margins of 6–10% | ServiceTitan AU (link above) | Jun 2025 | AU |
| Receptionist award rate | Clerks Award Level 2, Year 1: A$1,068.40/week | FWC draft determination, https://web-prd.fwc.gov.au/documents/sites/wage-reviews/2024-25/ma000002-wages-draft-2025.pdf | 1 Jul 2025 | AU |
| 2026 award increase | 4.75% | FWC, https://www.fairwork.gov.au/about-us/workplace-laws/annual-wage-review/annual-wage-review-2026 | 2 Jun 2026 | AU |
| Superannuation guarantee | 12% | ATO, https://www.ato.gov.au/businesses-and-organisations/small-business-newsroom/the-final-sg-rate-increase-is-coming-on-1-july | From 1 Jul 2025 | AU |
| Receptionist market rate | A$24.93/hr | Payscale, https://payscale.com/research/AU/Job=Front_Desk_Receptionist/Hourly_Rate | 2025 | AU |
| Virtual receptionist (OfficeHQ) | MyReceptionist from A$35/mo + GST; hybrid AI answering from A$20/mo; call allowances not published | https://www.officehq.com.au/pricing | Nov 2026 | AU |
| Virtual receptionist (Vodafone/TPG) | A$190 for 50 calls, A$340 for 100, A$1,535 for 500, ex GST *(snippet; page wouldn't load)* | answering.vodafone.com.au | 2026 | AU |
| Twilio AU | Local number $3/mo; inbound $0.01/min; outbound to mobile $0.075/min; SMS $0.0515 per segment. Currency isn't stated (US-English page, so probably USD) | https://www.twilio.com/en-us/voice/pricing/au, https://www.twilio.com/en-us/sms/pricing/au | Oct 2026 | Price list |
| Voice AI platforms | ElevenLabs $0.08/min (whether LLM and telephony are included is disputed); Retell $0.07–0.31/min; Vapi $0.05/min platform fee, ≈$0.08–0.13 all-in | https://elevenlabs.io/pricing/agents, https://dupple.com/learn/vapi-vs-retell-ai | Nov 2026 | USD |

**Derived:** a full-time receptionist on the award costs about A$65,180/yr. That is A$1,068.40 × 1.0475 = A$1,119.15/week × 52 = A$58,196, plus 12% super. It excludes payroll tax, workers' comp and leave cover.

### Model (all values below are assumptions, not sourced)

Annual revenue recovered = missed calls per week × share recoverable × booking rate × average job value × 48 working weeks.

- "Share recoverable" means missed calls that are real new-job enquiries and that the AI captures before the caller rings someone else.
- Gross profit is taken at 30%, the top of the ServiceTitan AU band.
- Running cost is A$490/mo support plus about A$400/yr of AI and telephony usage, so roughly A$523/mo. Usage maths for base: 520 calls × 3 min × ~US$0.15/min ≈ US$234/yr.

| | Low | Base | High |
|---|---|---|---|
| Missed calls/week | 5 | 10 | 20 |
| Share recoverable | 30% | 40% | 50% |
| Booking rate | 30% | 40% | 50% |
| Average job value | A$400 (mostly service) | A$900 (mix) | A$1,500 (more installs) |
| Jobs per week | 5×0.3×0.3 = 0.45 | 10×0.4×0.4 = 1.6 | 20×0.5×0.5 = 5 |
| Revenue per week | A$180 | A$1,440 | A$7,500 |
| **Revenue per year** (×48) | **A$8,640** | **A$69,120** | **A$360,000** |
| Gross profit per year (30%) | A$2,592 | A$20,736 | A$108,000 |
| Gross profit per month, less A$523 running | **−A$307** | A$1,205 | A$8,477 |
| Payback on A$3,500 build | Never | 2.9 months | 0.4 months |
| Payback on A$8,000 build | Never | 6.6 months | 0.9 months |

**Use the low case on the site.** It shows honestly that a business missing about 5 calls a week on mostly service work won't recover the cost. Break-even needs about A$523/mo of extra gross profit, which is roughly 4–5 extra service jobs a month at a A$400 job value and 30% margin. Compare the AI running cost (about A$6.3k/yr) with a receptionist (about A$65k/yr).

## 4. Citable Australian statistics

- **43%** of SMEs had adopted AI, Dec 2025–Feb 2026 (down from 45% in Sep–Nov 2025). Trust is the biggest barrier, and 19% don't know how to use AI. NAIC AI Adoption Tracker, https://ai.gov.au/news-and-insights/blog/ai-adoption-insights-december-2025-february-2026
- **40%** of SMEs are adopting AI; **46%** don't intend to within 12 months; **54%** of users say it saves time. MYOB says AI users grow **2.8×** faster. MYOB Business Monitor, 22 Apr 2026, https://itbrief.com.au/story/myob-says-ai-using-smes-are-growing-2-8-times-faster
- **45%** of owners use AI (up from 39% in 2025); users save **1–2 hrs/week**. **27.8%** could only handle a 20% rise in demand by working longer themselves. COSBOA and Square, 16 Oct 2026, https://squareup.com/au/en/press/cosboa-and-square-report-reveals-small-businesses-are-running-on-owner-time
- **62%** say quoting, invoicing or scheduling takes up more of their week than the work itself; **45%** of construction respondents lost work through slow response; **74%** of AI users save at least 1 hr/week and **26%** save 7+ hrs. OpenAI-commissioned, n>1,000, 6 Sep 2026 (link in §1)
- **5.7%** of SMEs under A$5m turnover spend directly on AI; health care **7.4%**. Westpac-DataX, Aug 2026 data, published 13 Nov 2026, https://www.westpac.com.au/news/money-matters/2026/11/which-aussie-businesses-are-leading-the-ai-race/
- Invoices take **22.9 days** to be paid on average and are paid **6.0 days** late (June 2026 quarter). Xero, https://www.xero.com/au/guides/xsbi-late-payments-australia/
- Many owners spend **more than 6 hours a week** on regulatory tasks. COSBOA and CBA Small Business Perspectives 2025, *(snippet via Lawyers Weekly)*: https://www.lawyersweekly.com.au/biglaw/43234-small-firms-remain-optimistic-despite-high-stress-report-reveals
- **2,729,648** actively trading businesses at 30 Jun 2025 (ABS, https://www.abs.gov.au/statistics/economy/business-indicators/counts-australian-businesses-including-entries-and-exits)
- About **40%** of SMEs actively use AI in Q1 2026, and **13%** plan to. NAB *(snippet; the PDF couldn't be read)*: https://news.nab.com.au/content/dam/nab-news/documents/sme-ai-adoption-april-2026.pdf

## 5. Rules and trust topics

- **Privacy Act small business exemption.** It survives for businesses under A$3m turnover. The draft tranche 2 bill (31 Aug 2026) does not remove it (HSF Kramer, Sep 2026, https://www.hsfkramer.com/en_US/insights/2026-09/the-draft-tranche-2-privacy-act-reforms-whats-there-whats-new-and-whats-missing). Health service providers are covered whatever their turnover. That is my understanding of s6D and I haven't checked it here; confirm on oaic.gov.au.
- **Automated decision-making transparency.** New privacy policy rules (APP 1.7–1.9) start 10 Dec 2026, with OAIC guidance (https://www.oaic.gov.au/news/media-centre/new-resources-on-transparency-for-use-of-ai-and-automated-decision-making).
- **Using commercial AI products.** OAIC guidance: don't put personal information into public AI tools. APP 8 covers sending data overseas (https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products; APP 8 guidelines v1.3, Oct 2025). This is the basis for the data-residency FAQ.
- **Spam Act.** Consent, unsubscribe honoured within 5 working days, and a Sender ID register for branded SMS from 1 Jul 2026 (https://business.gov.au/online/promoting-your-business-by-email-or-text-messages). Recent penalty: SpinTel A$653k, Nov 2026 (https://www.acma.gov.au/articles/2026-11/spintel-pays-653k-penalty-spamming-former-customers).
- **Do Not Call Register / telemarketing.** Covered by the Telemarketing and Research Calls Industry Standard 2017. I didn't fetch the ACMA page; matters only for outbound AI calls.
- **Call recording.** The federal Telecommunications (Interception and Access) Act targets interception without the parties' knowledge. In WA, s5 of the Surveillance Devices Act 1998 bans recording private conversations even by a party, unless every principal party consents or the lawful-interests exception applies (https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_45890.htm/$FILE/Surveillance%20Devices%20Act%201998%20-%20%5B02-g0-00%5D.html). Practical answer: announce recording and get consent at the start of every call.
- **Disclosing that the caller is talking to AI.** No Australian rule found for business calls. The only ACMA AI-disclosure rule is in the commercial radio code, effective 1 Jul 2026 (https://www.acma.gov.au/articles/2026-02/ai-disclosure-required-under-new-commercial-radio-rules). Recommend disclosing anyway as best practice.
- **Guidance for AI Adoption.** Released 21 Oct 2025; it replaces the Voluntary AI Safety Standard's 10 guardrails with 6 practices (https://www.industry.gov.au/publications/guidance-for-ai-adoption).

## 6. Programs

- **Digital Solutions (ASBAS) Round 3.** More than A$25m over 5 years. Up to 5 hours of one-on-one advice for a small fee, for businesses under 20 staff. Still active in Aug 2026 (https://business.gov.au/digitalsolutions; ministerial release 3 Aug 2026).
- **AI Adopt Centres.** Free training and roadmaps, but limited to SMEs in National Reconstruction Fund priority sectors. No 2026 funding update found (https://business.gov.au/expertise-and-advice/ai-adopt-centres).
- **$20k instant asset write-off.** Made permanent from 1 Jul 2026 for turnover up to A$10m. Royal Assent status unclear (https://www.ato.gov.au/businesses-and-organisations/small-business-newsroom/20000-instant-asset-writeoff-iawo-here-to-stay). Whether services or a software build qualify is a question for an accountant.
- **WA SBDC Small Business Growth Grants.** 50% match up to A$10k for expert services. Round 1 is closed and a second round is planned (https://www.wa.gov.au/government/media-statements/Cook%20Labor%20Government/Small-businesses-set-to-grow-with-funding-boost-20260327).
- **WA Local Capability Fund, Digital Transformation round.** Up to A$25k or A$50k; the fund is currently under review (https://www.wa.gov.au/government/publications/local-capability-fund-digital-transformation-round).

## 7. Top 10 content and work-example ideas

1. **Flagship case: "What missed calls cost an Australian air-con business."** Use the low/base/high model with an interactive calculator, and show the losing low case openly.
2. **"AI receptionist vs a real receptionist vs an answering service (AU 2026 costs)."** Award rate plus super against OfficeHQ/Vodafone pricing against per-minute AI costs.
3. **Integration pages:** ServiceM8 + Xero + AI call answering; Simpro / AroFlo + HubSpot; Fergus via Zapier. All three have connectors I confirmed.
4. **"Plumbing after-hours enquiry system."** Uses the 10.7–12.1% out-of-hours call share (US) and the 21% of callers who immediately call someone else (US).
5. **Construction / renovation "speed to lead" page** built on the 45% AU figure, extending the existing construction CRM case study.
6. **Cliniko + Make no-show reminder and recall workflow for clinics.** Must include health privacy notes.
7. **"Is it legal to record calls with AI in WA?"** A trust page covering the Surveillance Devices Act, consent scripts and whether to disclose AI.
8. **"Privacy Act and AI for businesses under A$3m"** (exemption kept, ADM rules from 10 Dec 2026, APP 8, data residency).
9. **"Getting paid faster: quote and invoice follow-up with Xero"** (22.9 days to pay, 6.0 days late; 62% say admin outweighs the work).
10. **"Funding your first AI project"** (Digital Solutions, WA growth grants, the $20k write-off).

## 8. Gaps and low-confidence items

- **No published Australian measure of missed-call rates or voicemail behaviour.** Every call-behaviour figure in the model is US. Australian vendor claims ("40% unanswered", "$342k a year") have no source and should not be used.
- **Not found:** HVAC repair call-out fees, commercial maintenance contract values, and seasonality data (only anecdotes).
- **Job prices come from guides of uneven quality.** The CHOICE ducted figures date from 2023. The service-visit price comes from a vendor blog.
- **IBISWorld counts are inconsistent** across its own pages (plumbing 28,615 vs 32,067). I couldn't open ABS counts at ANZSIC class level.
- **Vendor customer counts** for ServiceM8, Cliniko, Halaxy, MYOB, LEAP and the legal and NDIS products were not found. API/Zapier status was not checked for Smokeball, Actionstep, Clio, Rex, VaultRE, Console, Brevity or the telephony products.
- **Pricing caveats:**
  - Twilio's currency isn't stated on its page.
  - Vodafone/TPG answering prices come from search summaries, because the page wouldn't load.
  - The 2026 Level 2 award rate is my own calculation from a 2025 *draft* rate.
  - ElevenLabs' all-in per-minute cost is disputed.
- **Not found at all:** Telstra, Deloitte Access Economics, CSIRO, Salesforce AU, and Reddit/Whirlpool complaint threads. The search tool didn't index any forum threads.
