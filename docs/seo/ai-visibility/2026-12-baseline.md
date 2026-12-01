# AI visibility baseline, December 2026 (day 0)

Run on 1 December 2026, before any off-site listing in `docs/seo/offsite-kit.md` went live (only Bing Webmaster Tools is ticked).

**Read this first.** No AI assistant could be reached programmatically today, so this is a **search proxy baseline, not an AI answer baseline**. It shows which pages one web search index surfaces for the 25 panel prompts. It does not show what ChatGPT, Perplexity, Gemini, Google AI Mode or Copilot say. Those five engines are still unmeasured.

Headline numbers from the proxy:

- bajwaa.dev or Shahzaib Bajwa mentioned: **0 of 25 prompts** (0 of 428 links).
- The two brand prompts (24 and 25) returned nothing about the business or the founder.
- The index does hold bajwaa.dev pages, but an old copy: founder spelled "Shahzeb", positioned as B2B lead response, no mention of Australia.
- Paid spend: US$0.

---

## 1. Method

### Date

1 December 2026. Each prompt was run once.

### Engines measured

None of the five engines in the panel.

### Engines not measured, and why

| Engine | Measured | Why not |
| --- | --- | --- |
| ChatGPT (search on) | No | Both programmatic routes were blocked (see below) |
| Perplexity | No | Same |
| Gemini | No | Same |
| Google AI Mode | No | Only reachable through treg, which was signed out |
| Microsoft Copilot | No | Only reachable through treg, which was signed out |

The two routes tried:

1. **AgentGrown** (`ai_visibility`, `ai_visibility_check`, `ai_visibility_prompts`). The account holds one site, konnexsolutions.com. Asking for bajwaa.dev returned the error "No site bajwaa.dev on this account". I did not add the site, did not change any setting, and did not run bajwaa.dev prompts against the other site's allowance. For the record, the account shows 12 of 100 tracked prompts in use, and the tool covers ChatGPT and Perplexity by default with Gemini and Claude optional. It does not cover Google AI Mode or Copilot.
2. **treg.** Catalogue search works while signed out and shows the endpoints exist (listed in section 5). Every call was refused with "not signed in, or this token is invalid or expired". The treg command line tool (version 0.27.0) gave the same result. I did not re-authorise it because that is a sign-in only the owner can do.

### What was run instead (the proxy)

- Tool: the built-in WebSearch tool, standard mode.
- Input: each of the 25 prompts, word for word, once.
- Output recorded: the ranked list of links (428 in total, 180 distinct domains) and the tool's short machine-written summary of those links.
- Extra checks: one search limited to bajwaa.dev to see what the index holds, and a fetch of the live home, about and pricing pages, `robots.txt` and `llms.txt`.

### Limits of the proxy

- **It is not an AI assistant answer.** Treat every row as "what the open web surfaces", not "what an assistant recommends".
- **It searches from the United States.** Two prompts were misread because of that. Prompt 6 read "WA" as Washington State. Prompt 7 read "on the tools" as software tool calls. An Australian user would probably not get those results.
- **One index only.** The research file notes that Claude's search is reported to draw on Brave. If that holds, this proxy is closest to what Claude sees and furthest from Google AI Mode and Gemini. That is an inference, not something I confirmed.
- **One run.** Results change between runs.
- **"Businesses named"** comes from link titles and the tool's summary. Order is the order the summary or the links gave them. It is not a recommendation ranking.
- **Reddit and YouTube returned zero links** across all 25 prompts. The research file says both are heavily cited by Google's AI features and Perplexity, so their absence here says more about this index than about those engines.

---

## 2. Results table

One row per prompt. Engine is the same for every row: **WebSearch proxy (US, 1 Dec 2026)**. Full URLs for every row are in Appendix A. Numbers in brackets are link counts.

| # | Prompt | Engine | bajwaa.dev or Shahzaib Bajwa mentioned | Businesses named, in order | Domains returned, in order | Anything wrong about bajwaa.dev |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Who can set up an AI receptionist for my air conditioning business in Australia? | WebSearch proxy | No | TradieBuddy AI, an unnamed vendor behind a Tally intake form, Sophiie, Trillet, Podium, JustCall, ElevenLabs, My AI Front Desk | tradiebuddyai.pages.dev (1), sophiie.ai (3), trillet.ai (2), podium.com.au (1), elevenlabs.io (1), justcall.io (1), myaifrontdesk.com (3), tally.so (1), achrnews.com (1) | Not mentioned |
| 2 | Best AI automation agency in Perth | WebSearch proxy | No | Agentrix, Forge & Lever, Source Digital, Dilate, a GitLab-hosted page calling itself Claude AI Automation. List pages: Cipher Projects guide, DesignRush Perth ranking | cipherprojects.com (1), dilate.com.au (2), designrush.com (2), Semrush Agency Partners directory (8), gitlab.io microsite (1), clutch.co (2) | Not mentioned |
| 3 | AI consultant for small business in Western Australia | WebSearch proxy | No | wa-i, AI Applied, Limitless Devs, Blue Seas AI Consulting. Also linked: Every Day AI with Graham, AI Advancements, Optimise AI Consulting, Lilach Bullock, 13Labs, Forge & Lever | aidirectory.industry.gov.au (6), whittlesea.vic.gov.au (1), lilachbullock.com (3), goodfirms.co (1), smallbusiness.wa.gov.au (1), clutch.co (2), aiapplied.pages.dev (1), 13labs.au (1), enterprisedna.co (1), forge-and-lever.pages.dev (1) | Not mentioned |
| 4 | How much does AI automation cost for a small business in Australia? | WebSearch proxy | No | No agency or consultant named. Publishers only: IT Brief, Employment Hero, QuickBooks, SmartCompany, NAB, Deloitte, Asana, Small Business Development Corporation WA, Canberra Times | itbrief.com.au (2), employmenthero.com (3), quickbooks.intuit.com (1), smartcompany.com.au (1), business.nab.com.au (1), deloitte.com (1), asana.com (5), smallbusiness.wa.gov.au (1), canberratimes.com.au (1) | Not mentioned. Note: the tool found no dollar range for setup or running costs on any of these pages |
| 5 | AI receptionist cost in Australia compared to a human receptionist | WebSearch proxy | No | HeyRosie named in the summary. Vendors behind the links: VocPhone, Stronk AI, Trillet, Binary Elements, Yindi AI, CloudTalk, Sophiie. Seven of 16 links are dev.to posts by two authors | dev.to (7), vocphone.com (1), stronk-ai.netlify.app (1), capterra.com.au (1), bluehost.com (1), trillet.ai (1), binaryelements.com (1), yindi-ai.pages.dev (1), cloudtalk.io (1), sophiie.ai (1) | Not mentioned |
| 6 | Is it legal to record phone calls with an AI receptionist in WA? | WebSearch proxy | No | None relevant. Every result is about Washington State in the US | recordinglaw.com (1), leg.wa.gov Washington State (4), justia.com (2), washingtonlawhelp.org (3), clym.io (1), trellus.ai (1), calilio.com (1), recording-law.vercel.app (1), rcfp.org (1), convoso.com (1), dialzara.com (1) | Not mentioned. Prompt misread as a US question |
| 7 | How do I stop missing calls while I'm on the tools? | WebSearch proxy | No | None relevant. Results are support threads about software tool calls | forum.cursor.com (3), community.retellai.com (1), forums.sketchup.com (1), support.vapi.ai (9), techyorker.com (1), zuplo.com (1), elevenlabs.io (1) | Not mentioned. Prompt misread; no trades result at all |
| 8 | Who can connect ServiceM8 to Xero and automate quotes? | WebSearch proxy | No | No consultant or agency named. Zapier, ServiceM8 and Xero only | zapier.com (6), servicem8.com (6), apps.xero.com (2) | Not mentioned |
| 9 | ServiceM8 AI receptionist options | WebSearch proxy | No | ServiceM8 Phone Agent, LANA Software, NextPhone, Optiphone, Agentzap, Smith.ai. Also linked: JustCall, Moneypenny | servicem8.com (6), open.edu (1), sagnikbhattacharya.com (3), agentzap.ai (1), simPRO marketplace (1), atelierlabs-site-preview.pages.dev (1), website-dit.pages.dev (1), getnextphone.com (1), justcall.io (1), moneypenny.com (1) | Not mentioned |
| 10 | simPRO automation consultant Australia | WebSearch proxy | No | AutoM8 Me, revIQ (listed as Crystalliq Pathways), OpsMesh, Platinum Consultants, TradiePad. Also linked: Harper & Vale, goME Consulting | partners.simprogroup.com (11), builtin.com (6), fiverr.com (1), levelequity.com (1), contra.com (1) | Not mentioned |
| 11 | Cliniko automation for reminders and recalls | WebSearch proxy | No | Cliniko (built in), Make, DataFlows SMS, CRMConnect (via Apiant posts), Cliniq Apps, ProDesk. Also linked: Peptalkr, HealthEngine, Nookal, Podium | cliniko.com (9), apiant.com (2), make.com (1), healthengine.com.au (1), nookal.com (2), cliniqapps.com (1), sagnikbhattacharya.com (1), podium.com (1) | Not mentioned |
| 12 | We need to integrate Xero with HubSpot. Who can build this in Australia? | WebSearch proxy | No | No Australian builder named. Apps only: Data Sync by HubSpot, Xero's HubSpot CRM integration, SyncHub, SyncQ | apps.xero.com (11), ecosystem.hubspot.com (4), knowledge.hubspot.com (4) | Not mentioned |
| 13 | HubSpot Xero integration problems | WebSearch proxy | No | None. HubSpot's own help pages (18 of 19 links) and one Xero App Store review page | knowledge.hubspot.com (18), apps.xero.com (1) | Not mentioned |
| 14 | AI for plumbers in Australia | WebSearch proxy | No | Sophiie, Sandlabs, 13Labs, PlumberAI (a UK product). Also linked: TradieBuddy AI, Enterprise DNA | capterra.com.au (1), region.com.au (2), tradiebuddyai.pages.dev (1), 13labs.au (6), sophiie.ai (2), sandlabs.com.au (1), enterprisedna.co (2) | Not mentioned |
| 15 | AI for builders and renovators Australia | WebSearch proxy | No | No agency named in the summary. Linked: HIA, Procore, PlanRadar, Buildern, RosterElf, The Good Builder, Dahlsens, TradieBuddy AI, Enterprise DNA | hia.com.au (2), eldersrealestate.com.au (1), uts.edu.au (1), procore.com (2), planradar.com (1), raywhite.com (1), buildern.com (2), rosterelf.com (2), thegoodbuilder.com.au (1), dahlsens.com.au (1), tradiebuddyai.pages.dev (1), enterprisedna.co (1), propertycouncil.com.au (1) | Not mentioned |
| 16 | Business process automation consultant Perth | WebSearch proxy | No | Alphavima Technologies, 13Labs, Flowtivity, BIZ-LYNX Technology, Fujifilm Business Innovation Australia, Lilach Bullock. Also linked: Austin Technology, Nexia Australia | alphavima.com (2), 13labs.au (2), fujifilm.com (5), lilachbullock.com (2), clutch.co (2), gitlab.io microsite (1), nexia.com.au (1), tungstenautomation.com (1), austintechnology.com.au (1), biz-lynx.com.au (1), flowtivity.ai (1), supportperthwebsitev2.pages.dev (1) | Not mentioned |
| 17 | n8n consultant Australia | WebSearch proxy | No | Osher Digital, 13Labs, Spruik Digital, n8nLogic, Cloudvox, Tecala, Syncbricks. Also linked: Hyphn, Automation Consulting Pty Ltd, Orbweva, Sandlabs, Lilach Bullock | osher.com.au (2), g2.com (1), freelancer.com.au (1), upwork.com (2), 13labs.au (1), tecala.com.au (1), community.n8n.io (2), fiverr.com (2), twine.net (1), linkedin.com (1), cipherprojects.com (2), goodspeed.studio (1), goodfirms.co (2), designrush.com (1), lilachbullock.com (1), aidirectory.industry.gov.au (1), sandlabs.com.au (1) | Not mentioned |
| 18 | What does an AI audit for a small business include? | WebSearch proxy | No | No Australian business. Lilach Bullock, IBM, PwC, TechTarget, Sagnik Bhattacharya, Peerbits, AI Impact Maine, Bushe | lilachbullock.com (3), ibm.com (2), pwc.com (1), techtarget.com (3), superlawyers.com (1), sagnikbhattacharya.com (2), entrepreneur.com (1), searchatlas.com (1), redwerk.com (1), peerbits.com (1), aiimpactmaine.pages.dev (1), adventuremedia.ai (1), bushe.co (1) | Not mentioned. Prices in the results are US figures, none in AUD |
| 19 | Is AI worth it for a small trades business? | WebSearch proxy | No | Enterprise DNA, Cogent Analytics, Housecall Pro, ServiceTitan. Also linked: simPRO blog, Kiplinger, Wipfli | enterprisedna.co (1), linkedin.com (1), wral.com (2), servicetitan.com (1), cogentanalytics.com (1), aol.com (1), kiplinger.com (1), housecallpro.com (4), simprogroup.com (1), designingbuildings.co.uk (1), wipfli.com (1), contractormag.com (1), consultancy.uk (1) | Not mentioned. Results are mostly US and UK |
| 20 | Missed call text back service Australia | WebSearch proxy | No | Tradie Texts, BizEdge Missed-Call Text-Back, MissedCalls, Ringback, BeepBack, Telstra MessageBank, SpinTel | getapp sites (4), telstra.com.au (3), softwareadvice.com.au (3), capterra.com.au (1), capterra.com (1), spintel.net.au (2) | Not mentioned |
| 21 | AI implementation agency for Australian small businesses | WebSearch proxy | No | Sunburnt AI, Optimise AI Consulting, Hourglass AI, Obiquitech, Works HQ, Melbourne AI Agents, Balmer Agency, SMEC AI. Also linked: Blue Seas AI Consulting, AI Lab Australia, Dotsquares, Liquid Digital | aidirectory.industry.gov.au (8), clutch.co (2), dotsquares.com (1), hp.com (1), itbrief.com.au (1), lilachbullock.com (1), csiro.au (1), businessfranchiseaustralia.com.au (1), deloitte.com (1) | Not mentioned. This is the prompt closest to the site's own home page title |
| 22 | Privacy Act automated decision making small business 2026 | WebSearch proxy | No | None. Law firms and publishers: Lawpath, Sprintlaw, SecurityBrief, Bitdefender, WA Office of the Information Commissioner, Digit, Mondaq, Coleman Greig, Thomsons, Gilbert + Tobin, HWL Ebsworth, Maddocks, All IT Services | lawpath.com.au (5), sprintlaw.com.au (2), securitybrief.com.au (1), bitdefender.com (1), wa.gov.au (2), digit.business (1), mondaq.com (1), colemangreig.com.au (1), thomsons.com.au (1), gtlaw.com.au (1), hwlebsworth.com.au (1), maddocks.com.au (1), allitservices.com.au (1) | Not mentioned |
| 23 | AI lead follow up for service businesses Australia | WebSearch proxy | No | LocaliQ (Dash), ReceptFlow, HeffCo Convert, Sellstack AI, an unnamed agency with published monthly plans. Also linked: Profit AI Lab, Conduce Media, Media Booth, Enterprise DNA | localiq.com (2), aidirectory.industry.gov.au (1), sourceforge.net (1), cal.com (1), softwareadvice.com.au (1), capterra.com.au (1), heffco.odoo.com (1), conducemedia.com.au (1), app.gohighlevel.com (3), sortlist.com (1), ai-ays.pages.dev (1), mediabooth.com.au (1), skool.com (1), caiflow.netlify.app (1), enterprisedna.co (1) | Not mentioned |
| 24 | What is bajwaa.dev? | WebSearch proxy | No | Nothing about bajwaa.dev. Unrelated: baji.dev, GitHub users devbajwa and fahadBajwaa, a portfolio at saad-ali-bajwa.is-a.dev | github.com (5), builtwith.com (1), saad-ali-bajwa.is-a.dev (1), ipaddress.com (1), gitlab.com (2), dev.to (2) | Nothing wrong stated, because nothing was stated. The tool said it could not tell what bajwaa.dev is |
| 25 | Who is Shahzaib Bajwa? | WebSearch proxy | No | Nothing about the founder. Other people: a Shoaib Bajwa trademark owner, Sultan Bajwa, Ali Zia Bajwa, several cricketers named Shahzaib | justia.com (1), espncricinfo.com (2), wisden.com (2), linkedin.com (2), Wikipedia (3), pcb.com.pk (1), goodreads.com (1), aajtak.in (2), wikiwand.com (1), imdb.com (1) | Nothing wrong stated. Risk: an assistant could confuse him with another person of a similar name |

### Extra check: what the index holds for bajwaa.dev

A search limited to bajwaa.dev returned 8 pages (listed in Appendix B). The index copy is out of date compared with the live site.

| Item | In the search index | On the live site (fetched 1 Dec 2026) |
| --- | --- | --- |
| Home page title | AI Lead Response & Workflow Automation | AI Implementation Agency for Australian SMEs |
| About page title | About **Shahzeb** Bajwa | About **Shahzaib** Bajwa and bajwaa.dev |
| Audience | B2B sales and operations teams, per the tool's summary | Australian small businesses |
| Australia | Not mentioned, per the tool's summary | In the title and description |
| Offer | A fixed-price 5-day workflow package, per the tool's summary. That phrase is not in the current site source | Free call, A$1,000 audit, builds from A$3,500, support from A$490 a month |
| Pricing page | Not among the 8 pages returned | Live at /pricing |

So the only wrong facts found about bajwaa.dev today are stale ones: the founder's name spelled "Shahzeb", the old B2B positioning, and an old offer. No made-up office and no wrong price appeared anywhere.

Other live-site facts: `robots.txt` allows all crawlers except `/api/`. `/llms.txt` returns 404, so there is no llms.txt file.

---

## 3. Who wins

All counts are from the proxy: 25 prompts, 428 links, 180 distinct domains.

### Businesses surfaced most often

| Business | Prompts (of 25) | Links | Which prompts | How it gets there |
| --- | --- | --- | --- | --- |
| Lilach Bullock (lilachbullock.com) | 5 | 10 | 3, 16, 17, 18, 21 | Topic pages that match the prompt wording, such as an AI consultant Perth page and an AI audit page. The tool's summary describes a remote consultant, not a Perth one |
| Enterprise DNA (enterprisedna.co) | 5 | 6 | 3, 14, 15, 19, 23 | Guides on the Australian AI consulting market and AI for trades |
| 13Labs (13labs.au) | 4 | 10 | 3, 14, 16, 17 | Many service by city pages. Melbourne based, per its own page |
| Sophiie (sophiie.ai) | 3 | 6 | 1, 5, 14 | News posts on AI receptionists for trades |
| TradieBuddy AI (tradiebuddyai.pages.dev) | 3 | 3 | 1, 14, 15 | One page per trade on free hosting |
| Sagnik Bhattacharya (blog) | 3 | 6 | 9, 11, 18 | Comparison posts on trades and clinic software |
| Trillet | 2 | 3 | 1, 5 | HVAC page and cost comparison post |
| Forge & Lever | 2 | 2 | 2, 3 | Clutch profile and its own Perth page |
| Cipher Projects | 2 | 3 | 2, 17 | City comparison guides (Perth, Sydney, Melbourne) |
| Sandlabs | 2 | 2 | 14, 17 | Trades guide with a cost table, and an agency page |
| Optimise AI Consulting, Blue Seas AI Consulting | 2 each | 2 each | 3, 21 | Both through the government AI Directory only |
| JustCall, Podium | 2 each | 2 each | 1 and 9; 1 and 11 | Vendor pages |

No single business dominates. The most any one name reached is 5 of 25 prompts.

### Domains with the most links

| Domain | Links | Prompts | Type |
| --- | --- | --- | --- |
| knowledge.hubspot.com | 22 | 2 | Vendor help centre |
| aidirectory.industry.gov.au | 16 | 4 | Government directory |
| apps.xero.com | 14 | 3 | Vendor app store |
| servicem8.com | 12 | 2 | Vendor site and help centre |
| partners.simprogroup.com | 11 | 1 | Vendor partner directory |
| lilachbullock.com | 10 | 5 | Consultant site |
| 13labs.au | 10 | 4 | Agency site |
| dev.to | 9 | 2 | Community blog platform |
| cliniko.com | 9 | 1 | Vendor site |
| clutch.co | 8 | 4 | Directory |
| Semrush Agency Partners | 8 | 1 | Directory |

### Third-party sources by type

| Type | What showed up | Links | Prompts |
| --- | --- | --- | --- |
| **Government directory** | National AI Centre AI Directory. Eight of 17 links on prompt 21 and six of 18 on prompt 3 | 16 | 3, 17, 21, 23 |
| **Agency directories** | Clutch (8), Semrush Agency Partners (8), DesignRush (3), GoodFirms (3), G2 (1), Sortlist (1) | 24 | 2, 3, 16, 17, 21, 23 |
| **Software directories** | Capterra, GetApp, Software Advice. These list products, not service firms | 13 | 5, 14, 20, 23 |
| **Vendor partner and app pages** | simPRO partner directory and marketplace (12), Xero App Store (14), HubSpot help and ecosystem (26), ServiceM8 (12), Cliniko connected apps (9), Zapier templates (6), Make (1), n8n community (2) | 82 | 8, 9, 10, 11, 12, 13, 17 |
| **List articles** | Cipher Projects city guides (3), Goodspeed list of n8n agencies (1), Business Franchise Australia article on AI automation agencies (1), JustCall list of AI receptionists for HVAC (1) | 6 | 2, 9, 17, 21 |
| **Freelance marketplaces** | Fiverr (3), Upwork (2), Freelancer (1), Contra (1), Twine (1) | 8 | 10, 17 |
| **LinkedIn** | One company page and three personal profiles. Two of the profiles are other people on prompt 25 | 4 | 17, 19, 25 |
| **Reddit** | None | 0 | None |
| **YouTube** | None | 0 | None |
| **News and trade media** | IT Brief (3), SmartCompany (1), Canberra Times (1), SecurityBrief (1), Region (2), HIA (2) | 10 | 4, 14, 15, 21, 22 |
| **Small sites on free hosting** | 13 different sites on pages.dev, netlify.app, gitlab.io or vercel.app | 16 | 11 of the 25 prompts |

Three things stand out.

1. **Vendor pages own the integration prompts.** Prompts 8, 12 and 13 returned only Zapier, ServiceM8, Xero and HubSpot. No consultant was named for any of them. For prompt 12 the tool said outright that it found no named Australian builder.
2. **The lists the off-site kit plans to pitch did not appear.** That's Heaps and Workvolve were in none of the 25 result sets. Cipher Projects was in two.
3. **Small new sites do get in.** Sites on free hosting appeared for 11 of 25 prompts. So being small is not what keeps bajwaa.dev out of this index. A stale index copy and page wording are the more likely gaps. That is my reading, not a measured cause.

---

## 4. What that implies

### The 10 sources bajwaa.dev most needs to appear on

Ranked by how often each surfaced in this proxy, then by how reachable it is. The research file's cautions still apply to each.

| Rank | Source | Evidence from this run | Route in |
| --- | --- | --- | --- |
| 1 | **National AI Centre AI Directory** (aidirectory.industry.gov.au) | 16 links across 4 prompts. The biggest single third-party source for "consultant" and "agency" prompts | Needs the ABN. The research file says new registrations are paused, so check monthly and apply the day it reopens |
| 2 | **Clutch** | 8 links across 4 prompts: profiles plus the Australian AI consulting category pages | Already in the kit for week 1. Reviews matter for category placement |
| 3 | **DesignRush** Perth AI page | Returned for prompt 2 (two pages) and prompt 17 | Free profile only, as the kit says |
| 4 | **GoodFirms** | Company profiles returned for prompts 3 and 17 | Free profile only |
| 5 | **Cipher Projects comparison guides** (Perth first) | The first link for prompt 2, and two more for prompt 17 | Evidence-based inclusion email from the kit. Never pay |
| 6 | **simPRO partner directory** (partners.simprogroup.com) | 11 of 20 links on prompt 10. It owns that prompt | The research file lists the simPRO programme as unverified. Check what partner status requires before spending time on it |
| 7 | **ServiceM8 partner listing** | ServiceM8's own pages took 12 links across prompts 8 and 9 | The kit's rule holds: only after the first ServiceM8 client |
| 8 | **Zapier and Make public templates and partner pages** | Zapier templates were 6 of 14 links on prompt 8. Make appeared on prompt 11. n8n community threads on prompt 17 | Publish the three real templates the kit already lists, each linking to bajwaa.dev. Apply for partner status only where you deliver on the tool |
| 9 | **LinkedIn company page and one canonical founder profile** (plus one canonical GitHub) | Prompt 25 returned LinkedIn profiles of other people. Prompt 24 returned GitHub profiles of other Bajwas | Week 1 kit items. Use the exact name "Shahzaib Bajwa" and the bajwaa.dev link on both |
| 10 | **Australian business and trade media** (SmartCompany, IT Brief, HIA) | Prompt 4 was answered almost entirely by media and reports, none with a price. HIA led prompt 15 | A contributed cost guide with real AUD numbers, per the research file's SmartCompany route |

Lower priority, with reasons:

- **Semrush Agency Partners** took 8 of 16 links on prompt 2, but it is a marketing agency directory and I did not check its entry cost. Verify before acting.
- **Capterra, GetApp and Software Advice** surfaced on 4 prompts but list software products. They are not open to a service firm unless a tool is listed as a product.
- **dev.to** took 7 of 16 links on prompt 5. Republishing the AI receptionist cost guide there with a canonical link back to the site is free and fits the research file's syndication note.
- **That's Heaps and Workvolve** stay on the pitch list because the research file found them in Google results, but this proxy gives no evidence for them.
- **Reddit and YouTube**: no evidence either way from this proxy. The research file's evidence for them relates to other engines.

### On-site changes most likely to earn citations

In order of how directly the proxy supports each one.

1. **Fix the entity first.** The index still has "Shahzeb", the B2B positioning and an old offer. Pick one spelling of the founder's name and use it on the site, LinkedIn URL, GitHub and every profile. The kit's "Decide first" table already lists the duplicate LinkedIn, GitHub and X accounts. Put a plain definition in visible text at the top of the home and about pages, for example: "bajwaa.dev is an AI implementation business for Australian small businesses with 5 to 50 staff, founded by Shahzaib Bajwa." Check that old URLs still in the index (`/ai-implementation-os` and older blog posts on B2B outreach) either carry the new positioning or redirect.
2. **Publish a cost page with an AUD pricing table.** Prompt 4 returned 16 links and not one dollar range. That gap is open. The live `/pricing` page has real prices. Add an answer-first passage that answers the question in the first two sentences, then a table: free call, A$1,000 audit, builds from A$3,500, support from A$490 a month, and typical running costs. Match the wording of the prompt in the heading.
3. **AI receptionist against a human receptionist: one comparison table with sources.** Prompt 5 results are vendor posts with figures that disagree with each other. A table with the wage source, on-costs, and AI monthly costs, each cited, plus the missed-call calculator's method, is the kind of passage that gets quoted.
4. **Spell out Australian terms.** Prompt 6 went to Washington State and prompt 7 to software tool calls. On the call recording guide, write "Western Australia (WA)" and name the WA law in the title, heading and first sentence. On the missed calls page, put "tradie", "missed calls" and "on the tools" in the same opening passage. Engines searching from Australia may not need this, but it costs nothing.
5. **Own the "who can build it" answer for integrations.** No consultant was named for prompts 8 and 12. Each integration page (ServiceM8 to Xero, HubSpot to Xero) should open with a direct answer: what the built-in sync does, what it does not do, and who builds the rest, with a price range.
6. **A problems page for HubSpot and Xero.** Prompt 13 returned HubSpot's own help pages for 18 of 19 links. A page that lists each known limit (invoice edits, currency, tax, payments, sign-in) with the fix for each is a third-party view that the vendor page cannot give.
7. **Define the audit.** Prompt 18 results give US prices and no Australian one. On `/ai-operations-audit`, add a short definition, a numbered list of what is included, what the client receives, and the A$1,000 price in the first screen of text.
8. **Original numbers.** Prompt 19 was answered with US survey figures from software vendors. There is no Australian number in the results. The planned tradie missed-call survey, and real figures from the three case studies, would be the only local data in that space. Use real data only.
9. **Do not copy the city by trade page pattern.** 13Labs earned 10 links with many near-identical location pages. The research file notes Google's policy on scaled content. One Perth page and real industry pages is still the right call.

### llms.txt: any evidence for or against?

- **Evidence for, from this run: none.** No llms.txt file appeared among the 428 links. The site has no llms.txt today (it returns 404), so this run could not test one either.
- **A side observation.** 11 of the 428 links were Markdown versions of ordinary pages (addresses ending in `.md`, from Cursor's forum, Retell's community, SketchUp's forum, ElevenLabs docs, ServiceM8's help centre, simPRO's partner directory and Asana), across 4 prompts. That shows this one index crawls and returns Markdown copies of pages. It does not show they are preferred, and it is about page copies, not the llms.txt index file.
- **Evidence against, from the research file:** Google says the file will not harm or help, about 97% of llms.txt files got zero requests in the Ahrefs sample, and a study of about 300,000 domains found no link between having the file and being cited.
- **Verdict:** nothing here changes the research file's advice. Skip llms.txt, or treat it as a five-minute extra. If you want an experiment, Markdown copies of three to five key pages is the one worth a small test, judged on the January run. Google says they are not needed, so keep it low priority.

---

## 5. How to rerun this (for the 20 December re-check)

20 December is 19 days after this baseline. AI engines are slow to pick up new pages, so expect small movement. The January run is the first fair comparison.

### Step 1: get the real engines working (owner action)

Either route works. Both need the owner.

- **treg.** Sign in again (the error message says to run `treg login`, or re-authorise the treg connector in the client). Then for each prompt call these endpoints, with country set to AU where the endpoint accepts it. Run `catalog_get` on each first to confirm parameters and price.

| Engine | treg endpoint | Listed price per call |
| --- | --- | --- |
| ChatGPT with web search | `cloro.ai-search.chatgpt.scrape` (backup: `dataforseo.x.ai-optimization-chat-gpt-llm-scraper-live-advanced`) | US$0.0028 |
| Gemini | `cloro.ai-search.gemini.scrape` | US$0.0024 |
| Google AI Mode | `cloro.google.serp.ai_mode` | US$0.0024 |
| Perplexity | `perplexity.web.answer.fast` (this is Perplexity's API, not the consumer app, so label it that way) | US$0.01 |
| Copilot | `serpapi.x.bing-copilot` (the catalogue shows no recorded calls, so test one prompt first) | US$0.015 |

  At those prices one full run of 25 prompts on all five engines is about US$0.82. Three runs each, to smooth out variation, is about US$2.45.

- **AgentGrown.** The owner adds bajwaa.dev to the account, then tracks prompts 1 to 23 (the account has 88 of 100 tracked prompts free). Leave prompts 24 and 25 out of tracking because they contain the brand name. Set brand names to "bajwaa.dev", "Shahzaib Bajwa" and "Shahzeb Bajwa". It covers ChatGPT and Perplexity by default, with Gemini optional. It does not cover AI Mode or Copilot.

- **If neither is ready:** run the panel by hand as the kit describes, signed out or in a private window, with location set to Australia.

### Step 2: repeat the proxy the same way

So the two dates can be compared like for like:

1. WebSearch tool, standard mode, each of the 25 prompts word for word, once.
2. One extra search limited to the domain bajwaa.dev, to see whether the index copy has refreshed.
3. Record the links in order, as in Appendix A.

### Step 3: record

- Save as `docs/seo/ai-visibility/2026-12-20-recheck.md`. Use the same table columns as section 2, one row per prompt per engine.
- For each real engine row add: position of bajwaa.dev among the businesses named, which bajwaa.dev page was cited, and any wrong fact.
- Quote answers sparingly and never fill a gap with a guess. If an engine fails, write "not measured" and why.

### Step 4: compare against this file

| Check | Day 0 value |
| --- | --- |
| Mention rate on the proxy | 0 of 25 |
| Prompt 24 finds bajwaa.dev | No |
| Prompt 25 finds the founder | No |
| About page title in the index | "About Shahzeb Bajwa" (stale) |
| `/pricing` in the index | Not among the 8 pages returned |
| bajwaa.dev pages returned by a domain-limited search | 8 |
| Third-party pages naming bajwaa.dev in any result set | 0 |
| Real engines measured | 0 of 5 |

---

## Appendix A: every URL returned, by prompt

WebSearch proxy, 1 December 2026, in the order returned.

**1. Who can set up an AI receptionist for my air conditioning business in Australia?**
1. https://tradiebuddyai.pages.dev/ai-for-hvac.html
2. https://www.sophiie.ai/news/the-advantages-of-ai-support-for-hvac-teams-during-peak-season-call-spikes
3. https://sophiie.ai/news/ai-for-aircon-technicians-smoother-schedules-faster-dispatch
4. https://trillet.ai/receptionist/industries/hvac
5. https://www.podium.com.au/article/ai-voice-csr
6. https://trillet.ai/blogs/ai-answering-service-for-hvac
7. https://elevenlabs.io/ai-answering-service/hvac
8. https://justcall.io/product/ai-voice-agent/hvac/
9. https://www.sophiie.ai/news/ai-receptionist-helping-tradies-respond-faster
10. https://www.myaifrontdesk.com/blogs/revolutionize-your-hvac-business-with-an-ai-virtual-receptionist-c82d4
11. https://tally.so/r/eq2QYE
12. https://www.achrnews.com/articles/163947-how-virtual-operators-are-transforming-daily-operations-for-residential-hvac-businesses
13. https://www.myaifrontdesk.com/blogs/boost-your-business-ai-phone-answering-service-for-hvac-company-success-0238c
14. https://www.myaifrontdesk.com/features/ai-receptionist-for-hvac-services

**2. Best AI automation agency in Perth**
1. https://www.cipherprojects.com/guides/australia/perth/best-ai-business-automation-companies/
2. https://www.dilate.com.au/business-automation/
3. https://www.dilate.com.au/?p=75961
4. https://www.designrush.com/agency/ai-companies/au/perth
5. https://agencies.semrush.com/list/ai-optimization/perth
6. https://agencies.semrush.com/list/marketing-automation/perth/enterprise-business/
7. https://perth-ai-automation-agency-2026-02-17-fgtv0-961d5d.gitlab.io
8. https://agencies.semrush.com/list/marketing-automation/perth/mid-business/
9. https://agencies.semrush.com/ko/list/marketing-automation/perth/?page=1
10. https://tr.semrush.com/agencies/list/marketing-automation/perth/enterprise-business
11. https://clutch.co/profile/source-digital
12. https://agencies.semrush.com/list/marketing-automation/perth/small-business
13. https://agencies.semrush.com/list/marketing-automation/western-australia
14. https://nl.semrush.com/agencies/list/marketing-automation/perth/mid-business
15. https://www.designrush.com/agency/software-development/au/perth?industry=ai
16. https://clutch.co/profile/forge-lever

**3. AI consultant for small business in Western Australia**
1. https://aidirectory.industry.gov.au/organisation/wa-i-p2p-digital-pty-ltd
2. https://www.whittlesea.vic.gov.au/Business/Business-directory/Bizualize
3. https://aidirectory.industry.gov.au/organisation/blue-seas-ai-consulting
4. https://www.lilachbullock.com/ai-consultant-perth/
5. https://aidirectory.industry.gov.au/organisation/every-day-ai-with-graham
6. https://www.goodfirms.co/company/ai-applied-australia
7. https://aidirectory.industry.gov.au/organisation/ai-advancements
8. https://aidirectory.industry.gov.au/organisation/optimise-ai-consulting
9. https://www.smallbusiness.wa.gov.au/templates-tools-guides/guides/using-ai-in-your-business
10. https://www.lilachbullock.com/?p=91931
11. https://aidirectory.industry.gov.au/organisation/limitless-devs
12. https://clutch.co/profile/small-business-au
13. https://aiapplied.pages.dev/services/ai-consulting
14. https://www.13labs.au/locations/perth/consulting
15. https://enterprisedna.co/resources/blog/au-ai-consulting-market
16. https://forge-and-lever.pages.dev/ai-consulting-perth
17. https://www.lilachbullock.com/?p=195150
18. https://clutch.co/au/consulting/ai?page=4

**4. How much does AI automation cost for a small business in Australia?**
1. https://itbrief.com.au/story/australian-smes-warned-of-hidden-ai-costs-as-agents-spread
2. https://employmenthero.com/news/why-small-australian-businesses-are-getting-left-behind-on-ai/
3. https://quickbooks.intuit.com/au/blog/news/ai-impact-report-australia-2026/
4. https://www.smartcompany.com.au/artificial-intelligence/ai-bill-shock-small-businesses/
5. https://business.nab.com.au/tag/business/business-pulse--july-2026
6. https://employmenthero.com/news/smes-can-no-longer-afford-to-do-things-the-old-way/
7. https://www.deloitte.com/content/dam/assets-zone1/au/en/docs/services/economics/artificial-intelligence-edge-small-medium-businesses.pdf
8. https://employmenthero.com/news/ai-small-businesses-australia-start-using-ai-now/
9. https://asana.com/pl/resources/ai-crossroads-small-medium-businesses-australia
10. https://asana.com/id/resources/ai-crossroads-small-medium-businesses-australia
11. https://asana.com/ja/resources/ai-crossroads-small-medium-businesses-australia.md
12. https://itbrief.com.au/story/ai-adoption-could-add-aud-93-billion-report-finds
13. https://www.smallbusiness.wa.gov.au/templates-tools-guides/guides/using-ai-in-your-business
14. https://asana.com/sv/resources/ai-crossroads-small-medium-businesses-australia
15. https://www.canberratimes.com.au/story/9373043/ai-could-take-real-weight-off-small-business/
16. https://asana.com/resources/ai-crossroads-small-medium-businesses-australia

**5. AI receptionist cost in Australia compared to a human receptionist**
1. https://dev.to/theautomate/ai-phone-answering-cost-australia-the-real-2026-number-6bo
2. https://dev.to/theautomate/your-receptionist-costs-55000-a-year-80-of-those-calls-ai-can-handle-5451
3. https://dev.to/jahanzaibai/virtual-receptionist-sydney-real-pricing-your-options-and-the-ai-version-most-businesses-havent-1mf2
4. https://vocphone.com/features/news/ai-receptionist-vs-human-receptionist-cost-australia
5. https://dev.to/jahanzaibai/virtual-receptionist-australia-real-aud-pricing-your-options-and-the-ai-version-most-businesses-486o
6. https://dev.to/jahanzaibai/virtual-receptionist-perth-real-pricing-your-options-and-the-ai-version-most-businesses-havent-571i
7. https://dev.to/jahanzaibai/virtual-receptionist-melbourne-real-pricing-your-options-and-the-ai-version-most-businesses-2haf
8. https://dev.to/jahanzaibai/virtual-receptionist-brisbane-real-pricing-your-options-and-the-ai-version-most-businesses-2414
9. https://stronk-ai.netlify.app/blog/ai-receptionist-vs-human-receptionist
10. https://www.capterra.com.au/software/1102648/AI-Receptionist
11. https://www.bluehost.com/blog/?p=279829
12. https://trillet.ai/blogs/ai-phone-answering-vs-human-receptionist
13. https://binaryelements.com/current-ai-insights/2025/12/05/ai-receptionist-cost-australia-2025
14. https://yindi-ai.pages.dev/blog/ai-receptionist-vs-human-receptionist-cost-australia
15. https://cloudtalk.io/blog/ai-receptionist-vs-human-receptionist/
16. https://www.sophiie.ai/news/ai-phone-answering-vs-real-human-answering-service

**6. Is it legal to record phone calls with an AI receptionist in WA?**
1. https://www.recordinglaw.com/us-laws/ai-meeting-recording-laws/washington-ai-meeting-recording-laws/
2. https://lawfilesext.leg.wa.gov/Law/RCWPDF/RCW%20%20%209%20%20TITLE/RCW%20%20%209%20.%2073%20%20CHAPTER/RCW%20%20%209%20.%2073%20.030.pdf
3. https://app.leg.wa.gov/RCW/default.aspx?Cite=9.73.030
4. https://apps.leg.wa.gov/RCW/default.aspx?cite=9.73.030
5. https://app.leg.wa.gov/RCW/default.aspx?cite=9.73.030
6. https://law.justia.com/codes/washington/title-9/chapter-9-73/section-9-73-030/
7. https://answers.justia.com/question/2025/02/23/is-it-legal-to-record-a-phone-call-with-1049975
8. https://www.washingtonlawhelp.org/fa/recording-someone
9. https://www.washingtonlawhelp.org/en/recording-someone
10. https://www.washingtonlawhelp.org/km/recording-someone
11. https://www.clym.io/regulations/washington-privacy-act-rcw-973030
12. https://www.trellus.ai/calling-laws/washington
13. https://www.calilio.com/tools/call-recording-disclosure-generator/washington
14. https://recording-law.vercel.app/us-laws/ai-meeting-recording-laws/washington-ai-meeting-recording-laws/
15. https://www.rcfp.org/?p=63122
16. https://www.convoso.com/webinars/washington-state-mini-tcpa
17. https://dialzara.com/blog/call-recording-laws-ai-agents-by-state

**7. How do I stop missing calls while I'm on the tools?**
1. https://forum.cursor.com/t/suggestions-for-overcoming-tool-call-limit-in-cursors-yolo-mode/39467.md
2. https://forum.cursor.com/t/tool-calls-failing/66979.md
3. https://community.retellai.com/t/tools-not-being-triggered/201.md
4. https://forums.sketchup.com/t/sketchup-freeze-when-escape-a-sketchup-tool/23213.md
5. `https://support.vapi.ai/t/27548422/Do NOT say we will call you back` (address returned with spaces)
6. https://techyorker.com/when-should-an-ai-agent-skip-a-tool-call/
7. https://support.vapi.ai/t/28564353/settings-for-tool-calling-not-interrupting-speech
8. https://support.vapi.ai/t/27618490/assistant-does-not-call-tools
9. https://zuplo.com//blog/stop-making-your-agent-poll
10. https://support.vapi.ai/t/33116666/urget-production-issue-openai-gpt5-2-forgetting-tool-calls
11. https://elevenlabs.io/docs/eleven-agents/customization/tools/tool-configuration/tool-interruptions.md
12. https://forum.cursor.com/t/missing-terminal-tool-call-when-custom-tool-throws/168072.md
13. https://support.vapi.ai/t/23187453/tools-are-not-being-called
14. https://support.vapi.ai/t/26826111/assistant-stops-speaking-mid-call
15. https://support.vapi.ai/t/27124219/assistant-stop-talking-during-tools
16. https://support.vapi.ai/t/33310180/custom-tool-being-called-but-never-triggering-my-server
17. https://support.vapi.ai/t/27145952/not-calling-the-tool-no-matter-what-i-do

**8. Who can connect ServiceM8 to Xero and automate quotes?**
1. https://zapier.com/apps/servicem8/integrations/xero/1315856/create-servicem8-jobs-from-new-xero-quotes-for-seamless-workflow-management
2. https://zapier.com/apps/servicem8/integrations/xero/255641116/create-new-servicem8-jobs-from-updated-xero-quotes
3. https://zapier.com/apps/servicem8/integrations/xero/1774022/create-jobs-in-servicem8-from-new-quotes-in-xero
4. https://zapier.com/apps/servicem8/integrations/xero
5. https://zapier.com/de/apps/servicem8/integrations/xero
6. https://zapier.com/templates/details/5f9f2b184bee485f499603725203719c29464a3d0361ce73ac825474ef5edcec
7. https://servicem8.com/uk/xero-integration
8. https://www.servicem8.com/xero-integration
9. https://www.servicem8.com/xero
10. https://www.servicem8.com/eu/xero-integration
11. https://www.servicem8.com/au/xero-servicem8-ruby-electrical
12. https://www.servicem8.com/za/xero-integration
13. https://apps.xero.com/nz/collection/job-scheduling-apps/app/servicem8
14. https://apps.xero.com/nz/collection/field-service-management-integrations/app/servicem8

**9. ServiceM8 AI receptionist options**
1. https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-phone-agent/introducing-the-servicem8-phone-agent
2. https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-phone-agent/introducing-the-servicem8-phone-agent.md
3. https://developer.servicem8.com/discuss/67435a112303fd00547921dc
4. https://www.servicem8.com/updates/servicem8-phone-agent
5. https://www.servicem8.com/ai-job-management-software-for-trade-contractors
6. https://www.open.edu/openlearncreate/mod/page/view.php?id=244417
7. https://sagnikbhattacharya.com/blog/trades-ai-receptionist-jobber-housecall-standalone
8. https://agentzap.ai/integrations/servicem8
9. https://marketplace.simprogroup.com/apps/lana-software-ai-receptionist
10. https://www.servicem8.com/au/phone
11. https://sagnikbhattacharya.com/blog/plumbing-firm-size-ai-stack
12. https://atelierlabs-site-preview.pages.dev/blog/servicem8-ai-integration/
13. https://sagnikbhattacharya.com/blog/electricians-ai-software-monthly-cost
14. https://website-dit.pages.dev/
15. https://www.getnextphone.com/blog/servicem8-integration
16. https://justcall.io/blog/best-ai-receptionist-for-hvac.html
17. https://moneypenny.com/us/ai-receptionist/

**10. simPRO automation consultant Australia**
1. https://partners.simprogroup.com/partners/tradiepad
2. https://partners.simprogroup.com/partners/tradiepad.md
3. https://partners.simprogroup.com/partners/crystalliq-pathways
4. https://builtin.com/job/implementation-specialist/6578347
5. https://partners.simprogroup.com/partners/platinum-consultants.md
6. https://partners.simprogroup.com/partners/platinum-consultants
7. https://fiverr.com/techlogicdata/review-your-simpro-workflow-and-provide-expert-recommendations
8. https://builtin.com/job/implementation-specialist/6817827
9. https://partners.simprogroup.com/partners/autom8-me
10. https://partners.simprogroup.com/partners/harper-vale-simpro-setup-optimisation-for-trade-businesses
11. https://builtin.com/job/implementation-data-consultant/4093418
12. https://partners.simprogroup.com/partners/opsmesh.md
13. https://portfoliocareers.levelequity.com/companies/the-simpro-group/jobs/55969121-implementation-consultant
14. https://contra.com/p/egvY66AM-automation-implementation-for-small-businesses
15. https://partners.simprogroup.com/partners/opsmesh
16. https://partners.simprogroup.com/partners/gome-consulting
17. https://partners.simprogroup.com/t/service-partners-dt/technology
18. https://builtin.com/job/salesforce-systems-consultant/7095488
19. https://builtin.com/job/implementation-consultant/6270170
20. https://builtin.com/job/systems-salesforce-team-lead/7096819

**11. Cliniko automation for reminders and recalls**
1. https://www.cliniko.com/blog/news/improvement-to-patient-communications-in-cliniko/
2. https://www.cliniko.com/connected-apps/dataflows-sms
3. https://www.cliniko.com/blog/how-to/using-recalls-in-cliniko/
4. https://cliniko.com/connected-apps/peptalkr
5. https://apiant.com/blog/posts/osteopathy-practice-cliniko-activecampaign-reminder-recall-automation/
6. https://cliniko.com/help/
7. https://cliniko.com/connected-apps/prodesk
8. https://www.cliniko.com/connected-apps/cliniq-apps/
9. https://www.cliniko.com/features/appointments/patient-follow-ups/
10. https://help.cliniko.com/en/articles/1023934-set-up-email-appointment-reminders
11. https://apiant.com/blog/posts/chiropractic-clinic-cliniko-hubspot-no-show-reduction-workflows/
12. https://www.make.com/integrations/cliniko
13. https://practices.healthengine.com.au/?p=7240
14. https://www.nookal.com/features/automations
15. https://ihelp.cliniqapps.com/en/articles/2093199-send-sms-appointment-confirmation
16. https://www.nookal.com/news/clinic-automations-that-work-part-two
17. https://sagnikbhattacharya.com/blog/doctor-recall-reminder-review-automation
18. https://www.podium.com/marketplace/partner/cliniko

**12. We need to integrate Xero with HubSpot. Who can build this in Australia?**
1. https://apps.xero.com/au/collection/connect-xero-and-hubspot
2. https://apps.xero.com/!46c!F/au/app/data-sync-by-hubspot
3. https://apps.xero.com/au/industry/professional-services/app/data-sync-by-hubspot
4. https://apps.xero.com/id/industry/professional-services/app/data-sync-by-hubspot
5. https://apps.xero.com/au/collection/connect-xero-and-hubspot/app/data-sync-by-hubspot
6. https://apps.xero.com/au/app/hubspot
7. https://apps.xero.com/au/collection/crm-med/app/data-sync-by-hubspot
8. https://apps.xero.com/au/function/other/app/data-sync-by-hubspot
9. https://apps.xero.com/au/industry/property-realty/app/data-sync-by-hubspot
10. https://apps.xero.com/!6q368/au/app/data-sync-by-hubspot
11. https://ecosystem.hubspot.com/marketplace/apps/xero
12. https://apps.xero.com/uk/app/hubspot
13. https://ecosystem.hubspot.com/fi/marketplace/listing/xero
14. https://ecosystem.hubspot.com/zh/marketplace/apps/xero
15. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero
16. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync?facet1=startup
17. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync?pp=env
18. https://ecosystem.hubspot.com/da/marketplace/listing/xero
19. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync?authuser=0

**13. HubSpot Xero integration problems**
1. to 9. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync (nine copies of the same article, each with a different tracking parameter: target, rd, isappinstalled, faq, view, tab, abtest, web, stream)
10. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero
11. to 18. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync (eight more copies: webview, app, authuser=0, pp, device, data, iframe, authuser=2)
19. https://apps.xero.com/ie/app/data-sync-by-hubspot/reviews

**14. AI for plumbers in Australia**
1. https://www.capterra.com.au/software/1237140/PlumberAI
2. https://region.com.au/tradies-warn-homeowners-against-using-ai-to-quote-repair-works/1012033/
3. https://region.com.au/?p=1012033
4. https://tradiebuddyai.pages.dev/ai-for-plumbers.html
5. https://www.13labs.au/sydney/automation/plumbers
6. https://sophiie.ai/news/ai-for-plumbers-the-smarter-way-to-capture-more-emergency-jobs
7. https://www.13labs.au/canberra/automation/plumbers
8. https://www.13labs.au/adelaide/automation/plumbers
9. https://www.13labs.au/melbourne/automation/plumbers
10. https://sandlabs.com.au/blog/ai-for-trades-businesses
11. https://enterprisedna.co/resources/blog/au-ai-tools-trades-business
12. https://sophiie.ai/news/why-more-plumbing-companies-use-ai-for-booking-dispatch
13. https://www.13labs.au/newcastle/automation/plumbers
14. https://enterprisedna.co/resources/blog/trades-ai-solutions-for-tradies-australia
15. https://www.13labs.au/services/ai-workshops/for/plumbing-services

**15. AI for builders and renovators Australia**
1. https://hia.com.au/our-industry/housing/business-and-digital/2026/07/ai-demystified
2. https://hia.com.au/hia-community/made-to-build/podcast/episodes/episode-26-therese-tarlinton-ai-for-builders
3. https://www.eldersrealestate.com.au/?p=6821
4. https://www.uts.edu.au/news/2025/10/uts-and-virtual-place-launch-ai-project-to-create-trusted-marketplace-for-tradespeople
5. https://www.procore.com/en-au/library/built-environment-ai-construction
6. https://www.procore.com/en-au/library/ai-agents-construction
7. https://www.planradar.com/au/?p=636929
8. https://www.raywhite.com/news-and-market-insights/economic-updates/can-ai-solve-the-construction-industrys-productivity-problem
9. https://buildern.com/resources/?p=4393
10. https://buildern.com/resources/blog/ai-construction-software-in-australia/
11. https://www.rosterelf.com/blog/ai-in-construction-australia
12. https://thegoodbuilder.com.au/how-ai-renders-help-a-brisbane-renovation-builder-win-more-quotes/
13. https://www.rosterelf.com/uk/blog/ai-in-construction-australia
14. https://www.dahlsens.com.au/blog/how-builders-are-using-ai-on-site/
15. https://tradiebuddyai.pages.dev/ai-for-builders.html
16. https://enterprisedna.co/resources/blog/au-ai-tools-trades-business
17. https://www.propertycouncil.com.au/property-australia/the-next-generation-shaping-constructions-ai-future?at_context=211684

**16. Business process automation consultant Perth**
1. https://alphavima.com/power-platform/process-automation-consulting-in-perth-wa/
2. https://www.13labs.au/locations/perth/business-process-automation
3. https://fujifilm.com/fbau/en/solutions-and-services/digital-transformation-advisory-and-consulting/process-automation-consulting
4. https://www.fujifilm.com/fbau/en/solutions/categories/digital-transformation-advisory-and-consulting/process-automation-consulting
5. https://www.lilachbullock.com/ai-consultant-perth/
6. https://www.lilachbullock.com/?p=91931
7. https://clutch.co/au/developers/robotics-process-automation/strategy
8. https://perth-ai-automation-agency-2026-02-17-fgtv0-961d5d.gitlab.io
9. https://nexia.com.au/wp-content/uploads/2024/09/SPE-Process-Automation-Nexia-Australia.pdf
10. https://marketplace.tungstenautomation.com/contributors/Process%20Automation%20Group
11. https://austintechnology.com.au/ai-automation-consulting/
12. https://www.biz-lynx.com.au/?p=17598
13. https://www.fujifilm.com/fbau/en/solutions/categories/automation
14. https://www.13labs.au/services/business-process-automation/in/perth
15. https://flowtivity.ai/ai-consultant/perth
16. https://clutch.co/au/developers/robotics-process-automation/consulting
17. https://alphavima.com/power-platform/digital-process-automation-in-perth-wa/
18. https://supportperthwebsitev2.pages.dev/services/automation
19. https://www.fujifilm.com/fbau/en/solutions/categories/automate-business-processes-at-scale
20. https://www.fujifilm.com/fbau/en/solutions-and-services/business-process-automation

**17. n8n consultant Australia**
1. https://osher.com.au/tools/n8n/
2. https://osher.com.au/n8n-consultants
3. https://www.g2.com/products/n8n/implementation?page=3
4. https://www.freelancer.com.au/hire/n8n
5. https://www.upwork.com/hire/automation-freelancers/au/
6. https://www.upwork.com/hire/marketing-automation-freelancers/au/
7. https://www.13labs.au/services/n8n-consultant-australia
8. https://tecala.com.au/partner/n8n/
9. https://community.n8n.io/t/hiring-n8n-ai-specialist-onsite-hawthorn-melbourne-vic/268786?tl=de
10. https://community.n8n.io/t/hiring-n8n-ai-specialist-onsite-hawthorn-melbourne-vic/268786?tl=fr
11. https://www.fiverr.com/fasalharal
12. https://www.fiverr.com/andreas_adain01
13. https://www.twine.net/de/find/developers/with/n8n/au
14. https://pk.linkedin.com/company/syncbricks
15. https://cipherprojects.com/guides/australia/sydney/best-ai-business-automation-companies/
16. https://cipherprojects.com/guides/australia/melbourne/best-ai-business-automation-companies/
17. https://goodspeed.studio/n8n-city/australia
18. https://www.goodfirms.co/company/hyphn
19. https://www.designrush.com/agency/profile/automation-consulting-pty-ltd
20. https://www.goodfirms.co/company/automation-consultign-pty-ltd
21. https://www.lilachbullock.com/?p=164092
22. https://aidirectory.industry.gov.au/organisation/orbweva
23. https://sandlabs.com.au/ai-automation-agency

**18. What does an AI audit for a small business include?**
1. https://www.lilachbullock.com/ai-audit-for-small-business-what-it-includes/
2. https://www.lilachbullock.com/?p=90444
3. https://www.ibm.com/think/topics/ai-audit
4. https://www.ibm.com/mx-es/think/topics/ai-audit
5. https://www.lilachbullock.com/ai-audit-small-business-cost/
6. https://www.pwc.com/us/en/tech-effect/ai-analytics/responsible-ai-audits.html
7. https://www.techtarget.com/searchenterpriseai/tip/How-to-audit-AI-systems-for-transparency-and-compliance
8. https://www.techtarget.com/ai/tip/How-to-audit-AI-systems-for-transparency-and-compliance
9. https://www.superlawyers.com/resources/science-and-technology-law/ai-compliance-audit-does-my-company-need-one
10. https://www.techtarget.com/searchEnterpriseAI/tip/How-to-audit-AI-systems-for-transparency-and-compliance
11. https://sagnikbhattacharya.com/blog/what-is-an-ai-audit
12. https://www.entrepreneur.com/building-a-business/the-ai-governance-best-practices-every-small-business-owner-needs-to-know
13. https://searchatlas.com/blog/ai-audit-checklist/
14. https://redwerk.com/blog/ai-audit/
15. https://www.peerbits.com/ai-readiness-for-small-business.html
16. https://aiimpactmaine.pages.dev/audit
17. https://adventuremedia.ai/blog/ai-compliance-checklist-for-small-businesses-everything-you-need-before-your-fir
18. https://sagnikbhattacharya.com/blog/ai-audit-vs-ai-readiness-assessment
19. https://bushe.co/answers/what-is-a-business-ai-audit-and-how-does-it-work/

**19. Is AI worth it for a small trades business?**
1. https://enterprisedna.co/resources/insights/trades-ai-for-10-truck-plumbing-company
2. https://linkedin.com/in/pcdaver
3. https://www.wral.com/archive/22193477/
4. https://www.servicetitan.com/blog/ai-in-the-trades-business-impact
5. https://cogentanalytics.com/ai/ai-is-a-business-decision-not-a-science-project/
6. https://www.aol.com/articles/plumber-favorite-tool-chatgpt-090052100.html
7. https://www.wral.com/your-plumber-has-a-new-favorite-tool-chatgpt/22193477/
8. https://www.kiplinger.com/business/blue-collar-workers-add-ai-to-their-toolboxes
9. https://www.housecallpro.com/?p=56888
10. https://www.simprogroup.com/blog/ai-for-field-service-trades-tech-impact
11. https://www.designingbuildings.co.uk/wiki/A_Practical_Guide_to_Using_AI_for_Smaller_Construction_Firms
12. https://www.housecallpro.com/?p=87359
13. https://www.wipfli.com/insights/articles/can-smaller-construction-firms-survive-for-long-without-ai
14. https://www.housecallpro.com/wp-content/uploads/2025/07/071525-AI-Industry-Report-final.pdf
15. https://www.housecallpro.com/wp-content/uploads/2025/05/AI-Industry-Report-final.pdf
16. https://www.contractormag.com/management/best-practices/article/55400946/the-ai-divide-in-the-trades-is-real-heres-how-to-get-on-the-right-side-of-it
17. https://www.consultancy.uk/news/41284/practical-uses-of-ai-for-builders-in-the-uk

**20. Missed call text back service Australia**
1. https://www.getapp.com/all-software/a/tradie-texts/
2. https://www.telstra.com.au/small-business/mobile-phones/mobile-applications-and-services/messagebank
3. https://www.softwareadvice.com.au/software/773698/Ringback
4. https://www.capterra.com.au/software/1108396/BeepBack
5. https://www.telstra.com.au/small-business/mobiles/mobile-applications-and-services/messagebank/
6. https://www.spintel.net.au/blog/missed-call-services
7. https://www.softwareadvice.com.au/software/777592/BizEdge-Missed-Call-Text-Back
8. https://www.getapp.co.uk/software/2111133/tradie-texts
9. https://www.capterra.com/p/10043407/MissedCalls/
10. https://www.getapp.com.au/software/2112820/beepback
11. https://www.softwareadvice.com.au/software/559849/Tradie-Texts
12. https://articles.spintel.net.au/pdf-101.html
13. https://www.telstra.com.au/content/dam/tcom/personal/consumer-advice/pdf/business-b/mobilefeatures_hf.pdf
14. https://www.getapp.co.uk/software/2381583/bizedge-missed-call-text-back

**21. AI implementation agency for Australian small businesses**
1. https://aidirectory.industry.gov.au/organisation/sunburnt-ai
2. https://clutch.co/profile/works-hq
3. https://aidirectory.industry.gov.au/organisation/optimise-ai-consulting
4. https://aidirectory.industry.gov.au/organisation/balmer-agency
5. https://aidirectory.industry.gov.au/organisation/hourglass-ai
6. https://aidirectory.industry.gov.au/organisation/obiquitech
7. https://aidirectory.industry.gov.au/organisation/blue-seas-ai-consulting
8. https://aidirectory.industry.gov.au/organisation/melbourne-ai-agents
9. https://aidirectory.industry.gov.au/organisation/ai-lab-australia
10. https://www.dotsquares.com/press-and-events/ai-automation-agency-australia
11. https://www.hp.com/au-en/tech-takes/business/guide/ai-implementation-roadmap.html
12. https://clutch.co/au/consulting/ai/strategy?page=2
13. https://itbrief.com.au/story/hype-growing-but-smes-still-face-barriers-to-ai-adoption
14. https://www.lilachbullock.com/ai-expert-australia/
15. https://www.csiro.au/en/research/technology-space/ai/AI-capabilities-directory/Liquid-Digital
16. https://businessfranchiseaustralia.com.au/news/ai-automation-agencies-that-fit-a-growing-australian-business
17. https://www.deloitte.com/content/dam/assets-zone1/au/en/docs/services/economics/artificial-intelligence-edge-small-medium-businesses.pdf

**22. Privacy Act automated decision making small business 2026**
1. https://lawpath.com.au/blog/automated-decision-making-privacy-policy
2. https://lawpath.com.au/blog/automated-decision-making-privacy-policy/4
3. https://lawpath.com.au/blog/automated-decision-making-privacy-policy/3
4. https://lawpath.com.au/blog/automated-decision-making-privacy-policy/2
5. https://sprintlaw.com.au/articles/automated-decision-making-privacy-rules/
6. https://lawpath.com.au/blog/automated-decision-making-privacy-policy/5
7. https://securitybrief.com.au/story/from-10-december-your-privacy-policy-has-to-say-what-the-software-decides
8. https://www.bitdefender.com/en-au/blog/hotforsecurity/as-privacy-laws-tighten-australian-business-owners-must-be-more-careful-with-customer-data
9. https://www.wa.gov.au/organisation/office-of-the-information-commissioner/privacy-and-accountability-automated-decision-making
10. https://sprintlaw.com.au/articles/privacy-law-reforms-small-business/
11. https://digit.business/insights/digit-lab/automated-decision-making-privacy-act-2026
12. https://www.mondaq.com/australia/privacy-protection/1823922/its-time-to-be-more-transparent-an-update-on-the-privacy-act
13. https://www.wa.gov.au/media/160917/download
14. https://colemangreig.com.au/insights/privacy-reform-in-australia-what-businesses-need-to-know-in-2026-2027/
15. https://www.thomsons.com.au/insights/opening-the-black-box-new-privacy-rules-for-automated-decisions
16. https://www.gtlaw.com.au/insights/automated-decision-making-transparency-under-the-privacy-act
17. https://hwlebsworth.com.au/?p=34237
18. https://www.maddocks.com.au/insights/automated-decision-making-privacy-obligations
19. https://allitservices.com.au/?p=45654

**23. AI lead follow up for service businesses Australia**
1. https://localiq.com/au/products/ai-lead-management/
2. https://aidirectory.industry.gov.au/organisation/profit-ai-lab
3. https://sourceforge.net/software/product/Servadra/
4. https://localiq.com/nz/products/ai-lead-management/
5. https://cal.com/harsh-dogra-6xdtsx
6. https://www.softwareadvice.com.au/software/779379/InstantResponse-AI
7. https://www.capterra.com.au/directory/34135/ai-sales-assistant/software?page=11
8. https://heffco.odoo.com/what-is-heffco-convert
9. https://conducemedia.com.au/ai-receptionist-lead-automation/
10. https://app.gohighlevel.com/v2/preview/QNkfpW3X4ofjhYTazsuF
11. https://www.sortlist.com/agency/sellstack-ai
12. https://ai-ays.pages.dev/
13. https://mediabooth.com.au/small-business-automation-service/
14. https://app.gohighlevel.com/v2/preview/DQfhMTATjZaQkQvIHJf6
15. https://www.skool.com/followupfactory-9506/how-ai-follow-up-systems-work-for-service-businesses
16. https://caiflow.netlify.app/faqs
17. https://app.gohighlevel.com/v2/preview/4xIQhHUjSUeIy7YTM1pn
18. https://enterprisedna.co/resources/blog/trades-ai-solutions-for-tradies-australia

**24. What is bajwaa.dev?**
1. https://github.com/fahadBajwaa
2. https://github.com/devbajwa
3. https://builtwith.com/bajilive.dev
4. https://saad-ali-bajwa.is-a.dev/
5. https://www.ipaddress.com/website/baji.dev/
6. https://github.com/bajwa61
7. https://github.com/wajeht/
8. https://gitlab.com/bajww1y
9. https://gitlab.com/bajibdnet
10. https://dev.to/jaylishes
11. https://github.com/Kajaia
12. https://dev.to/digital_arcadia

**25. Who is Shahzaib Bajwa?**
1. https://trademarks.justia.com/owners/shoaib-bajwa-5403747
2. https://www.espncricinfo.com/cricketers/shahzaib-1329707
3. https://wisden.com/players/shahzaib-jamil
4. https://pk.linkedin.com/in/shahzaibabbasi
5. https://www.wikipedia.org/wiki/Shahzaib_Hasan
6. https://wikipedia.com/wiki/Sultan_Bajwa
7. https://www.espncricinfo.com/ci/content/player/1329707.html
8. https://www.pcb.com.pk/blog-detail/shahzaib-khan-aiming-to-go-big-at-the-icc-u19-world-cup.html
9. https://www.wikipedia.org/wiki/Ali_Zia_Bajwa
10. https://www.goodreads.com/user/show/93355127-shahzaib-shahbaz
11. https://www.aajtak.in/live-score/cricket/shahzaib-khan-profile-98033
12. https://pk.linkedin.com/in/shahzzaibkhan
13. https://www.aajtak.in/live-score/cricket/shahzaib-profile-119012
14. https://www.wisden.com/players/shahzaib-bhatti-116242
15. https://wikiwand.com/en/articles/Shahzaib_Ahmed
16. https://pro.imdb.com/name/nm13206644/overview

## Appendix B: search limited to bajwaa.dev

Query: "bajwaa.dev AI implementation Australian small businesses Shahzaib Bajwa", limited to the domain bajwaa.dev. Titles are as the index returned them.

1. https://bajwaa.dev/ (AI Lead Response & Workflow Automation)
2. https://bajwaa.dev/about (About Shahzeb Bajwa)
3. https://bajwaa.dev/ai-implementation-os (AI Implementation OS for Small Business)
4. https://bajwaa.dev/blog/ai-automation-stack-local-service-businesses-2026
5. https://bajwaa.dev/tools
6. https://bajwaa.dev/blog
7. https://bajwaa.dev/blog/ai-lead-research-system-make-openai
8. https://bajwaa.dev/blog/clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach

Not returned: `/pricing`, `/ai-implementation-perth`, `/ai-operations-audit`, any `/work` case study, any `/industries` or `/integrations` page, and `/tools/missed-call-calculator`.
