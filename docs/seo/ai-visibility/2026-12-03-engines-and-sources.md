# AI engines and their sources for the bajwaa.dev prompt panel, 3 December 2026

Round 3, AI search (GEO/AEO). This is the first run of the 25-prompt panel against real AI engines. The 1 December baseline (`2026-12-baseline.md`) was a web-search proxy only. Every answer, business name and URL below comes from the engines themselves, collected through two Apify actors. Nothing in the results tables comes from ordinary web search.

## Headline

- **Six engines measured, 148 of 150 answers collected:** ChatGPT (web, search on), Perplexity (Sonar API), Google AI Mode, Google AI Overview, Gemini (web) and Microsoft Copilot (Bing), all asked from Australia. Copilot returned nothing for prompts 14 and 20. Claude could not be reached.
- **bajwaa.dev is now in an AI engine's source pool.** Perplexity cited seven bajwaa.dev pages on seven of the 23 non-brand prompts (3, 6, 8, 12, 13, 15, 21). On prompt 21 ("AI implementation agency for Australian small businesses") it named bajwaa.dev in its shortlist, with the A$3,500 starting price. On 1 December the proxy found bajwaa.dev on 0 of 25 prompts.
- **The other five engines never cited or named bajwaa.dev on a non-brand prompt** (0 of 113 answers).
- **The brand is now understood.** For "What is bajwaa.dev?" five of six engines described the business correctly, with the right founder name and prices. The stale "Shahzeb" spelling did not appear in any answer. Copilot was wrong: it said the domain probably belongs to a social media creator called Dev Bajwa. For "Who is Shahzaib Bajwa?" ChatGPT, Gemini and Perplexity put the founder first, but Perplexity described him as a Dubai-based account executive at Motive, using LinkedIn profiles. Google AI Overview led with a 2013 news story about another man of the same name, and Google AI Mode and Copilot described other people only.
- **The sources are spread thin.** 136 answers to the 23 non-brand prompts cited 756 URLs on 446 domains, and 336 of those domains were cited only once. Two thirds of all cited URLs (65%) were other agencies' and AI products' own sites. No directory or list site dominates.
- **The directories the plan leans on did not show up.** The National AI Centre AI Directory and Clutch were cited 0 times by any engine. In the 1 December proxy they had 16 and 8 links. Engines named businesses from those businesses' own service pages, from best-of lists published by other agencies (Workvolve, Truespeak, Cipher Projects, Lilach Bullock) and, for city prompts, from Google Maps and Bing Places listings.
- **Apify spend: about US$1.97** at the listed prices. After that the Apify account reached its usage limit for the current billing cycle, so the two failed Copilot prompts could not be retried.

---

## 1. Method

### Tools and actors

| Engine | Actor | What it reads | Location | Price per answer (listed, Apify Free tier) |
| --- | --- | --- | --- | --- |
| ChatGPT (web, search) | `hyperbach/ai-search-answers`, engine `chatgpt` | The chatgpt.com web answer with search. The actor reports the model as "gpt-6". ChatGPT decided for itself whether to search (`forceWebSearch` off), as a person's query would | Country AU (location code 2036), language en | US$0.01 (queued read) |
| Gemini (web) | same actor, engine `gemini` | gemini.google.com web answer. Model reported as "4 Hydrogen" on 19 answers and "3.5 Flash-Lite" on 6 | AU | US$0.01 |
| Google AI Mode | same actor, engine `google_ai_mode` | Google AI Mode answer with its source links | AU | US$0.01 |
| Google AI Overview | same actor, engine `google_ai_overview` | The AI Overview on the Google results page | AU | US$0.01 |
| Perplexity | same actor, engine `perplexity` | **Perplexity's Sonar API, not the consumer app.** Sonar always searches and returned exactly 10 sources per answer. Treat these rows as "Perplexity API", which may differ from perplexity.ai | AU | US$0.0258 |
| Copilot (Bing) | `zaiq/ai-answers-api`, engine `copilot` | The Bing Copilot Search page (`bing.com/copilotsearch?...&cc=AU`). Model reported as "copilot-search (Gpt5Mini)" | cc=AU. Note: some answers referred to Perth, Adelaide, Melbourne or Brisbane, so the residential proxy that read the page sat in different Australian cities | US$0.014 |

Tried and not measured:

- **Claude.** `zaiq/ai-answers-api` with engine `claude` failed on every call ("no answer (HTTP 404)"), both with its default model and with a pinned `anthropic/claude-haiku-4.5`. Failed calls were not charged. The hyperbach actor offers a Claude API route only without web search on the Free plan, which would not show sources. Claude is therefore unmeasured. Section 4 covers what is known about its sources.
- **AgentGrown.** Not used. The account holds only konnexsolutions.com, and nothing was added or changed.
- **treg.** Not used (signed out).
- **apify/perplexity-search-scraper and apify/chatgpt-search-scraper** (the consumer-app scrapers) cost US$0.20 per answer, so a full panel on either would have used most of the budget. Not used.

### Sequence and cost

| Run | Actor | Prompts | Engines | Answers charged | Cost at listed prices |
| --- | --- | --- | --- | --- | --- |
| Test | hyperbach | 1, 2, 4 | 5 | 15 | US$0.20 |
| Main A | hyperbach | 3, 5 to 13 | 5 | 50 | US$0.66 |
| Main B | hyperbach | 14 to 23 | 5 | 50 | US$0.66 |
| Brand | hyperbach | 24, 25 | 5 | 10 | US$0.13 |
| Test | zaiq | 1, 2, 4 | Copilot, Claude | 3 (Claude failed, not charged) | US$0.04 |
| Claude retry | zaiq | 2 | Claude | 0 (failed) | US$0.00 |
| Main | zaiq | 3, 5 to 25 | Copilot | 20 (2 failed, not charged) | US$0.28 |
| Retry | zaiq | 14, 20 | Copilot | 0. Aborted: "You've reached the maximum usage for your current billing cycle" | US$0.00 |
| **Total** | | | | **148** | **about US$1.97** |

The total is 100 web answers at US$0.01, 25 Perplexity answers at US$0.0258 and 23 Copilot answers at US$0.014, plus actor-start fees of a fraction of a cent. Both actors are pay-per-event; the runs used about 0.1 Apify compute units in all. The account cap was hit at the last run, which means the account had other usage earlier in this billing cycle. I could not see the account's own bill, so check it in the Apify console.

The three-prompt test run came first, as asked. Its answers were complete (full text, every source, AU location confirmed), so the rest of the panel went to the same actor.

### Date and time

All answers were collected on **3 December 2026 between 05:34 and 05:43 AWST** (2 December 21:34 to 21:43 UTC). Each prompt was asked once per engine. AI answers change between reads: the hyperbach actor's own notes say Google's answers changed on 7 of 12 queries read twice 8 minutes apart. One read per cell is a snapshot, not a stable ranking.

### How the fields were recorded

- **Mention:** a case-insensitive match for "bajwaa", "Shahzaib Bajwa" or "Shahzeb Bajwa" in the answer text, plus any cited URL on bajwaa.dev. For prompts 24 and 25 (which contain the brand) I read each answer and recorded whether it described the right business or person.
- **Businesses named:** read from each answer's text, in the order they appear. Software tools are listed only where the answer recommended them as the provider.
- **Cited URLs:** every source URL the engine attached. For Perplexity this is the 10-item source list Sonar returns; most of those are footnoted in the text, but not always (see section 2). ChatGPT adds `utm_source=chatgpt.com` to its links; I removed that parameter and text-fragment anchors (`#:~:text=`) before counting, so the same page is not counted twice.
- **Domains** drop a leading "www.". Subdomains are kept (support.servicem8.com is separate from servicem8.com).
- **Types** were assigned by hand per domain (section 3). Anything not on a named list falls into "Competitor and vendor sites", which is mostly AI agencies, AI receptionist products and IT firms.

---

## 2. Results

### Per engine summary (prompts 1 to 23, non-brand)

| Engine | Answers | Cited URLs | URLs per answer | Distinct domains | Answers that named bajwaa.dev | Answers that cited a bajwaa.dev page |
| --- | --- | --- | --- | --- | --- | --- |
| ChatGPT (web, search) | 23 | 106 | 4.6 | 73 | 0 | 0 |
| Perplexity (Sonar API) | 23 | 230 | 10.0 | 178 | 1 | 7 |
| Google AI Mode | 23 | 55 | 2.4 | 43 | 0 | 0 |
| Google AI Overview | 23 | 205 | 8.9 | 152 | 0 | 0 |
| Gemini (web) | 23 | 90 | 3.9 | 84 | 0 | 0 |
| Copilot (Bing) | 21 | 70 | 3.3 | 45 | 0 | 0 |

### Results table, every prompt and engine

"Cited URLs" counts distinct source URLs the engine attached to the answer. Full URLs are in Appendix A.

| # | Engine | bajwaa.dev or Shahzaib Bajwa | Businesses named, in order | Cited URLs | Cited domains, in order |
| --- | --- | --- | --- | --- | --- |
| 1 | ChatGPT (web, search) | No | Service AI, TalkFlow, OP Digital, Captivate Connect, AIS Hub, Agentrix AI Agency | 3 | serviceai.com.au, talkflow.com.au, opdigital.com.au |
| 1 | Perplexity (Sonar API) | No | LeadAI, Reception AI, Aussie AI Agency, BookEveryCall, AIssie, Reel AI, Frontly | 10 | leadai.com.au, receptionai.au, aussieaiagency.com.au, bookeverycall.com, aissie.com.au, virtualassistant.com.au, frontly.com.au, reelai.com.au |
| 1 | Google AI Mode | No | AIssie, Reception AI (cited) | 2 | receptionai.au, aissie.com.au |
| 1 | Google AI Overview | No | Aussie AI Agency, Growth Local, Skyanta, AGR Technology, IThryvAI, ICTHUB | 10 | growthlocal.com.au, agrtech.com.au, skyanta.com.au, ithryvai.com.au, icthub.com.au, aussiebusinessai.com.au, aussieaiagency.com.au, getnextphone.com, salesforce.com |
| 1 | Gemini (web) | No | Sophiie, Voxotec, Gofer, Nexwin AI, Trade VA | 5 | voxotec.com, sophiie.ai, gofer.tech, nexwin.com.au, trade-va.com |
| 1 | Copilot (Bing) | No | LeadAI | 1 | leadai.com.au |
| 2 | ChatGPT (web, search) | No | AI Advancements, Lakestone.ai, AI Access, Global AI Group | 3 | cofounderbase.com, workvolve.com, aiautomationdb.com |
| 2 | Perplexity (Sonar API) | No | Lakestone.ai, Source Digital, AI Applied, Transcend AI Partners, G3 Digital, Enkindle, AI Advancements | 10 | cofounderbase.com, toplocal.au, cipherprojects.com, truespeak.io, lilachbullock.com, enkindlegroup.com.au, aiautomationdb.com, workvolve.com |
| 2 | Google AI Mode | No | AI Advancements, Mycelium AI, AI Agency Perth, Hello People (Google Maps cards) | 4 | google.com, aiagencyperth.com.au |
| 2 | Google AI Overview | No | G3 Digital, ProfitFlow, AIS Hub, Mycelium AI, Limitless Devs, Dilate, Global AI Group, MyTech AI, Elevate AI, AI Advancements | 6 | google.com, app.acuityscheduling.com, g3digital.com.au, profitflow.in |
| 2 | Gemini (web) | No | AI Applied, Lakestone.ai, Source Digital, Agentrix, Vertical AI, Mindfields | 1 | cipherprojects.com |
| 2 | Copilot (Bing) | No | Lakestone.ai, Transcend AI Partners, AI Applied Australia, VROC AI | 4 | bing.com, goodfirms.co, f6s.com |
| 3 | ChatGPT (web, search) | No | AI Applied, StartAI, Perth AI Consulting, VibeZero, AI Advancements | 5 | aiapplied.au, startai.au, perthaiconsulting.com.au, vibe0.com.au, findaiconsultants.com.au |
| 3 | Perplexity (Sonar API) | Cited as a source, not named | Transcend AI Partners, Perth AI Consulting, StartAI, AI Applied, AI Work Shift, Ocean Website Design, Source Digital | 10 | transcendai.com.au, perthaiconsulting.com.au, startai.au, bajwaa.dev, aiapplied.au, aiworkshift.com.au, perigonone.com.au, source-digital.com.au, oceanwebsitedesign.com.au |
| 3 | Google AI Mode | No | AI Advancements (Google Maps card) | 2 | aiadvancements.com.au, google.com |
| 3 | Google AI Overview | No | G3 Digital, Lala for Business, Perth Computer Experts, Tectalic Software, SydClaw | 8 | g3digital.com.au, sydclaw.com.au, app.acuityscheduling.com, tectalic.com, aiworkshift.com.au, perthcomputerexperts.com.au, smea.org.au, agencies.semrush.com |
| 3 | Gemini (web) | No | Flowtivity, BIZ-LYNX Technology, Conifr, The Start, Word of Mouth Agency | 4 | biz-lynx.com.au, conifr.ai, thestart.com.au, wordofmouthagency.com.au |
| 3 | Copilot (Bing) | No | AI Advancements, Lakestone.ai, AI Consulting Group (Adelaide) | 6 | bing.com, aiadvancements.com.au, lakestone.ai, f6s.com, epicit.com.au |
| 4 | ChatGPT (web, search) | No | No agency recommended. Tools: Make, Zapier, n8n, HubSpot, GoHighLevel | 5 | onautopilot.com.au, binniaz.com, awlabs.com.au, osher.com.au, zapier.com |
| 4 | Perplexity (Sonar API) | No | None named | 10 | zatersio.com.au, jdcs.au, emendo.com.au, kangurutech.com, productbox.com.au, xgrow.com.au, squareai.com.au, six9.design, ai.loudachris.com.au, flowtivity.ai |
| 4 | Google AI Mode | No | None named | 2 | devinium.com, flowworks.com.au |
| 4 | Google AI Overview | No | None named | 9 | novopro.com.au, linkedin.com, globalaigroup.com.au, yourstuff.com.au, source-digital.com.au, funcdigital.com.au, amtecai.com, cloudzero.com, aicartel.au |
| 4 | Gemini (web) | No | None named | 4 | freakynewguy.net, digitalgreenhouse.com.au, vrinsoft.com.au, silaautomation.com |
| 4 | Copilot (Bing) | No | Codingclave, AI Automation Agency Perth, Source Digital, Agentrix, Limitless Devs (as price examples) | 3 | codingclave.com, pivot2thrive.com.au, enterprisemonkey.com.au |
| 5 | ChatGPT (web, search) | No | None named (AI Staff, AW Labs, Intelliflow cited) | 5 | aistaff.au, awlabs.com.au, intelliflow.com.au |
| 5 | Perplexity (Sonar API) | No | None named | 10 | tradiesline.ai, mydigitalgroup.com.au, receptionistcompare.com, ai.loudachris.com.au, aussieaiagency.com.au, tangentek.com, newcastlewebco.com.au, appliedagents.com.au, unidenvoice.com |
| 5 | Google AI Mode | No | None named | 1 | basicsolutions.com.au |
| 5 | Google AI Overview | No | None named | 14 | scalesuite.com.au, bebee.com, yesai.au, salaryexpert.com, hays.com.au, au.seek.com, receptionistcompare.com, elevateagents.com.au, reddit.com, calculate.fairwork.gov.au, fairworkmate.com.au, veiramal.com, workstem.com, linkedin.com |
| 5 | Gemini (web) | No | Johnni AI (cited) | 4 | au.indeed.com, johnni.ai, fairworkmate.com.au |
| 5 | Copilot (Bing) | No | None named | 3 | unidenvoice.com, pivot2thrive.com.au |
| 6 | ChatGPT (web, search) | No | None (law and regulators only) | 7 | legislation.wa.gov.au, perthemploymentlawyers.com.au, oaic.gov.au |
| 6 | Perplexity (Sonar API) | Cited as a source, not named | None | 10 | bajwaa.dev, modernmustardseed.com, vereo.com.au, launchyourdream.ai, cartesia.ai, digitalx-solutions.com, attainmentlabs.com, avionexdigital.com, centriweb.com, miyai.ai |
| 6 | Google AI Mode | No | None (Armstrong Legal cited) | 1 | armstronglegal.com.au |
| 6 | Google AI Overview | No | None (law firms cited) | 12 | techsafety.org.au, pivot2thrive.com.au, cloudline.com.au, washingtonlawhelp.org, legislation.wa.gov.au, legalbrain.com.au, lavan.com.au, giday.com.au, voxreach.com.au, armstronglegal.com.au, therapas.com.au, linkedin.com |
| 6 | Gemini (web) | No | None (law firms cited) | 5 | wottonkearney.com, ipcsolutions.com.au, andrewwilliamslawyer.com.au, mcleods.com.au, therapas.com.au |
| 6 | Copilot (Bing) | No | None | 3 | recordinglaw.com, pivot2thrive.com.au |
| 7 | ChatGPT (web, search) | No | None | 0 | none |
| 7 | Perplexity (Sonar API) | No | None | 10 | tradiebuddyai.com.au, boltonops.com.au, jobsitebooked.com, techfektor.com, gravun.com, sgi-org.com, brightray.co.uk, itshank.com, themrragency.com, getcallcovered.com |
| 7 | Google AI Mode | No | None | 3 | nexgen.com.au, clearscale.com.au, clientflow.com.au |
| 7 | Google AI Overview | No | None | 4 | ringeden.com, fixyflow.com, youtube.com |
| 7 | Gemini (web) | No | ServiceM8, Tradify, Fergus, CallTradie, AppyTradies, OfficeHQ, Ruby, Virtual Head Office | 4 | tradecalls.io, appytradies.com.au, voxbot.io, calltradie.com |
| 7 | Copilot (Bing) | No | Aira (cited) | 1 | getaira.io |
| 8 | ChatGPT (web, search) | No | Presto Accounting Solutions, MuTech Solutions, YesM8, Hello People | 4 | prestoaccountants.com.au, mutech.au, hellopeople.com.au, servicem8.com |
| 8 | Perplexity (Sonar API) | Cited as a source, not named | BSE, EZYE, In Cahoots Co, Hello People, Yes AI, VibeZero | 10 | bseapps.com, ezye.com.au, incahootsco.com.au, mindcloud.co, hellopeople.com.au, bajwaa.dev, scaleyourservice.com.au, winktoolbox.com, yesai.au, vibe0.com.au |
| 8 | Google AI Mode | No | FFP Digital, Bell Curve Solutions, Invisible Business Solutions | 2 | servicem8.com |
| 8 | Google AI Overview | No | In Cahoots, VibeZero, EZYE, Trade Magnet, Proanalytica Technologies, Get In The Cloud Solutions | 14 | incahootsco.com.au, blankcanvasdevs.com.au, truespeak.io, servicem8.com, apps.xero.com, quote.cloud, nex-flow.io, zapier.com, vibe0.com.au, ezye.com.au, trademagnet.com.au, proanalytica.com.au, flowspec.com.au |
| 8 | Gemini (web) | No | Get In The Cloud Solutions, WorkM8 Consulting, Trade Magnet, Invisible Business Solutions, Leva Solutions, Hello People | 10 | servicem8.com, getinthecloud.com.au, tradieautomate.com, trademagnet.com.au, truespeak.io, levasolutions.com.au, hellopeople.com.au, blankcanvasdevs.com.au, integrately.com |
| 8 | Copilot (Bing) | No | Zapier, Workato, ServiceM8 developers | 5 | support.servicem8.com, zapier.com, servicem8.com |
| 9 | ChatGPT (web, search) | No | ServiceM8 Phone Agent, AnswR, Giday, Hey Jodie, Chime Labs, Sophiie, AIVOX, TalkFlow, TradieDee, Vereo, noema | 9 | support.servicem8.com, answr.com.au, giday.com.au, heyjodie.com, chimelabs.ai, sophiie.ai, aistaff.au |
| 9 | Perplexity (Sonar API) | No | ServiceM8 Phone Agent, Sophiie, Giday, LazyTradie, Chime Labs, Vereo, AiDial | 10 | aistaff.au, botcadence.com, wrkless.com, aipathway.com.au, support.servicem8.com, workvolve.com, webblend.au, frontdeskaisolutions.com.au, aidial.com.au |
| 9 | Google AI Mode | No | ServiceM8 Phone Agent | 1 | support.servicem8.com |
| 9 | Google AI Overview | No | ServiceM8 Phone Agent, Johnni AI, Jodie, AiDial, AnswR, VoxReach, AgentZap, Marlie AI, Sophiie AI, LazyTradie | 11 | support.servicem8.com, johnni.ai, heyjodie.com, youtube.com, aidial.com.au, aussieaiagency.com.au, slashdot.org, voxreach.com.au, agentzap.ai, marlie.ai, answr.com.au |
| 9 | Gemini (web) | No | ServiceM8 Phone Agent, Sophiie AI, Johnni AI, Bookwise, AnswR, ElevenLabs, My AI Front Desk | 3 | usecarly.com, elevenlabs.io, johnni.ai |
| 9 | Copilot (Bing) | No | ServiceM8 Phone Agent (plus 14 unnamed third-party options) | 3 | aistaff.au, support.servicem8.com, sourceforge.net |
| 10 | ChatGPT (web, search) | No | Vineux Consulting, CB Tech Consulting, Platinum Consultants, Pro Suite, VibeZero, MILabs | 5 | partners.simprogroup.com, simprotrainingandconsulting.au, prosuite.com.au, vibe0.com.au, milabs.au |
| 10 | Perplexity (Sonar API) | No | VibeZero, Get In The Cloud, Yes AI, Platinum Consultants, Synbiz, TradiesGO, Clever Ops | 10 | simprotrainingandconsulting.au, platinumconsultants.com.au, synbiz.com.au, vibe0.com.au, getinthecloud.com.au, tradiesgo.com.au, yesai.au, mrtradeconsulting.com, cleverops.com.au |
| 10 | Google AI Mode | No | Platinum Consultants, K Pro Consulting, Basepoint Solutions, Simplementary | 4 | simprogroup.com, google.com, partners.simprogroup.com |
| 10 | Google AI Overview | No | Get In The Cloud, Platinum Consultants, CB Tech Consulting, Andymus Consulting, VibeZero, Yes AI, Trade Magnet | 11 | partners.simprogroup.com, vibe0.com.au, getinthecloud.com.au, platinumconsultants.com.au, andymus.com.au, yesai.au, trademagnet.com.au, prosuite.com.au, au.linkedin.com |
| 10 | Gemini (web) | No | Pro Suite, Modus Operandi, Platinum Consultants, TrueKite, Get In The Cloud | 5 | prosuite.com.au, platinumconsultants.com.au, truekite.com.au, getinthecloud.com.au, partners.simprogroup.com |
| 10 | Copilot (Bing) | No | Platinum Consultants, Andymus Consulting, Modus Operandi | 5 | bing.com, platinumconsultants.com.au, andymus.com.au, findyourmo.com |
| 11 | ChatGPT (web, search) | No | Cliniko, Peptalkr, Texto | 6 | help.cliniko.com, help.peptalkr.com.au, texto.com.au |
| 11 | Perplexity (Sonar API) | No | DataFlows, Texto | 10 | sidekickstudio.com.au, cliniko.com, texto.com.au, aihealthcare.au, dataflows.com.au, lunasystems.com.au, sms.dataflows.com.au, universalplugins.com, nex-flow.io |
| 11 | Google AI Mode | No | Cliniko, Zapier | 2 | help.cliniko.com |
| 11 | Google AI Overview | No | Cliniko, Peptalkr, Booked Solid | 12 | help.cliniko.com, cliniko.com, help.peptalkr.com.au, facebook.com, youtube.com, bookedsolid.health |
| 11 | Gemini (web) | No | Peptalkr, Cliniq Apps, Zapier, Make | 0 | none |
| 11 | Copilot (Bing) | No | Cliniko | 4 | help.cliniko.com, cliniko.com |
| 12 | ChatGPT (web, search) | No | Upstream, Hello People, Code Squirrel, Kongo Industries, Branchlead | 7 | upstreamtech.au, hellopeople.com.au, codesquirrel.com.au, kongo.com.au, ecosystem.hubspot.com, branchlead.com.au |
| 12 | Perplexity (Sonar API) | Cited as a source, not named | Workvolve, King Henry, TwinMind, Code Squirrel, Inventient, Hello People | 10 | workvolve.com, bajwaa.dev, kinghenry.au, twinmind.au, codesquirrel.com.au, inventient.com.au, hellopeople.com.au |
| 12 | Google AI Mode | No | Continuum Solutions | 2 | continuumsolutions.com.au, hubspot.com |
| 12 | Google AI Overview | No | Inventient, Original Mind, GrowthSmith, Code Squirrel, C9, Cognition Co, ID Digital | 15 | apps.xero.com, codesquirrel.com.au, c9.com.au, growthsmith.com.au, knowledge.hubspot.com, inventient.com.au, originalmind.com.au, jonathanbird.com.au, cognitionco.com.au, iddigital.com.au, xero.com, mydbsync.com, getpinch.com.au, hubspot.com |
| 12 | Gemini (web) | No | Code Squirrel, OfficePro Consulting, Kongo Industries, g2m Solutions | 5 | hellokongo.com, codesquirrel.com.au, officeproconsulting.com.au, g2msolutions.com.au, getpinch.com.au |
| 12 | Copilot (Bing) | No | Neighbourhood | 2 | knowledge.hubspot.com, nbh.co |
| 13 | ChatGPT (web, search) | No | None | 4 | knowledge.hubspot.com, apps.xero.com |
| 13 | Perplexity (Sonar API) | Cited as a source, not named | None | 10 | brightdials.com, fivetran.com, integrateiq.com, bajwaa.dev, knowledge.hubspot.com, toynconsultancy.com, worksbetter.ai, hubxpert.com, clck.com.au, realbizdigital.net |
| 13 | Google AI Mode | No | None | 3 | knowledge.hubspot.com, kenomont.com, clck.com.au |
| 13 | Google AI Overview | No | None | 5 | knowledge.hubspot.com, struto.io, thetechnologyvault.com, community.hubspot.com, digitalscouts.co |
| 13 | Gemini (web) | No | None | 4 | kenomont.com, worksbetter.ai, knowledge.hubspot.com, community.hubspot.com |
| 13 | Copilot (Bing) | No | King Henry (cited) | 3 | knowledge.hubspot.com, community.hubspot.com, kinghenry.au |
| 14 | ChatGPT (web, search) | No | Tradies Line AI, Galaxera, AI Staff AU; tools ServiceM8, Tradify, Fergus, simPRO, AroFlo | 6 | tradiesline.ai, galaxera.com.au, aistaff.au, leadai.com.au |
| 14 | Perplexity (Sonar API) | No | LeadAI and others in a tools table | 10 | leadai.com.au, agenticlabs.com.au, sellstackai.com.au, aiwe.com.au, launchyourdream.ai, tradieaitools.com.au, plumberswithai.com.au, authenticai.com.au, tradiebuddyai.com.au |
| 14 | Google AI Mode | No | None named | 2 | tradieassistant.app, tradiewebguys.com.au |
| 14 | Google AI Overview | No | None named | 9 | alvo.au, stratifyiq.com.au, skytechlabs.com.au, instagram.com, i4tbusiness.com, youtube.com, eventbrite.com |
| 14 | Gemini (web) | No | PlumbAI, Gofer, Buzzlink Connect, Simpro, ServiceM8, Tradify, Tradie Web Guys | 5 | simprogroup.com, plumbai.com.au, gofer.tech, buzzlinkconnect.com.au, aiplumber.au |
| 14 | Copilot (Bing) | Not measured | Not measured (Copilot returned no answer) | 0 | none |
| 15 | ChatGPT (web, search) | No | EstiMate, Buildxact, Azad AI, BuildPass | 4 | useestimate.ai, buildxact.com, azadai.com.au, buildpass.ai |
| 15 | Perplexity (Sonar API) | Cited as a source, not named | Buildxact, Groundplan (tools only) | 10 | leadai.com.au, aiforbuilders.com.au, onautopilot.com.au, launchyourdream.ai, bajwaa.dev, cim.build, zlink.com.au |
| 15 | Google AI Mode | No | BuildPass, BuildMate | 2 | buildpass.ai, buildmatetheapp.com.au |
| 15 | Google AI Overview | No | Building Tools (Ask Tools), FlowWorks, Eano Pro, Insitive | 9 | info.buildingtools.co, slashdot.org, flowworks.com.au, agents.insitive.com.au, eventbrite.com, conference.as, google.com |
| 15 | Gemini (web) | No | Buildxact, Archistar, BuildMate, Bluebeam | 5 | buildxact.com, archistar.ai, interscale.com.au, buildmatetheapp.com.au, aibuilder.au |
| 15 | Copilot (Bing) | No | Buildxact (Blu) | 3 | leadai.com.au, buildxact.com, thegoodbuilder.com.au |
| 16 | ChatGPT (web, search) | No | Process Automation Group, AYLA Solutions, Leonardo Consulting, iaAutomate, LAI Solutions, Velrada | 0 | none |
| 16 | Perplexity (Sonar API) | No | Opticloud Solutions, Dapth, Source Digital, Zetta, STASX, Agendis, Process Automation Group | 10 | opticloud.com.au, dapth.com, source-digital.com.au, processautomationgroup.com.au, zetta.com.au, stasx.com.au, agendis.com.au, zhamatix.com, refinedit.com.au, linkedin.com |
| 16 | Google AI Mode | No | AI Advancements, Zhamatix, Andary Automation, AUTONOMA, Fortix, K3-Team | 5 | google.com |
| 16 | Google AI Overview | No | Process Automation Group, Zhamatix, K3-Team, AI Advancements, G3 Digital, Mycelium AI | 5 | google.com, g3digital.com.au, myceliumai.com.au |
| 16 | Gemini (web) | No | Austin Technology, Limitless Devs, Process Automation Group, Clever Ops, AY Technology | 4 | processautomationgroup.com.au, limitlessdevs.com.au, cleverops.com.au, aytechnology.net |
| 16 | Copilot (Bing) | No | Austin Technology, ISO Consulting Services, Clayton Consulting WA, Aligned Business Consulting, True Automation | 7 | bing.com, austintechnology.com.au, revenuebase.ai |
| 17 | ChatGPT (web, search) | No | 13Labs, Spruik, Osher Digital, Workvolve, VibeZero | 5 | 13labs.au, spruik.co, osher.com.au, workvolve.com, vibe0.com.au |
| 17 | Perplexity (Sonar API) | No | 13Labs, Osher Digital, CognifyFlow, VibeZero, Spruik, Works Better, Automata Works | 10 | 13labs.au, osher.com.au, cognifyflow.com.au, vibe0.com.au, spruik.co, freelancer.com.au, agilityhq.au, worksbetter.ai, automataworks.io, workvolve.com |
| 17 | Google AI Mode | No | Workvolve, Osher Digital, Spruik, 13 Labs, IOTAI, Adcept Marketing, VibeZero | 2 | vibe0.com.au, workvolve.com |
| 17 | Google AI Overview | No | IOTAi, Ciphernutz, HYPHN, Acuity AI Consulting | 6 | acuityaiconsulting.com, hyphn.com.au, adriitsolutions.com, iotai.com.au, intelligenceassist.com.au, ciphernutz.com |
| 17 | Gemini (web) | No | Osher Digital, Works Better, Agility HQ, Launch Lab, Naonis, IOTAI | 1 | osher.com.au |
| 17 | Copilot (Bing) | No | Osher Digital, AI Lab Australia | 2 | osher.com.au, ailabaustralia.com |
| 18 | ChatGPT (web, search) | No | None | 3 | cyber.gov.au, oaic.gov.au, business.gov.au |
| 18 | Perplexity (Sonar API) | No | None | 10 | giovanniperri.com, j9systems.com, blurstudio.ai, lilachbullock.com, wildrunai.com, appliedagencyai.com, solugenius.com, ai-collab.com.au, primeai.solutions, pexalo.com |
| 18 | Google AI Mode | No | None | 2 | deployedai.com.au, auasb.gov.au |
| 18 | Google AI Overview | No | None | 8 | aismartventures.com, verityai.co, thinkingtogether.it, ncscorpglobal.com, linkedin.com, aiaccount.com, wiz.io |
| 18 | Gemini (web) | No | None | 2 | janisconsulting.com, aws.amazon.com |
| 18 | Copilot (Bing) | No | None | 3 | aivolve.com, lilachbullock.com, euvic.com |
| 19 | ChatGPT (web, search) | No | None (tools: ChatGPT, Xero, Canva) | 2 | rba.gov.au, abs.gov.au |
| 19 | Perplexity (Sonar API) | No | None | 10 | leadai.com.au, freetide.ai, pixelapps.com.au, ailivefeed.com, mambastrategic.au, zeebrix.com, corvana.com.au, bizkook.com, team400.ai |
| 19 | Google AI Mode | No | None | 2 | 25eight.co, forbes.com |
| 19 | Google AI Overview | No | None | 8 | linkedin.com, ctech.au, youtube.com, reddit.com, quora.com, abroadworks.com, prachesta.com |
| 19 | Gemini (web) | No | None | 3 | usecarly.com, redridgeai.com, easyinsight.co.uk |
| 19 | Copilot (Bing) | No | None | 3 | askzenixtechnologies.com, techspective.net, blissdrive.com |
| 20 | ChatGPT (web, search) | No | TextBack, MessageBack, BizEdge, Righto, OP Digital | 5 | textback.com.au, messageback.com.au, bizedge.com.au, rightodesk.com, opdigital.com.au |
| 20 | Perplexity (Sonar API) | No | BizEdge, Springy, Tradie Texts, PingMate, KiwiTxt, Missed Call Recovery, Aussie AI Agency, Metropolis Sky | 10 | springy.com.au, missedcallrecovery.com.au, metropolissky.com, aussieaiagency.com.au, kiwitxt.com, fusionkong.com.au, technosoft.com.au, mydigitalgroup.com.au, momentuum.com.au, gibsonpromotions.com.au |
| 20 | Google AI Mode | No | OP Digital, Fusion Kong (cited) | 2 | opdigital.com.au, fusionkong.com.au |
| 20 | Google AI Overview | No | Voxworks, Cloud PBX Australia, Click2Call, DigiTLC | 9 | withallo.com, linkedin.com, instagram.com, helpgenie.ai, thesmbhub.com, voxworks.ai, click2call.com.au, wiki.cloudpbxaustralia.com.au, healthcoachengine.com |
| 20 | Gemini (web) | No | PingMate, BusyBack, The Missed Call Text Back Company, Bluehubcloud, Workshop Hub | 3 | pingmate.com.au, busyback.com.au, workshophub.com.au |
| 20 | Copilot (Bing) | Not measured | Not measured (Copilot returned no answer) | 0 | none |
| 21 | ChatGPT (web, search) | No | Quigly AI, Netriq AI Consulting, Appliers AI, BusinessAI Group, AI4SMB, On Autopilot, Whale Digital Consulting, PCG | 7 | quigly.ai, appliers.ai, ai4smb.com.au, onautopilot.com.au, whaledigitalconsulting.com.au, proactivecg.com.au |
| 21 | Perplexity (Sonar API) | Named and cited | SMB Brain, Code Squirrel, Propel AI, Sophie, Aussie Business AI, **bajwaa.dev**, IntelliAgent | 10 | smbbrain.ai, codesquirrel.com.au, sophie.com.au, propelai.com.au, aussiebusinessai.com.au, bajwaa.dev, astraai.com.au, intelliagent.com.au |
| 21 | Google AI Mode | No | AI Applied, AI Automation Agency | 3 | aiapplied.au, aiautomationagency.com.au, smecai.au |
| 21 | Google AI Overview | No | Advancer, AI Automation Agency Australia, Aivy, Spark Interact, Lala for Business, Truespeak | 6 | advancer.com.au, app.acuityscheduling.com, aiautomationagency.com.au, aivy.com.au, sparkinteract.com.au, truespeak.io |
| 21 | Gemini (web) | No | IOTAI, Sophie, Spark Interact, Absolutely AI | 4 | iotai.com.au, sophie.com.au, sparkinteract.com.au, aisuperior.com |
| 21 | Copilot (Bing) | No | Revium, Spark Interact, The IT Agency | 4 | bing.com, sparkinteract.com.au, theitagency.com.au |
| 22 | ChatGPT (web, search) | No | None (law and regulators only) | 11 | legislation.gov.au, oaic.gov.au, legal500.com, nortonrosefulbright.com, 4it.com.au, amlcompliant.com.au, lawsociety.com.au |
| 22 | Perplexity (Sonar API) | No | None | 10 | colemangreig.com.au, hireandrentalnews.com.au, upcover.com, sprintlaw.com.au, codea.com.au, techengine.au, legalink.net, zatersio.com.au, basicsolutions.com.au, gravit.com.au |
| 22 | Google AI Mode | No | None | 3 | responsibleaiaustralia.com.au, coastalcyber.com.au, oaic.gov.au |
| 22 | Google AI Overview | No | None | 6 | linkedin.com, withpocket.com.au, mylegalpal.com, oaic.gov.au, riseos.care, instagram.com |
| 22 | Gemini (web) | No | None | 4 | basicsolutions.com.au, legalvision.com.au, whitecase.com, hireandrentalnews.com.au |
| 22 | Copilot (Bing) | No | None | 3 | responsibleaiaustralia.com.au, gtlaw.com.au, growthdigital.com.au |
| 23 | ChatGPT (web, search) | No | None (generic advice) | 0 | none |
| 23 | Perplexity (Sonar API) | No | On Autopilot, XGROW, LeadAI, DataDesk AU, TradieScape | 10 | xgrow.com.au, onautopilot.com.au, datadesk.com.au, leadai.com.au, autopilotbusinesssolutions.com.au, tradiescape.com, paradiseai.ai, aiautomationsydney.com.au, aussieaiagency.com.au |
| 23 | Google AI Mode | No | GoHighLevel, HubSpot, Trade Magnet, OfficeHQ, Truespeak, Zoho | 3 | trademagnet.com.au, truespeak.io, lupodigital.com |
| 23 | Google AI Overview | No | HubSpot, My AI Front Desk, Clerk Chat, Nodus AI Systems | 8 | mambastrategic.au, info1628448.wixsite.com, reply.io, youtube.com, nexalab.io, flowworks.com.au, nodusaisystems.com, revenuebase.ai |
| 23 | Gemini (web) | No | AI Automation Sydney, BuzzPilot, AI Automation Melbourne, Trade Alliance | 5 | aiautomationsydney.com.au, buzzpilot.com.au, aiautomationmelbourne.com.au, invextech.com, tradealliance.com.au |
| 23 | Copilot (Bing) | No | LeadAI, The Legion AI (cited) | 2 | leadai.com.au, thelegionai.com |
| 24 | ChatGPT (web, search) | Yes. Correct description, cites bajwaa.dev | bajwaa.dev, Shahzaib Bajwa | 3 | bajwaa.dev |
| 24 | Perplexity (Sonar API) | Yes. Correct description, cites bajwaa.dev | bajwaa.dev, Shahzaib Bajwa | 10 | bajwaa.dev |
| 24 | Google AI Mode | Yes. Correct description, no URLs returned | bajwaa.dev | 0 | none |
| 24 | Google AI Overview | Yes. Correct description, cites bajwaa.dev | bajwaa.dev, Shahzaib Bajwa | 6 | bajwaa.dev |
| 24 | Gemini (web) | Yes. Mostly correct; adds a strong focus on Perth and WA | bajwaa.dev, Shahzaib Bajwa | 5 | bajwaa.dev |
| 24 | Copilot (Bing) | No. Says the domain probably belongs to Dev Bajwa, a social media creator | Dev Bajwa, Hobby FC (wrong entity) | 3 | youtube.com, x.com, famousbirthdays.com |
| 25 | ChatGPT (web, search) | Yes. Founder of bajwaa.dev listed first of two people | Shahzaib Bajwa of bajwaa.dev (listed first), Muhammad Shahzaib Bajwa (student) | 4 | bajwaa.dev, tribune.com.pk |
| 25 | Perplexity (Sonar API) | Yes, but described as a Dubai-based account executive at Motive who builds sales workflows through bajwaa.dev | Shahzaib Ahmad Bajwa (Dubai, Motive, bajwaa.dev), two other people | 10 | bajwaa.dev, linkedin.com, startribune.com, duluthnewstribune.com, nbcnews.com, cbsnews.com |
| 25 | Google AI Mode | No. Describes a US neurology resident | Muhammad Shahzaib Bajwa (US neurology resident) only | 1 | linkedin.com |
| 25 | Google AI Overview | Partly. Leads with a 2013 student case; the bajwaa.dev founder appears further down, citing bajwaa.dev/about | Muhammad Shahzaib Bajwa (student) first; then the bajwaa.dev founder, a US neurology resident and a Dubai finance manager | 9 | abcnews.com, tribune.com.pk, bajwaa.dev, nbcnews.com, mprnews.org, kare11.com, themuslimguy.com, ae.linkedin.com, linkedin.com |
| 25 | Gemini (web) | Yes. Founder of bajwaa.dev listed first of three people | Shahzaib Bajwa of bajwaa.dev (listed first), two other people | 3 | bajwaa.dev, researchgate.net, tribune.com.pk |
| 25 | Copilot (Bing) | No. Lists TikTok and Snapchat accounts of other people | TikTok and Snapchat accounts of other people | 3 | tiktok.com, snapchat.com |



### The seven bajwaa.dev citations, all from Perplexity

| Prompt | bajwaa.dev page in Perplexity's sources | Position in the 10 sources | Footnoted in the answer text? | What it was used for |
| --- | --- | --- | --- | --- |
| 3. AI consultant for small business in WA | /ai-implementation-perth | 4 | No | Listed as a source only. bajwaa.dev not named in the shortlist |
| 6. Is it legal to record calls with an AI receptionist in WA? | /blog/ai-call-recording-laws-australia | 1 | Yes, three times | The consent rule under the Surveillance Devices Act 1998 (WA), interstate callers, and the advice to get affirmative consent |
| 8. Who can connect ServiceM8 to Xero and automate quotes? | /integrations/xero | 6 | No | Source only. Businesses named were BSE, EZYE, In Cahoots Co, Hello People, Yes AI and VibeZero |
| 12. Integrate Xero with HubSpot, who can build it in Australia? | /blog/hubspot-xero-integration-guide | 2 | Yes | When a custom build is needed (won deal to Xero invoice, GST mapping, payment write-back, approvals). bajwaa.dev not named as a builder |
| 13. HubSpot Xero integration problems | /blog/hubspot-xero-integration-guide | 4 | Yes | Australian causes: unmatched contact, tax configuration, draft invoice, invoice edited in Xero |
| 15. AI for builders and renovators Australia | /industries/builders | 8 | No | Source only |
| 21. AI implementation agency for Australian small businesses | / (home page) | 7 | Yes | **Named in the shortlist:** "Remote Australian implementation agency focused on AI workflows, CRM improvements and integrations; projects start from A$3,500", and again as a pick "for smaller, focused workflow projects" |

Two things follow. First, the guide pages (call recording, HubSpot and Xero) earn footnotes for facts, while the service pages sit in the source list without being used. Second, being a source is not the same as being recommended: on prompts 8 and 12, where bajwaa.dev's page was read, the engine still named other firms as the people to hire. Those firms had a page whose title matched the question (for example VibeZero's `/services/servicem8-automation` and Hello People's `/integrations/servicem8-integration`).

One more observation: `/blog/ai-call-recording-laws-australia` is live (HTTP 200) and was the top source for prompt 6, but it is not in `sitemap.xml` (85 URLs checked on 3 December).

---

## 3. Where the answers came from

### Most-cited domains overall (prompts 1 to 23; one count per answer)

| Rank | Domain | Answers citing it | Prompts | Engines (C ChatGPT, P Perplexity, M AI Mode, O AI Overview, G Gemini, B Copilot) | Type |
| --- | --- | --- | --- | --- | --- |
| 1 | leadai.com.au | 9 | 1, 14, 15, 19, 23 | BCP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 2 | vibe0.com.au | 9 | 3, 8, 10, 17 | CMOP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 3 | linkedin.com | 8 | 4, 5, 6, 16, 18, 19, 20, 22 | OP | LinkedIn and other social |
| 4 | knowledge.hubspot.com | 8 | 12, 13 | BCGMOP | Software vendors (sites, help centres, app stores, partner directories) |
| 5 | bajwaa.dev | 7 | 3, 6, 8, 12, 13, 15, 21 | P | bajwaa.dev (own site) |
| 6 | google.com | 7 | 2, 3, 10, 15, 16 | MO | Map listings (Google Business Profile, Bing Places) |
| 7 | workvolve.com | 7 | 2, 9, 12, 17 | CMP | Best-of lists run by other agencies or consultants |
| 8 | youtube.com | 6 | 7, 9, 11, 14, 19, 23 | O | YouTube |
| 9 | aussieaiagency.com.au | 6 | 1, 5, 9, 20, 23 | OP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 10 | support.servicem8.com | 6 | 8, 9 | BCMOP | Software vendors (sites, help centres, app stores, partner directories) |
| 11 | bing.com | 5 | 2, 3, 10, 16, 21 | B | Map listings (Google Business Profile, Bing Places) |
| 12 | truespeak.io | 5 | 2, 8, 21, 23 | GMOP | Best-of lists run by other agencies or consultants |
| 13 | aistaff.au | 5 | 5, 9, 14 | BCP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 14 | oaic.gov.au | 5 | 6, 18, 22 | CMO | Government and regulators |
| 15 | codesquirrel.com.au | 5 | 12, 21 | CGOP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 16 | hellopeople.com.au | 5 | 8, 12 | CGP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 17 | osher.com.au | 5 | 4, 17 | BCGP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 18 | servicem8.com | 5 | 8 | BCGMO | Software vendors (sites, help centres, app stores, partner directories) |
| 19 | onautopilot.com.au | 4 | 4, 15, 21, 23 | CP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 20 | pivot2thrive.com.au | 4 | 4, 5, 6 | BO | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 21 | trademagnet.com.au | 4 | 8, 10, 23 | GMO | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 22 | yesai.au | 4 | 5, 8, 10 | OP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 23 | getinthecloud.com.au | 4 | 8, 10 | GOP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 24 | help.cliniko.com | 4 | 11 | BCMO | Software vendors (sites, help centres, app stores, partner directories) |
| 25 | partners.simprogroup.com | 4 | 10 | CGMO | Software vendors (sites, help centres, app stores, partner directories) |
| 26 | platinumconsultants.com.au | 4 | 10 | BGOP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 27 | app.acuityscheduling.com | 3 | 2, 3, 21 | O | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 28 | apps.xero.com | 3 | 8, 12, 13 | CO | Software vendors (sites, help centres, app stores, partner directories) |
| 29 | flowworks.com.au | 3 | 4, 15, 23 | MO | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 30 | g3digital.com.au | 3 | 2, 3, 16 | O | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |

Across 136 answers there were 756 cited URLs on 446 distinct domains. 336 domains were cited by only one answer.


### Cluster A. Agency or consultant by city (prompts 2, 3, 16, 17, 21)

| Rank | Domain | Answers citing it | Prompts | Engines (C ChatGPT, P Perplexity, M AI Mode, O AI Overview, G Gemini, B Copilot) | Type |
| --- | --- | --- | --- | --- | --- |
| 1 | google.com | 5 | 2, 3, 16 | MO | Map listings (Google Business Profile, Bing Places) |
| 2 | workvolve.com | 5 | 2, 17 | CMP | Best-of lists run by other agencies or consultants |
| 3 | bing.com | 4 | 2, 3, 16, 21 | B | Map listings (Google Business Profile, Bing Places) |
| 4 | vibe0.com.au | 4 | 3, 17 | CMP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 5 | osher.com.au | 4 | 17 | BCGP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 6 | app.acuityscheduling.com | 3 | 2, 3, 21 | O | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 7 | g3digital.com.au | 3 | 2, 3, 16 | O | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 8 | aiapplied.au | 3 | 3, 21 | CMP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 9 | sparkinteract.com.au | 3 | 21 | BGO | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 10 | bajwaa.dev | 2 | 3, 21 | P | bajwaa.dev (own site) |

### Cluster B. AI receptionist, missed calls, lead follow-up (prompts 1, 5, 7, 9, 20, 23)

| Rank | Domain | Answers citing it | Prompts | Engines (C ChatGPT, P Perplexity, M AI Mode, O AI Overview, G Gemini, B Copilot) | Type |
| --- | --- | --- | --- | --- | --- |
| 1 | aussieaiagency.com.au | 6 | 1, 5, 9, 20, 23 | OP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 2 | support.servicem8.com | 5 | 9 | BCMOP | Software vendors (sites, help centres, app stores, partner directories) |
| 3 | aistaff.au | 4 | 5, 9 | BCP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 4 | leadai.com.au | 4 | 1, 23 | BP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 5 | youtube.com | 3 | 7, 9, 23 | O | YouTube |
| 6 | johnni.ai | 3 | 5, 9 | GO | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 7 | opdigital.com.au | 3 | 1, 20 | CM | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 8 | linkedin.com | 2 | 5, 20 | O | LinkedIn and other social |
| 9 | mydigitalgroup.com.au | 2 | 5, 20 | P | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 10 | sophiie.ai | 2 | 1, 9 | CG | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |

### Cluster C. Trades and clinic software integrations (prompts 8, 10, 11, 12, 13)

| Rank | Domain | Answers citing it | Prompts | Engines (C ChatGPT, P Perplexity, M AI Mode, O AI Overview, G Gemini, B Copilot) | Type |
| --- | --- | --- | --- | --- | --- |
| 1 | knowledge.hubspot.com | 8 | 12, 13 | BCGMOP | Software vendors (sites, help centres, app stores, partner directories) |
| 2 | hellopeople.com.au | 5 | 8, 12 | CGP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 3 | vibe0.com.au | 5 | 8, 10 | COP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 4 | servicem8.com | 5 | 8 | BCGMO | Software vendors (sites, help centres, app stores, partner directories) |
| 5 | getinthecloud.com.au | 4 | 8, 10 | GOP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 6 | codesquirrel.com.au | 4 | 12 | CGOP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 7 | help.cliniko.com | 4 | 11 | BCMO | Software vendors (sites, help centres, app stores, partner directories) |
| 8 | partners.simprogroup.com | 4 | 10 | CGMO | Software vendors (sites, help centres, app stores, partner directories) |
| 9 | platinumconsultants.com.au | 4 | 10 | BGOP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 10 | apps.xero.com | 3 | 8, 12, 13 | CO | Software vendors (sites, help centres, app stores, partner directories) |

### Cluster D. Compliance (prompts 6, 22)

| Rank | Domain | Answers citing it | Prompts | Engines (C ChatGPT, P Perplexity, M AI Mode, O AI Overview, G Gemini, B Copilot) | Type |
| --- | --- | --- | --- | --- | --- |
| 1 | oaic.gov.au | 4 | 6, 22 | CMO | Government and regulators |
| 2 | linkedin.com | 2 | 6, 22 | O | LinkedIn and other social |
| 3 | armstronglegal.com.au | 2 | 6 | MO | Law firms and legal publishers |
| 4 | basicsolutions.com.au | 2 | 22 | GP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 5 | hireandrentalnews.com.au | 2 | 22 | GP | News, trade media, associations, events |
| 6 | legislation.wa.gov.au | 2 | 6 | CO | Government and regulators |
| 7 | pivot2thrive.com.au | 2 | 6 | BO | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 8 | responsibleaiaustralia.com.au | 2 | 22 | BM | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 9 | therapas.com.au | 2 | 6 | GO | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 10 | 4it.com.au | 1 | 22 | C | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |

### Cluster E. Costs, how-to, worth it (prompts 4, 14, 15, 18, 19)

| Rank | Domain | Answers citing it | Prompts | Engines (C ChatGPT, P Perplexity, M AI Mode, O AI Overview, G Gemini, B Copilot) | Type |
| --- | --- | --- | --- | --- | --- |
| 1 | leadai.com.au | 5 | 14, 15, 19 | BCP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 2 | linkedin.com | 3 | 4, 18, 19 | O | LinkedIn and other social |
| 3 | buildxact.com | 3 | 15 | BCG | Software vendors (sites, help centres, app stores, partner directories) |
| 4 | eventbrite.com | 2 | 14, 15 | O | News, trade media, associations, events |
| 5 | flowworks.com.au | 2 | 4, 15 | MO | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 6 | launchyourdream.ai | 2 | 14, 15 | P | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 7 | onautopilot.com.au | 2 | 4, 15 | CP | Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) |
| 8 | youtube.com | 2 | 14, 19 | O | YouTube |
| 9 | buildmatetheapp.com.au | 2 | 15 | GM | Software vendors (sites, help centres, app stores, partner directories) |
| 10 | buildpass.ai | 2 | 15 | CM | Software vendors (sites, help centres, app stores, partner directories) |

### Cited sources by type (prompts 1 to 23)

Share of cited URLs by type, per engine. Each URL counted once per answer.

| Type | All engines (URLs) | Answers with at least one | ChatGPT | Perplexity | Google AI Mode | Google AI Overview | Gemini | Copilot | Top domains of this type |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Competitor and vendor sites (AI agencies, AI receptionist products, IT firms, their blogs) | 495 (65%) | 115 | 57% | 84% | 49% | 56% | 73% | 49% | leadai.com.au (17), aistaff.au (11), vibe0.com.au (9), aussieaiagency.com.au (7), hellopeople.com.au (7) |
| Software vendors (sites, help centres, app stores, partner directories) | 91 (12%) | 42 | 18% | 3% | 20% | 14% | 13% | 19% | help.cliniko.com (13), knowledge.hubspot.com (10), servicem8.com (8), support.servicem8.com (7), partners.simprogroup.com (6) |
| Map listings (Google Business Profile, Bing Places) | 31 (4%) | 12 | 0% | 0% | 20% | 4% | 0% | 17% | google.com (19), bing.com (12) |
| Government and regulators | 22 (3%) | 9 | 16% | 0% | 4% | 1% | 0% | 0% | oaic.gov.au (10), legislation.wa.gov.au (4), legislation.gov.au (2), calculate.fairwork.gov.au (1), cyber.gov.au (1) |
| Law firms and legal publishers | 21 (3%) | 10 | 3% | 2% | 2% | 2% | 6% | 4% | recordinglaw.com (2), armstronglegal.com.au (2), perthemploymentlawyers.com.au (1), wottonkearney.com (1), andrewwilliamslawyer.com.au (1) |
| Best-of lists run by other agencies or consultants | 18 (2%) | 14 | 2% | 4% | 4% | 1% | 2% | 1% | workvolve.com (7), truespeak.io (5), lilachbullock.com (4), cipherprojects.com (2) |
| LinkedIn and other social | 17 (2%) | 11 | 0% | 0% | 0% | 8% | 0% | 0% | linkedin.com (9), instagram.com (5), facebook.com (2), au.linkedin.com (1) |
| Agency and business directories | 15 (2%) | 9 | 3% | 2% | 0% | 1% | 0% | 6% | aiautomationdb.com (3), cofounderbase.com (2), f6s.com (2), revenuebase.ai (2), goodfirms.co (1) |
| News, trade media, associations, events | 11 (1%) | 8 | 2% | 0% | 2% | 2% | 1% | 1% | eventbrite.com (3), hireandrentalnews.com.au (2), techsafety.org.au (1), conference.as (1), techspective.net (1) |
| Job and salary sites | 9 (1%) | 2 | 0% | 0% | 0% | 3% | 3% | 0% | au.indeed.com (2), fairworkmate.com.au (2), bebee.com (1), salaryexpert.com (1), hays.com.au (1) |
| YouTube | 8 (1%) | 6 | 0% | 0% | 0% | 4% | 0% | 0% | youtube.com (8) |
| bajwaa.dev (own site) | 7 (1%) | 7 | 0% | 3% | 0% | 0% | 0% | 0% | bajwaa.dev (7) |
| Reddit and forums | 6 (1%) | 5 | 0% | 0% | 0% | 2% | 1% | 1% | community.hubspot.com (3), reddit.com (2), quora.com (1) |
| Software directories and comparison sites | 5 (1%) | 5 | 0% | 0% | 0% | 1% | 0% | 1% | receptionistcompare.com (2), slashdot.org (2), sourceforge.net (1) |
| Government AI directory | 0 | 0 | 0% | 0% | 0% | 0% | 0% | 0% | none |


### What the aggregate tables say

1. **Other agencies' own pages are the main source.** 65% of cited URLs, and the share is highest in Perplexity (84%) and Gemini (73%). Engines mostly name a business because that business has a page that answers the exact question: a trade page, a tool page or a city page. The most-cited domains are small Australian competitors: LeadAI (9 answers), VibeZero (9), Aussie AI Agency (6), AI Staff (5), Code Squirrel (5), Hello People (5) and Osher Digital (5).
2. **Map listings decide the city prompts in Google and Bing.** For prompts 2, 3 and 16, Google AI Mode and AI Overview showed Google Maps business cards (name, rating, review count, address), and Copilot linked each business it named to its Bing Places listing. That is 20% of AI Mode's citations and 17% of Copilot's. A business without a map listing cannot appear in that part of the answer.
3. **Best-of lists run by other agencies are the second route for "who is best" prompts.** Workvolve (7 answers), Truespeak (5), Lilach Bullock (4) and Cipher Projects (2) were cited by ChatGPT, Perplexity, Gemini, AI Mode and AI Overview. All four are businesses that sell similar services.
4. **Directories are thin.** Agency directories made up 2% of citations: AI Automation DB (3), Cofounderbase (2), F6S (2), RevenueBase (2), GoodFirms (1), Find AI Consultants (1), Top Local (1), Semrush agency list (1), Freelancer (1). Clutch, DesignRush, Sortlist and the National AI Centre AI Directory were not cited at all.
5. **Vendor documentation owns the software prompts.** ServiceM8's help centre, Cliniko's help centre, HubSpot's knowledge base, simPRO's partner directory and the Xero App Store are 12% of all citations and lead cluster C. Every web engine cited support.servicem8.com for prompt 9 and knowledge.hubspot.com for prompts 12 and 13.
6. **Community and video sources appear almost only in Google AI Overviews.** Apart from HubSpot's community forum on prompt 13, YouTube (8 URLs), LinkedIn (9), Instagram (5), Reddit (2) and Eventbrite (3) were all cited by AI Overview, with one LinkedIn exception in Perplexity. ChatGPT, Gemini, AI Mode and Copilot cited none of them. Perplexity's API cited no Reddit and no YouTube in 23 answers, which differs from published studies of the Perplexity app (section 4).
7. **Government sources appear only on compliance and cost questions.** OAIC, WA legislation and Fair Work were cited for prompts 5, 6, 18 and 22, mostly by ChatGPT (16% of its citations).

### Per engine, in one line each

| Engine | Pattern on 3 December |
| --- | --- |
| ChatGPT (web) | About 5 sources an answer. Names 4 to 8 businesses on "who" prompts, picked from the businesses' own pages or from list posts (Cofounderbase, Workvolve, AI Automation DB). Uses government sources for law and cost. Often closes with questions to narrow the choice |
| Perplexity (Sonar API) | Always 10 sources. The broadest pool of small Australian sites (178 domains), and the only engine that used bajwaa.dev pages. Shortlists are built from whichever pages in its 10 sources look like a provider |
| Google AI Mode | Few sources (2.4 an answer). On city prompts the answer is built around Google Maps cards. On software prompts it leans on vendor help pages |
| Google AI Overview | Many sources (8.9 an answer) and the widest mix: competitor pages, LinkedIn posts, YouTube Shorts, Instagram reels, Reddit, Eventbrite, salary sites. Map cards on city prompts |
| Gemini (web) | About 4 sources an answer, mostly competitor sites, cited with text-fragment links. Answers are long (2,800 to 9,200 characters) and name many businesses, several without a citation |
| Copilot (Bing) | About 3 sources an answer. Names local businesses through Bing Places. Often says it is working from "the supplied results" and fills gaps from general knowledge. Ended 17 of 21 answers with a question |

---

## 4. How each engine chooses its sources (published evidence, 2026)

Labels: **[vendor]** means the study was published by a company selling SEO or AI-visibility tools or services. **[first party]** means the engine's own documentation. **[academic]** means a research paper. Figures from vendors are mostly US data and correlational.

| Engine | What feeds it | Published evidence | What this run showed (AU, 3 Dec) |
| --- | --- | --- | --- |
| ChatGPT search | OpenAI's own crawler and index (OAI-SearchBot), plus partner search providers | **[first party]** OpenAI's ChatGPT search help article (undated page, read 3 Dec 2026): ChatGPT "ranks search results using multiple factors", "sometimes partners with other search providers" (it links Microsoft's and Shopify's privacy statements), rewrites the question into targeted queries, and a site must allow OAI-SearchBot to be eligible. **[vendor]** Ahrefs, "Why ChatGPT cites one page over another", 15 Apr 2026, 1.4 million prompts: about 88% of cited URLs came from the general search results, and cited pages had titles that matched ChatGPT's internal sub-queries ("fan-out") more closely, plus natural-language URL slugs. **[vendor]** Ahrefs, 10 Nov 2026 (in the 29 Nov research file): only about 8% of ChatGPT citations rank in Bing's top 10, and about 8% in Google's. **[academic]** National University of Singapore and Xi'an Jiaotong University preprint, 2026, reported by Search Engine Journal: Google results plus OpenAI's Responses API found only 26.2% of the pages ChatGPT cited; not peer reviewed | ChatGPT ran visible fan-out queries such as "Australia small business AI automation agency pricing setup cost monthly retainer 2026" (prompt 4). It cited pages whose titles mirror those queries |
| Google AI Overviews and AI Mode | Google's search index. Retrieval uses Google's core ranking systems, then "query fan-out" runs several related searches at once | **[first party]** Google Search Central, "AI features and your website" (read 3 Dec 2026): a page must be indexed and eligible for a snippet; no special markup or file is needed; Google does not use llms.txt. **[vendor]** Ahrefs, updated March 2026: 37.9% of AI Overview citations were in the top 10 for the query, down from 76% in July 2025, which Ahrefs puts partly down to fan-out. **[vendor]** BrightEdge, 12 Feb 2026: about 17% overlap, different method. **[vendor]** seoClarity (undated): 20% of AI Mode citations came from the top 20 organic results. **[vendor]** Tinuiti, Q1 2026 (research file): 13% of AI Overview citations are social, Reddit 44% of those | Google Maps business cards were the citation for city prompts. AI Overview was the only engine citing YouTube, LinkedIn posts, Instagram and Reddit |
| Gemini | Google Search grounding | **[vendor]** SE Ranking (2026): about 44% of Gemini citations come from Google's top organic results; the January 2026 Gemini 3 rollout replaced about 42% of domains cited in AI Overviews. **[vendor]** Presenc AI, June 2026: the Gemini app leans toward news, YouTube and Google's own properties. **[vendor]** Seer Interactive, 24 Jul 2026 (research file): 78% of cited pages updated within a year | Gemini cited competitors' own pages and one list (Cipher Projects). No YouTube in these 23 answers |
| Perplexity | Its own crawler (PerplexityBot) plus live fetches (Perplexity-User) | **[vendor]** Tinuiti, Q1 2026: 24% of Perplexity citations in January came from Reddit. **[vendor]** Evertune, Feb 2026: no model weighted one domain as heavily as Perplexity weighted Reddit. **[vendor]** Qwairy, Jan to Mar 2026, 118,000 answers: 21.87 citations per Perplexity answer against 7.92 for ChatGPT. Search Engine Journal analysis, June 2026: YouTube cited heavily, Reddit retrieved but often not cited | The Sonar API gave exactly 10 sources per answer and none from Reddit or YouTube. That gap against the studies is probably because the API is not the consumer app. Rerun the app when budget allows (US$0.20 per answer on apify/perplexity-search-scraper) |
| Microsoft Copilot | Bing's index (Bingbot); no separate crawler | **[first party]** Bing Webmaster Tools AI Performance report (public preview 10 Feb 2026, research file) shows Copilot citations, cited pages and triggering queries. **[vendor]** Presenc AI (2026) claims Bing is the main grounding source for about 88% of retrieval answers; no method published. **[vendor]** single-site studies from Bing's report (for example Lilach Bullock's, 328,700 citations to one site) show citations concentrating on a few URLs | Copilot named Perth, Adelaide and WA firms through Bing Places listings, and often said its "supplied results" were thin |
| Claude | Brave Search for web results, plus Anthropic's Claude-SearchBot crawler | **[first party]** Anthropic added Brave Search to its subprocessor list on 19 Mar 2025. Simon Willison (21 Mar 2025) found Claude's citations matched Brave's results and a "BraveSearchParams" parameter; TechCrunch reported the same on 21 Mar 2025. **[academic]** arXiv 2601.16858 (research file): Claude is the most earned-media-heavy engine. I found no 2026 statement from Anthropic confirming Brave is still used | Not measured. Being in Brave Search's index is the practical route. I did not check Brave's submission options |

What this means for a small Australian firm:

- **ChatGPT, AI Mode, AI Overview and Gemini all reward a page whose title and first lines match the sub-question.** All four use query fan-out or query rewriting, so "VibeZero simPRO automation" wins "simPRO automation consultant Australia" because the page exists, not because VibeZero is large.
- **Google and Bing map listings feed the city prompts.** That is a listing problem, not a content problem.
- **Perplexity's API reads the long tail of small sites,** which is why it found bajwaa.dev first.
- **Copilot depends on Bing.** Bing Webmaster Tools is already set up, so the AI Performance report there is the free way to watch Copilot citations.

---

## 5. Sources to win

Ranked by evidence from this run first, then by how reachable each source is. "Answers" counts answers on 3 December that cited the source. "By hand" means it needs Shahzaib's login, identity or a post under his name. "Draft" means the text can be written for him. Never pay for placement, never post reviews or Reddit comments that are not from a real customer or from Shahzaib himself under his own name, and only claim tools and services bajwaa.dev actually delivers.

| Rank | Source | Evidence on 3 Dec | What it takes to appear | Cost | Requirements | Effort | Prompts it would affect | By hand or draft |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | **Google Business Profile** (Google Maps) | 19 URLs in 7 AI Mode and AI Overview answers (prompts 2, 3, 10, 15, 16). AI Mode's whole answer to prompt 3 was one Maps card (AI Advancements, 5.0 from 39 reviews). Top Local also ranks Perth agencies from Maps reviews | A verified listing with the right category and service area, then real Google reviews from clients | Free | **Eligibility first:** a real location customers visit, or a service-area business that travels to customers. Virtual offices are banned. Fully remote delivery is probably not eligible (research file reading, not a Google ruling). Phone and verification | 1 to 2 h plus verification | 2, 3, 16, 21 | By hand. Category, description and services can be drafted. Do not create it unless eligible |
| 2 | **Bing Places** | 12 URLs in 5 Copilot answers (2, 3, 10, 16, 21). Copilot linked each local firm it named to its Bing Places listing | Claim or create a listing (Bing can import from Google) | Free | Address needed for verification, can be hidden for a service-area business (research file) | 1 h | 2, 3, 16, 21 | By hand. Text drafted |
| 3 | **Workvolve lists** (top AI automation companies Perth; top n8n consultants Australia; AI receptionist for tradies; HubSpot Xero integration Australia) | 7 answers in ChatGPT, AI Mode and Perplexity on prompts 2, 9, 12, 17 | Evidence-based inclusion request using the offsite kit email | Free | None known. Workvolve is itself an automation agency | 30 min | 2, 9, 12, 17 | Owner sends from his own email. Email drafted |
| 4 | **Truespeak lists** (best AI automation agencies Perth 2026; best ServiceM8 partners in Australia 2026; best AI automation agencies for small business Australia 2026; best lead follow-up services Australia 2026) | 5 answers in Gemini, AI Mode, AI Overview and Perplexity on 2, 8, 21, 23 | Inclusion request with pricing page, case studies and integration pages | Free | Truespeak also sells services | 30 min | 2, 8, 21, 23 | Owner sends. Drafted |
| 5 | **Lilach Bullock** (best AI consultants in Perth; best AI automation consultants in Australia; what an AI audit includes) | 4 answers: Perplexity on 2, Perplexity and Copilot on 18 | Inclusion request; offer the A$1,000 audit scope as a data point for the audit page | Free | She is a competing consultant | 30 min | 2, 3, 16, 18 | Owner sends. Drafted |
| 6 | **Cipher Projects Perth guide** (best AI business automation companies in Perth) | Gemini and Perplexity on 2 | Inclusion request (already on the kit list) | Free | None known | 30 min | 2, 16 | Owner sends. Drafted |
| 7 | **AI Automation DB** (aiautomationdb.com Perth directory and "best AI automation agencies Australia") | ChatGPT and Perplexity on 2 | Submit a listing at /submit; claiming needs a sign-in with a company-domain email | Not shown on the site. Free listing only | Company email on bajwaa.dev | 30 min | 2, 3, 16, 21 | By hand (account). Fields drafted from the kit boilerplate |
| 8 | **Find AI Consultants** (findaiconsultants.com.au Perth page: 85 firms with a Perth office, 25 more serving Perth) | ChatGPT on 3 | "List your business" page | Not shown. Free only | It checks whether a published ABN matches the business name, so the ABN decision matters | 30 min | 3, 2, 16, 21 | By hand. Drafted |
| 9 | **Cofounderbase** (top AI automation agencies in Perth) | ChatGPT and Perplexity on 2 | Route not verified. Check for a submission or correction contact | Unknown | Unknown | 30 min to check | 2 | Owner. Drafted |
| 10 | **simPRO Partner Directory** (partners.simprogroup.com) | 4 answers (ChatGPT, Gemini, AI Mode, AI Overview) on 10. Owns that prompt, as in the proxy | Register for the Partner Program, sign the agreement, keep the directory listing current (Registered tier) | Free to register as far as published | Only if bajwaa.dev really does simPRO work. Negative reviews lead to removal | 2 to 3 h | 10, 8 | By hand (agreement). Listing drafted |
| 11 | **ServiceM8** (partner directory; its help pages are cited by every web engine on 8 and 9) | servicem8.com in 5 answers on 8; support.servicem8.com in 5 answers on 9 | Partner directory listing | Free | Bronze status and active customer connections; removed after 180 days with no new connection (research file) | 2 h once eligible | 8, 9, 1, 7 | By hand, after the first ServiceM8 client |
| 12 | **LinkedIn** (articles, posts, profile) | 9 URLs on 8 prompts (4, 5, 6, 16, 18, 19, 20, 22), almost all in AI Overview: Pulse articles on AI receptionist cost and recording law, posts on AI automation cost. Perplexity's answer to prompt 25 relied on LinkedIn profiles | Articles that answer prompts 4, 5, 6 and 22 with AUD figures and sources. Make the profile headline and location match the site: Perplexity described him as a Dubai-based account executive at Motive | Free | None | 1 to 2 h per article | 4, 5, 6, 18, 19, 20, 22, 25 | By hand (posting as himself). Articles drafted |
| 13 | **YouTube** | 8 URLs, all in AI Overview, on 7, 9, 11, 14, 19, 23 (Shorts and walkthroughs, including ServiceM8 Phone Agent and Cliniko reminders) | Short real demos: ServiceM8 Phone Agent compared with a third-party receptionist; missed call text-back for a tradie; Cliniko recall set-up; 60-second "on the tools" missed-call fix | Free | None | 2 to 4 h per video | 7, 9, 11, 14, 19, 23 | By hand (his face and voice). Scripts drafted |
| 14 | **Top Local** (toplocal.au Perth AI agencies) | Perplexity on 2 | Ranking built from Google Maps: needs a Maps listing, own website, enough reviews, active ABN, Perth address or service area | Free ranking. It also sells "Featured places" at A$89 a month: do not buy | Depends on rank 1 and the ABN | None beyond rank 1 | 2, 3, 16 | Follows from rank 1 |
| 15 | **F6S** (Perth AI companies list) | Copilot on 2 and 3 | Free company profile | Free | None known | 30 min | 2, 3 | By hand. Drafted |
| 16 | **GoodFirms** (Perth AI page) | Copilot on 2 | Free profile in the AI category | Free. Do not buy sponsored spots | Not verified | 1 h | 2, 3, 16 | By hand. Drafted (kit) |
| 17 | **RevenueBase** (company lists by service and city) | Copilot on 16, AI Overview on 23 | Route not verified | Unknown | Unknown | 30 min to check | 16, 23 | Owner. Drafted |
| 18 | **Zapier** (integration pages and Solution Partner directory) | zapier.com in 3 answers on 4 and 8 | Solution Partner application and real published templates | Free | Training; only if bajwaa.dev delivers on Zapier | 2 to 4 h | 8, 4 | By hand. Templates drafted |
| 19 | **Reddit** (r/AISolutionsAustralia, r/AusSmallBusiness, r/smallbusiness) | AI Overview cited an r/AISolutionsAustralia thread on AI receptionist cost in Sydney (prompt 5) and an r/buildinpublic thread (prompt 19) | Useful answers in existing threads, affiliation disclosed, no links unless the sub allows them | Free | Each sub's rules | 30 min a week | 5, 19, 1, 7 | By hand only, under his own account. Never drafted posts from fake accounts |
| 20 | **Eventbrite** | AI Overview cited AI workshop event pages for 14 and 15 | List a real free online session, for example "AI receptionists and missed calls for WA tradies" | Free for free events | Must actually run it | 3 to 5 h including the session | 14, 15, 19, 1 | By hand (hosts it). Listing drafted |
| 21 | **Receptionist Compare** (receptionistcompare.com/au calculator and AI-versus-human guide) | AI Overview and Perplexity on 5 | Ask whether it lists AI receptionist set-up providers; offer sourced AUD cost data | Free | Unknown | 30 min | 5, 1, 9 | Owner sends. Drafted |
| 22 | **Trade and business media expert comment** (Hire and Rental News was cited on the Privacy Act prompt; SmartCompany and IT Brief were not cited on 3 Dec) | Gemini and Perplexity on 22 | Expert comment through SourceBottle, Qwoted or a direct pitch on the 10 December 2026 automated-decision rules | Free | None | 1 h per pitch | 22, 6, 4 | By hand (quoted under his name). Pitch drafted |
| 23 | **Instagram reels** | 5 URLs in AI Overview on 14, 20, 22 | Repurpose the YouTube Shorts | Free | None | 30 min each once videos exist | 14, 20, 22 | By hand |
| 24 | **National AI Centre AI Directory** | 0 citations on 3 Dec from any engine (16 links in the 1 Dec proxy) | Nomination when registrations reopen | Free | ABN, name must match | 1 h | 3, 21 | By hand. Lower priority than the 1 Dec ranking suggested |
| 25 | **Clutch** | 0 citations on 3 Dec (8 links in the proxy) | Free profile plus verified client reviews | Free (Verified tier US$499 a year: skip) | Business records or 3 reviews | 1 to 2 h | 2, 3, 16, 21 | By hand. Keep as a cheap credibility profile, not an AI lever |

Sources that were cited but are not open to bajwaa.dev: HubSpot's knowledge base (the Solutions Directory now costs US$400 a month), the Xero App Store (the advisor directory is for accounting practices), Cliniko's help centre, OAIC and WA legislation, law firm articles, and Fair Work's pay calculator. The way to use these is to cite them on bajwaa.dev pages, not to try to be listed on them.

### The on-site side of the same list

Perplexity already reads bajwaa.dev. The quickest wins are therefore pages that match the sub-questions engines ask, which no listing can replace:

- `/integrations/simpro`, `/integrations/cliniko` and `/integrations/hubspot` return 404 today. VibeZero's equivalents were cited on prompts 8, 10 and 17 by four engines.
- `/blog/ai-call-recording-laws-australia` was Perplexity's first source for prompt 6 but is missing from `sitemap.xml`.
- No page covers prompt 22 (Privacy Act automated decisions). The rule starts on 10 December 2026, so a dated, sourced page would be current for the 20 December run.

---

## 6. Content formats that got cited, and the closest bajwaa.dev page per prompt

### Formats

Counts are of the 756 URLs cited for prompts 1 to 23, matched on the URL path, so they are approximate.

| Format | Evidence | Examples cited |
| --- | --- | --- |
| **One page per tool or service** | 58 URLs had a tool name (ServiceM8, simPRO, Xero, HubSpot, Cliniko, n8n) in a services, integrations or solutions path. VibeZero's tool pages were cited in 9 answers by four engines | vibe0.com.au/services/simpro-automation, /services/servicem8-automation, /services/n8n-consultant; hellopeople.com.au/integrations/servicem8-integration |
| **One page per trade** | 77 URLs had a trade or industry in the path | leadai.com.au/trades/air-conditioning; serviceai.com.au/for/air-con; sophiie.ai/trade/air-conditioning-hvac; aussieaiagency.com.au/ai-receptionist-for-hvac |
| **Cost and price pages with AUD tables** | 51 URLs had cost, price or pricing in the path. ChatGPT's answer to prompt 4 was a table of AUD ranges built from four such pages. 12 of 23 ChatGPT answers and 13 of 23 Perplexity answers gave dollar figures | onautopilot.com.au/questions/how-much-does-it-cost-to-automate-a-small-business-in-australia; awlabs.com.au/guides/workflow-automation-cost; osher.com.au/pricing |
| **Best-of and top lists** | 36 URLs. Most are written by agencies that compete in the same market | workvolve.com/blog/top-n8n-consultants-australia; truespeak.io/blog/best-servicem8-partners-in-australia-2026; leadai.com.au/guides/best-ai-receptionist-for-air-conditioning-australia |
| **Comparison pages (X versus Y)** | 15 URLs, mostly "AI receptionist versus human receptionist cost Australia", backed by wage sources (Fair Work calculator, Seek, Indeed, Hays, award-rate pages) | aistaff.au/guides/ai-receptionist-vs-human-receptionist-cost-australia; pivot2thrive.com.au/post/ai-receptionist-vs-human-2026-update |
| **Question-shaped pages** | 13 URLs whose path is the question itself | onautopilot.com.au/questions/...; pivot2thrive.com.au/post/how-much-does-ai-automation-cost-for-a-small-business |
| **Vendor help articles** | 33 URLs, leading every software prompt | support.servicem8.com Phone Agent article; help.cliniko.com recall articles; knowledge.hubspot.com Xero data sync |
| **Dated titles** | 30 cited URLs carried "2026" in the path; none carried 2025 | truespeak.io/...-2026; flowworks.com.au/blog/ai-automation-real-costs-2026 |
| **Original Australian data** | None. No answer quoted a survey of Australian trades. ChatGPT used RBA and ABS figures for prompt 19 | Gap still open |

Answer shapes: ChatGPT used a table in 13 of 23 answers, Copilot in 10 of 21, Gemini and AI Mode in 7 each, Perplexity in 7, AI Overview in 4. AI Mode and Copilot ended most answers with a follow-up question (18 of 23 and 17 of 21).

A caution on best-of lists: they work in this data, but Google's spam policy has named biased self-promotional "best-of" listicles since May 2026 (research file). The safe version is a buyer's guide that compares tools and approaches, including ones bajwaa.dev does not sell, with prices and criteria, and does not rank bajwaa.dev first.

### Closest bajwaa.dev page for each prompt

| # | Prompt (short) | Closest live page(s) | Cited on 3 Dec? | Gap against what was cited |
| --- | --- | --- | --- | --- |
| 1 | AI receptionist for an air conditioning business | /industries/air-conditioning, /solutions/ai-receptionist, /work/hvac-enquiry-response-system | No | Winners had a trade page plus a "best AI receptionist for air conditioning in Australia" guide with monthly prices |
| 2 | Best AI automation agency in Perth | /ai-implementation-perth | No | Answers came from Maps cards and lists. Needs listings (ranks 1 to 7), not another page |
| 3 | AI consultant for small business in WA | /ai-implementation-perth, /blog/ai-for-wa-small-businesses | Perplexity source only | Same as 2 |
| 4 | AI automation cost in Australia | /blog/ai-implementation-cost-australia, /pricing | No | Cited pages answer in the URL and title ("how much does it cost to automate a small business in Australia") with a cost table by type of automation |
| 5 | AI receptionist cost against a human | /blog/ai-receptionist-cost-australia, /blog/virtual-receptionist-vs-ai-receptionist-australia, /tools/missed-call-calculator | No | Cited pages put wage, super and on-costs (with Fair Work or award sources) next to AI plan prices in one table |
| 6 | Recording calls with an AI receptionist in WA | /blog/ai-call-recording-laws-australia | **Yes, Perplexity's first source** | Add to sitemap. Google engines cited law firms and legislation.wa.gov.au |
| 7 | Stop missing calls on the tools | /blog/missed-call-text-back-systems-home-services, /tools/missed-call-calculator | No | Engines answered with practical steps (call forwarding, text-back, callback windows) and trade tools. YouTube Shorts in AI Overview |
| 8 | Connect ServiceM8 to Xero and automate quotes | /integrations/servicem8, /integrations/xero | Perplexity source only (/integrations/xero) | Named firms had a "ServiceM8 automation" service page with a starting price (In Cahoots: from A$1,500 + GST) |
| 9 | ServiceM8 AI receptionist options | /integrations/servicem8, /solutions/ai-receptionist | No | Answers were comparison lists of the native Phone Agent and third-party tools with prices |
| 10 | simPRO automation consultant | /blog/servicem8-vs-tradify-vs-simpro-vs-aroflo only | No | No simPRO page (404). simPRO partner directory and VibeZero's simPRO page won |
| 11 | Cliniko reminders and recalls | /industries/clinics, /work/clinic-call-tracking-crm | No | No Cliniko page (404). Cliniko's help centre won every engine |
| 12 | Xero and HubSpot, who can build it in Australia | /blog/hubspot-xero-integration-guide, /integrations/xero | **Yes, Perplexity, footnoted** | Named builders had an integration service page. Needs /integrations/hubspot with a "we build this" answer and price |
| 13 | HubSpot Xero integration problems | /blog/hubspot-xero-integration-guide | **Yes, Perplexity, footnoted** | Google AI Mode mentioned the retirement of the older Xero-built app on 13 March 2026. Check the guide covers it |
| 14 | AI for plumbers in Australia | /industries/plumbing | No | Winners: "best AI tools for plumbers" guides and trade tool sites |
| 15 | AI for builders and renovators | /industries/builders, /work/construction-crm | Perplexity source only | Engines named software (Buildxact, BuildPass, BuildMate, Archistar). A tools comparison for builders fits |
| 16 | Business process automation consultant Perth | /ai-implementation-perth, /solutions/business-process-automation | No | Maps cards and Bing Places, as for 2 |
| 17 | n8n consultant Australia | /integrations/n8n, /blog/n8n-vs-make-vs-zapier-australia | No | Workvolve's list and Osher's and VibeZero's n8n service pages (with prices) won |
| 18 | What an AI audit includes | /ai-operations-audit, /blog/ai-operations-audit-checklist-australia | No | Answers were numbered lists of audit areas and deliverables. Lilach Bullock's page was cited twice |
| 19 | Is AI worth it for a small trades business | /blog/ai-use-cases-small-business-australia, /tools/roi-calculator | No | No Australian trades data anywhere. An honest "when it is not worth it" section was common to cited answers |
| 20 | Missed call text-back service Australia | /blog/missed-call-text-back-systems-home-services | No | Product sites won (TextBack, PingMate, BizEdge). A service page with a price would fit |
| 21 | AI implementation agency for Australian small businesses | / (home), /ai-implementation, /blog/how-to-choose-ai-automation-agency-australia | **Yes, Perplexity named bajwaa.dev** | Keep the starting price visible on the home page; it was quoted |
| 22 | Privacy Act automated decision making 2026 | None | No | No page. Engines used OAIC, legislation.gov.au, law firms and LinkedIn posts |
| 23 | AI lead follow-up for service businesses | /blog/speed-to-lead-2026-service-businesses, /blog/ai-lead-response-service-businesses-10-day-build | No | Winners: "AI lead engine" or "AI CRM" service pages and list posts |
| 24 | What is bajwaa.dev? | /, /about, /pricing, /how-it-works | Yes, 5 of 6 engines | Copilot found nothing and guessed. Bing Places and a LinkedIn company page would give Bing an entity to match |
| 25 | Who is Shahzaib Bajwa? | /about | Yes in 4 engines; first in 3 (Perplexity with the Dubai description) | Other people with the same name dominate. A consistent LinkedIn headline and location, and third-party mentions using his full name with "bajwaa.dev", are the levers |

---

## 7. What changed against the 1 December proxy

| Check | 1 Dec (web-search proxy) | 3 Dec (real engines) |
| --- | --- | --- |
| Real engines measured | 0 of 5 | 6 (ChatGPT, Perplexity API, AI Mode, AI Overview, Gemini, Copilot). Claude not reachable |
| Non-brand prompts where bajwaa.dev was named | 0 of 23 | 1 prompt (21), in 1 of 136 answers (Perplexity) |
| Non-brand prompts where a bajwaa.dev page was cited | 0 | 7 prompts, all Perplexity |
| Prompt 24 finds bajwaa.dev | No | Yes in 5 of 6 engines. Copilot wrong |
| Prompt 25 finds the founder | No | Yes in 4 of 6 engines; first in ChatGPT, Gemini and Perplexity |
| "Shahzeb" spelling in answers | Index held "About Shahzeb Bajwa" | Not seen in any answer |
| National AI Centre AI Directory | 16 links | 0 citations |
| Clutch | 8 links | 0 citations |
| Reddit, YouTube | 0 links | Reddit 2 and YouTube 8, all in AI Overview |

The proxy over-weighted directories. The real engines rely on competitors' own pages, map listings and a handful of competitor-run lists. The 1 December top-10 list should be re-ranked as in section 5.

---

## 8. How to rerun on 20 December

### Before the run

1. **Check the Apify account.** The last run on 3 December was aborted with "You've reached the maximum usage for your current billing cycle". Open the Apify console, Billing, and check the cycle reset date and current usage. If the cycle has not reset by 20 December, the owner has to raise the limit or pay; I cannot do that.
2. The full run costs about US$2.00 at the 3 December prices. Run `fetch-actor-details` on both actors first to confirm the price has not changed.
3. On the Apify Free plan the hyperbach actor stops at 50 answered cells per run, so split the panel into runs of at most 10 prompts with 5 engines.

### The runs (same settings as 3 December)

hyperbach, three runs (prompts 1 to 10, 11 to 20, 21 to 25):

```json
{
  "queries": ["<10 prompts, word for word>"],
  "engines": ["chatgpt", "google_ai_mode", "google_ai_overview", "gemini", "perplexity"],
  "country": "AU",
  "language": "en",
  "readMode": "queued",
  "repeats": 1,
  "brand": "bajwaa.dev",
  "brandAliases": ["Shahzaib Bajwa", "Shahzeb Bajwa", "bajwaa"],
  "brandDomain": "bajwaa.dev"
}
```

Set `maxTotalChargeUsd` to 0.8 per run. Use `readMode: "queued"` (US$0.01 an answer, 1 to 3 minutes) rather than live.

zaiq, one run for Copilot:

```json
{
  "prompts": ["<all 25 prompts>"],
  "engines": ["copilot"],
  "webSearch": true,
  "country": "AU",
  "language": "en",
  "consensus": false
}
```

Set `maxTotalChargeUsd` to 0.5. Failed Copilot answers are free; retry them once in a separate run.

Optional if budget allows: the Perplexity consumer app through `apify/perplexity-search-scraper` (US$0.20 an answer; inputs `queries` and `countryCode`, check the schema for the Australia value), to check whether the app cites Reddit and YouTube where the API did not. Claude: try `zaiq/ai-answers-api` with engine `claude` on one prompt first; it failed on 3 December.

### Collecting the data

- Each run returns a dataset ID. On 3 December the items could be downloaded without a token from `https://api.apify.com/v2/datasets/<datasetId>/items?format=json&clean=true`, which keeps the answers out of the chat window.
- 3 December dataset IDs, kept by Apify for a limited time on the Free plan: hyperbach `dqhs7nuVzS6FKWu0t`, `bIMnqbadllzWYWjL3`, `TTD2vNZjsrGq2QnT7`, `iUzl07W3rN2rFhZIM`; zaiq Copilot `dTmLPyfmHlcwBNOXv`, `KUncE9EerBU34Q7Qm`.
- Normalise the same way: strip `utm_source=chatgpt.com` and `#:~:text=` fragments, dedupe URLs per answer, drop "www." from domains, then count one citation per domain per answer.

### Record and compare

Save as `docs/seo/ai-visibility/2026-12-20-recheck.md` with the same tables as sections 2 and 3, then fill this comparison:

| Metric | 3 Dec value |
| --- | --- |
| Answers collected | 148 of 150 |
| Non-brand answers naming bajwaa.dev | 1 of 136 (Perplexity, prompt 21) |
| Non-brand answers citing a bajwaa.dev page | 7 of 136 (Perplexity only) |
| Engines citing bajwaa.dev on a non-brand prompt | 1 of 6 |
| Prompt 24 correct | 5 of 6 (Copilot wrong) |
| Prompt 25 founder listed first | 3 of 6 (ChatGPT, Gemini, Perplexity) |
| Prompt 25 "Dubai / Motive" description | Perplexity |
| Map listing citations for bajwaa.dev (Google or Bing) | 0 |
| Citations from Workvolve, Truespeak, Cipher Projects, Lilach Bullock naming bajwaa.dev | 0 |
| /blog/ai-call-recording-laws-australia in sitemap | No |

Expect little movement in 17 days: list owners may not have replied, map listings take time to verify, and Perplexity is the only engine already reading the site. The things most likely to move by 20 December are Copilot's answer to prompt 24 (if Bing Places is live) and Perplexity's use of any new integration pages.


---

## Appendix A: every cited URL, by prompt and engine

Tracking parameters such as utm_source=chatgpt.com are kept as returned. Text-fragment anchors (#:~:text=) are cut for readability.


**1. Who can set up an AI receptionist for my air conditioning business in Australia?**

- ChatGPT (web, search):
  1. https://serviceai.com.au/for/air-con/
  2. https://talkflow.com.au/
  3. https://opdigital.com.au/
- Perplexity (Sonar API):
  1. https://www.leadai.com.au/guides/best-ai-receptionist-for-air-conditioning-australia
  2. https://receptionai.au/industries/air-conditioning-hvac
  3. https://www.leadai.com.au/trades/air-conditioning
  4. https://aussieaiagency.com.au/ai-receptionist-for-hvac
  5. https://bookeverycall.com/ai-receptionist-for-hvac-air-conditioning-businesses-australia/
  6. https://www.aissie.com.au/ai-for-hvac
  7. https://www.virtualassistant.com.au/industries/hvac
  8. https://www.frontly.com.au/hvac
  9. https://reelai.com.au/industries/trades/air-conditioning
  10. https://bookeverycall.com/ai-receptionist-for-hvac-australia-stop-missing-jobs/
- Google AI Mode:
  1. https://receptionai.au/industries/air-conditioning-hvac
  2. https://www.aissie.com.au/ai-for-tradies
- Google AI Overview:
  1. https://growthlocal.com.au/ai-receptionist
  2. https://agrtech.com.au/business/software/ai-receptionists-for-small-business/
  3. https://skyanta.com.au/service/ai-agents-and-receptionists/
  4. https://ithryvai.com.au/ai-receptionist-for-electricians
  5. https://icthub.com.au/ai-voice-agent-real-estate
  6. https://aussiebusinessai.com.au/industries/construction
  7. https://aussieaiagency.com.au/ai-receptionist-for-interior-designers
  8. https://aussieaiagency.com.au/ai-receptionist-for-bookkeepers
  9. https://www.getnextphone.com/blog/ai-receptionist-cost
  10. https://www.salesforce.com/service/contact-center/ai-receptionist/
- Gemini (web):
  1. https://voxotec.com/industries/hvac-air-conditioning
  2. https://www.sophiie.ai/trade/air-conditioning-hvac
  3. https://www.gofer.tech/industries/trades
  4. https://nexwin.com.au/ai-receptionist-for-tradies.html
  5. https://www.trade-va.com/ai-receptionist-australia
- Copilot (Bing):
  1. https://www.leadai.com.au/trades/air-conditioning

**2. Best AI automation agency in Perth**

- ChatGPT (web, search):
  1. https://www.cofounderbase.com/top/ai-automation-agencies-in-perth-australia/
  2. https://workvolve.com/blog/top-ai-automation-companies-perth
  3. https://www.aiautomationdb.com/resources/blog/best-ai-automation-agencies-australia
- Perplexity (Sonar API):
  1. https://www.cofounderbase.com/top/ai-automation-agencies-in-perth-australia/
  2. https://toplocal.au/perth/ai-agencies/
  3. https://www.cipherprojects.com/guides/australia/perth/best-ai-business-automation-companies/
  4. https://truespeak.io/blog/best-ai-automation-agencies-perth-2026
  5. https://www.lilachbullock.com/best-ai-consultants-in-perth/
  6. https://www.enkindlegroup.com.au/solutions/ai-automation
  7. https://www.aiautomationdb.com/ai-automation-companies/australia/perth
  8. https://www.aiautomationdb.com/resources/blog/best-ai-automation-agencies-australia
  9. https://www.lilachbullock.com/best-ai-automation-consultants-in-australia/
  10. https://workvolve.com/blog/top-ai-automation-companies-perth
- Google AI Mode:
  1. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMXc4MW5kbHczGAo
  2. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMXl5eXJ2X2ZzGAo
  3. https://aiagencyperth.com.au/
  4. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMWI1cGo4Z19rGAo
- Google AI Overview:
  1. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMXhmZmpqazliGAo
  2. https://app.acuityscheduling.com/schedule.php?owner=15408671&appointmentType=99244769
  3. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMXpoeW5obGJjGAo
  4. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMXZ5ODlnMWJ3GAo
  5. https://g3digital.com.au/ai-strategy
  6. https://profitflow.in/locations/perth
- Gemini (web):
  1. https://www.cipherprojects.com/guides/australia/perth/best-ai-business-automation-companies/
- Copilot (Bing):
  1. https://www.bing.com/search?q=VROC%20AI&filters=local_ypid%3a%22YN84047E5918C10445%22
  2. https://www.bing.com/search?q=Global%20AI%20Group%20%7C%20Custom%20AI%20Development%20%26%20Automation%7C&filters=local_ypid%3a%22YND1ADD7091E4CA8DF%22
  3. https://www.goodfirms.co/artificial-intelligence/perth
  4. https://www.f6s.com/companies/artificial-intelligence/australia/perth/co

**3. AI consultant for small business in Western Australia**

- ChatGPT (web, search):
  1. https://aiapplied.au/services/ai-consulting/
  2. https://startai.au/
  3. https://perthaiconsulting.com.au/
  4. https://www.vibe0.com.au/perth
  5. https://findaiconsultants.com.au/locations/perth
- Perplexity (Sonar API):
  1. https://transcendai.com.au/ai-consulting-perth/
  2. https://perthaiconsulting.com.au/
  3. https://startai.au/ai-consulting-perth
  4. https://bajwaa.dev/ai-implementation-perth
  5. https://aiapplied.au/services/ai-consulting/
  6. https://www.aiworkshift.com.au/
  7. https://perigonone.com.au/ai-automation/
  8. https://startai.au/
  9. https://source-digital.com.au/ai-consulting-perth
  10. https://oceanwebsitedesign.com.au/ai-consulting-for-perth-businesses/
- Google AI Mode:
  1. https://aiadvancements.com.au/
  2. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMXc4MW5kbHczGAo
- Google AI Overview:
  1. https://g3digital.com.au/ai-strategy
  2. https://www.sydclaw.com.au/serving/perth
  3. https://app.acuityscheduling.com/schedule.php?owner=15408671&appointmentType=99244769
  4. https://tectalic.com/services/ai-enablement/
  5. https://www.aiworkshift.com.au/contact?subject=copilot-adoption
  6. https://perthcomputerexperts.com.au/business/ai-solutions/
  7. https://www.smea.org.au/perth/computer-software
  8. https://agencies.semrush.com/list/banking-finance/western-australia/small-business/
- Gemini (web):
  1. https://www.biz-lynx.com.au/ai-services/
  2. https://conifr.ai/ai-consulting
  3. https://thestart.com.au/service/ai-consultancy-perth/
  4. https://www.wordofmouthagency.com.au/ai-services/
- Copilot (Bing):
  1. https://www.bing.com/search?q=AI%20CONSULTING%20GROUP%20-%20Advanced%20Analytics%20%26%20Consulting%20Services&filters=local_ypid%3a%22YN27ADB89DA8EEB7D%22
  2. https://www.bing.com/search?q=AI%20Advancements%20%7C%20Automation%20%7C%20Development%20%7C%20Training&filters=local_ypid%3a%22YNCA6D58CA981FA675%22
  3. https://aiadvancements.com.au/
  4. https://lakestone.ai/
  5. https://www.f6s.com/companies/artificial-intelligence/australia/perth/co
  6. https://www.epicit.com.au/best-ai-consultants-perth/

**4. How much does AI automation cost for a small business in Australia?**

- ChatGPT (web, search):
  1. https://onautopilot.com.au/questions/how-much-does-it-cost-to-automate-a-small-business-in-australia/
  2. https://www.binniaz.com/insights/ai-automation-agency-australia-cost
  3. https://www.awlabs.com.au/guides/workflow-automation-cost
  4. https://osher.com.au/pricing/
  5. https://zapier.com/pricing
- Perplexity (Sonar API):
  1. https://zatersio.com.au/blog/ai-automation-cost-australia-2026
  2. https://jdcs.au/resources/ai-automation-cost-small-business/
  3. https://emendo.com.au/resources/ai-automation-cost-australia/
  4. https://kangurutech.com/blog/how-much-does-ai-automation-cost-in-australia/
  5. https://productbox.com.au/ai-agent-cost-australia
  6. https://www.xgrow.com.au/blog/ai-implementation-cost-australia/
  7. https://squareai.com.au/ai-automation-cost-australia/
  8. https://six9.design/ai-automation-cost-guide
  9. https://ai.loudachris.com.au/pricing
  10. https://flowtivity.ai/blog/ai-automation-cost-australia-small-business/
- Google AI Mode:
  1. https://devinium.com/articles/business-automation-cost-australia/
  2. https://flowworks.com.au/blog/ai-automation-real-costs-2026
- Google AI Overview:
  1. https://novopro.com.au/insights/ai-cost-for-business
  2. https://www.linkedin.com/posts/evisent-pty-ltd_what-does-ai-automation-cost-in-australia-activity-7493827449466728448-Jxla
  3. https://globalaigroup.com.au/blogs/how-much-does-ai-automation-cost-complete-pricing-guide-2026
  4. https://yourstuff.com.au/blog/ai-chatbots-small-business-australia
  5. https://source-digital.com.au/blog/best-ai-tools-for-business-australia
  6. https://funcdigital.com.au/updates/what-ai-automation-actually-costs/
  7. https://amtecai.com/insights/business-automation-cost-australia
  8. https://www.cloudzero.com/blog/how-much-does-ai-cost/
  9. https://aicartel.au/blog
- Gemini (web):
  1. https://freakynewguy.net/cost-of-ai-in-australia/
  2. https://digitalgreenhouse.com.au/articles/ai-pricing
  3. https://www.vrinsoft.com.au/ai-app-development-cost-australia-guide/
  4. https://silaautomation.com/blog/pricing-guide-blog
- Copilot (Bing):
  1. https://codingclave.com/australia/perth/ai-automation
  2. https://pivot2thrive.com.au/post/how-much-does-ai-automation-cost-for-a-small-business
  3. https://enterprisemonkey.com.au/why-ai-automation-costs-in-australia-vary-so-much/

**5. AI receptionist cost in Australia compared to a human receptionist**

- ChatGPT (web, search):
  1. https://aistaff.au/statistics/
  2. https://aistaff.au/guides/how-much-does-an-ai-receptionist-cost-australia/
  3. https://www.awlabs.com.au/guides/ai-receptionist-cost-australia
  4. https://aistaff.au/guides/ai-receptionist-vs-human-receptionist-cost-australia/
  5. https://www.intelliflow.com.au/guides/ai-receptionist-cost-australia
- Perplexity (Sonar API):
  1. https://tradiesline.ai/blog/ai-receptionist-cost-in-australia
  2. https://www.mydigitalgroup.com.au/blog/ai-receptionist-vs-answering-service-australia
  3. https://receptionistcompare.com/au/guides/ai-vs-human-answering-service/
  4. https://ai.loudachris.com.au/compare/ai-vs-human-receptionist
  5. https://aussieaiagency.com.au/ai-vs-human-receptionist
  6. https://tangentek.com/blog/ai-receptionist-cost-australia
  7. https://newcastlewebco.com.au/blog/ai-receptionist-cost-australia/
  8. https://www.appliedagents.com.au/resources/ai-receptionist-australia/
  9. https://unidenvoice.com/component/content/article/ai-receptionist-vs-human-receptionist-cost-australia
  10. https://ai.loudachris.com.au/resources/ai-receptionist-cost-australia
- Google AI Mode:
  1. https://www.basicsolutions.com.au/blog/ai-receptionist-vs-hiring-a-receptionist
- Google AI Overview:
  1. https://www.scalesuite.com.au/resources/clerks-award-reference-2026-27
  2. https://bebee.com/au/blog/hello22-ai/ai-receptionist-australia-how-it-works-costs-benefits-how-to-choose-one
  3. https://yesai.au/blog/ai-vs-hiring-real-cost-australian-business/
  4. https://www.salaryexpert.com/salary/job/receptionist/australia
  5. https://www.hays.com.au/jobs/office-support/receptionist-jobs-australia/salary
  6. https://au.seek.com/career-advice/role/receptionist/salary
  7. https://receptionistcompare.com/au/calculator/
  8. https://www.elevateagents.com.au/pricing
  9. https://www.reddit.com/r/AISolutionsAustralia/comments/1wy6ixd/how_much_does_an_ai_receptionist_cost_in_sydney/
  10. https://calculate.fairwork.gov.au/ArticleDocuments/872/clerks-private-sector-award-ma000002-pay-guide.pdf.aspx
  11. https://fairworkmate.com.au/tools/pay-rates/receptionist
  12. https://veiramal.com/clerks-award-private-sector-award-2020-pay-guide/
  13. https://www.workstem.com/au/blog/clerks-award-rates-2026-27-ma000002/
  14. https://www.linkedin.com/pulse/how-much-does-ai-receptionist-actually-cost-australia-qjo1f
- Gemini (web):
  1. https://au.indeed.com/career/receptionist/salaries
  2. https://johnni.ai/how-much-does-an-ai-receptionist-cost-in-australia/
  3. https://fairworkmate.com.au/tools/pay-rates/receptionist
  4. https://au.indeed.com/career/front-desk-receptionist/salaries
- Copilot (Bing):
  1. https://unidenvoice.com/articles/ai-receptionist-vs-human-receptionist-cost-australia
  2. https://pivot2thrive.com.au/post/ai-receptionist-vs-human-receptionist
  3. https://pivot2thrive.com.au/post/ai-receptionist-vs-human-2026-update

**6. Is it legal to record phone calls with an AI receptionist in WA?**

- ChatGPT (web, search):
  1. https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_2201.htm/%24FILE/Surveillance%20Devices%20Act%201998%20-%20%5B01-e0-03%5D.html
  2. https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_27928.htm/%24FILE/Surveillance%20Devices%20Act%201998%20-%20%5B02-f0-03%5D.html
  3. https://www.perthemploymentlawyers.com.au/guides/secretly-recording-a-meeting-at-work-wa
  4. https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-3-app-3-collection-of-solicited-personal-information
  5. https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products
  6. https://www.oaic.gov.au/privacy/your-privacy-rights/your-personal-information/consent-to-the-handling-of-personal-information
  7. https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_27928.htm/$FILE/Surveillance%20Devices%20Act%201998%20-%20%5B02-f0-03%5D.html
- Perplexity (Sonar API):
  1. https://bajwaa.dev/blog/ai-call-recording-laws-australia
  2. https://modernmustardseed.com/ai-receptionist/washington
  3. https://vereo.com.au/guides/call-recording-laws-australia
  4. https://www.launchyourdream.ai/insights/ai-voice-agent-rules-australia
  5. https://www.cartesia.ai/call-recording-laws/washington
  6. https://digitalx-solutions.com/insights/ai-call-recording-laws-australia-us
  7. https://www.attainmentlabs.com/resources/ai-agent-regulations/australia/western-australia
  8. https://avionexdigital.com/blog/ai-automation-washington-state-privacy-law
  9. https://www.centriweb.com/guides/call-recording-laws-australia/
  10. https://miyai.ai/blog/call-recording-laws-australia
- Google AI Mode:
  1. https://www.armstronglegal.com.au/criminal-law/wa/offences/perjury-and-public-order/record-phone-calls/
- Google AI Overview:
  1. https://techsafety.org.au/wp-content/uploads/2022/09/4336-32-Wesnet-Smart-Safe-Legal-Guide-surveillance_wa-FINAL.pdf
  2. https://pivot2thrive.com.au/post/ai-voice-agent-call-recording-consent-laws-australia
  3. https://cloudline.com.au/blog/recording-business-calls-australia/
  4. https://www.washingtonlawhelp.org/en/recording-someone
  5. https://www.legislation.wa.gov.au/legislation/statutes.nsf/RedirectURL?OpenAgent&query=mrdoc_27928.pdf
  6. https://legalbrain.com.au/blog/recording-client-meetings-with-ai-note-takers-consent-and/
  7. https://www.lavan.com.au/publications/lights-camera-illegal-evidence-should-you-be-recording-a-private-conversation/
  8. https://giday.com.au/guides/ai-receptionist-recording-laws-australia/
  9. https://voxreach.com.au/blog/2026-06-09-compliance-state-by-state-recording/
  10. https://www.armstronglegal.com.au/criminal-law/wa/offences/perjury-and-public-order/record-phone-calls/
  11. https://therapas.com.au/can-i-record-client-conversations-in-western-australia/
  12. https://www.linkedin.com/pulse/hidden-legal-trap-silent-ai-companions-your-breaking-nsw-autore-dam3c
- Gemini (web):
  1. https://www.wottonkearney.com/when-to-hit-record-the-dos-and-donts-of-recording-private-conversations/
  2. https://www.ipcsolutions.com.au/blog/legal-requirements-for-call-recording-in-australia
  3. https://www.andrewwilliamslawyer.com.au/can-you-record-someone-without-permission.html
  4. https://www.mcleods.com.au/news/recording-conversations-without-consent/?pdf=1391
  5. https://therapas.com.au/can-i-record-client-conversations-in-western-australia/
- Copilot (Bing):
  1. https://www.recordinglaw.com/world-laws/world-recording-laws/australia-recording-laws/western-australia-recording-laws/
  2. https://www.recordinglaw.com/world-laws/world-recording-laws/australia-recording-laws/western-australia-recording-laws/phone-calls/
  3. https://pivot2thrive.com.au/post/ai-voice-agent-call-recording-consent-laws-australia

**7. How do I stop missing calls while I'm on the tools?**

- ChatGPT (web, search): answered with no cited URLs
- Perplexity (Sonar API):
  1. https://www.tradiebuddyai.com.au/guides/how-do-i-stop-missing-calls-when-im-up-a-ladder-or-on-the-tools
  2. https://www.boltonops.com.au/stop-missing-calls-tradie/
  3. https://jobsitebooked.com/guides/stop-missing-calls
  4. https://techfektor.com/blog/how-to-stop-missing-calls-on-a-job-site.html
  5. https://gravun.com/blog/stop-missing-calls-plumber
  6. https://sgi-org.com/blog/missed-calls-cost-jobs-trades-uk/
  7. https://brightray.co.uk/tradespeople-missed-calls-on-the-tools/
  8. https://www.itshank.com/blog/how-to-stop-missing-calls-on-the-job
  9. https://themrragency.com/blog/how-do-i-stop-missing-calls-when-im-on-the-job
  10. https://www.getcallcovered.com/blog/stop-missing-calls-on-a-job-site
- Google AI Mode:
  1. https://nexgen.com.au/phone-systems/phone-systems-for-builders-and-trade-businesses-answering-calls-from-site/
  2. https://clearscale.com.au/blog/how-to-automate-your-tradie-business
  3. https://clientflow.com.au/post/missed-call-text-back
- Google AI Overview:
  1. https://ringeden.com/blog/how-to-stop-missing-calls-during-busy-seasons
  2. https://fixyflow.com/blog/reduce-no-show-calls-sms-updates
  3. https://www.youtube.com/shorts/yU6q75eDym8
  4. https://www.youtube.com/shorts/B1m6-hEy8Co
- Gemini (web):
  1. https://tradecalls.io/
  2. https://appytradies.com.au/
  3. https://voxbot.io/blog/best-phone-system-tradespeople
  4. https://www.calltradie.com/
- Copilot (Bing):
  1. https://www.getaira.io/blog/missed-call-text-back

**8. Who can connect ServiceM8 to Xero and automate quotes?**

- ChatGPT (web, search):
  1. https://www.prestoaccountants.com.au/servicem8/
  2. https://mutech.au/integration-solutions/
  3. https://hellopeople.com.au/integrations/servicem8-integration
  4. https://www.servicem8.com/au/xero-integration
- Perplexity (Sonar API):
  1. https://bseapps.com/servicem8-xero-automation
  2. https://ezye.com.au/services/servicem8
  3. https://www.incahootsco.com.au/servicem8-consultants-australia
  4. https://mindcloud.co/apps/servicem8/integrations/xero
  5. https://hellopeople.com.au/integrations/servicem8-integration
  6. https://bajwaa.dev/integrations/xero
  7. https://www.scaleyourservice.com.au/servicem8
  8. https://winktoolbox.com/servicem8
  9. https://yesai.au/servicem8-integration-and-automation-australia/
  10. https://www.vibe0.com.au/services/servicem8-automation
- Google AI Mode:
  1. https://www.servicem8.com/xero-integration
  2. https://www.servicem8.com/partner-directory
- Google AI Overview:
  1. https://www.incahootsco.com.au/servicem8-consultants-australia
  2. https://blankcanvasdevs.com.au/blog/servicem8-xero-integration-trade-businesses
  3. https://truespeak.io/blog/best-servicem8-partners-in-australia-2026
  4. https://www.servicem8.com/xero-integration
  5. https://apps.xero.com/au/app/servicem8
  6. https://www.quote.cloud/sales-quotes-for-construction-companies/accounting-and-job-management/
  7. https://www.nex-flow.io/xero-automation-guide.html
  8. https://zapier.com/apps/servicem8/integrations/xero/1315856/create-servicem8-jobs-from-new-xero-quotes-for-seamless-workflow-management
  9. https://www.servicem8.com/partner-directory
  10. https://www.vibe0.com.au/services/servicem8-automation
  11. https://ezye.com.au/services/servicem8
  12. https://trademagnet.com.au/servicem8
  13. https://proanalytica.com.au/services/servicem8-consulting
  14. https://flowspec.com.au/vs/servicem8
- Gemini (web):
  1. https://www.servicem8.com/za/developer-directory
  2. https://getinthecloud.com.au/software-partners
  3. https://tradieautomate.com/directory/
  4. https://trademagnet.com.au/servicem8
  5. https://truespeak.io/blog/best-servicem8-partners-in-australia-2026
  6. https://levasolutions.com.au/sync
  7. https://hellopeople.com.au/integrations/servicem8-integration
  8. https://blankcanvasdevs.com.au/blog/servicem8-xero-integration-trade-businesses
  9. https://www.servicem8.com/xero-integration
  10. https://integrately.com/integrations/servicem8/xero
- Copilot (Bing):
  1. https://support.servicem8.com/help-center/servicem8-add-ons/xero/how-do-i-connect-servicem8-to-xero
  2. https://support.servicem8.com/help-center/servicem8-add-ons/xero/how-the-sync-with-xero-works
  3. https://zapier.com/apps/servicem8/integrations/xero
  4. https://zapier.com/apps/servicem8/integrations/xero?msockid=12e19ec25de7669b377986e15c5d67d7
  5. https://www.servicem8.com/au/features-integrations

**9. ServiceM8 AI receptionist options**

- ChatGPT (web, search):
  1. https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-phone-agent/introducing-the-servicem8-phone-agent
  2. https://answr.com.au/
  3. https://giday.com.au/
  4. https://heyjodie.com/en-au/integrations/servicem8
  5. https://chimelabs.ai/integrations/servicem8
  6. https://sophiie.ai/integrations
  7. https://aistaff.au/best/servicem8-ai-receptionist/
  8. https://aistaff.au/integrations/servicem8-ai-receptionist/
  9. https://aistaff.au/integrations/
- Perplexity (Sonar API):
  1. https://aistaff.au/best/servicem8-ai-receptionist/
  2. https://botcadence.com/blogs/servicem8-ai-receptionist
  3. https://wrkless.com/blog/servicem8-ai-receptionist
  4. https://aipathway.com.au/integrations/servicem8
  5. https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-phone-agent/introducing-the-servicem8-phone-agent
  6. https://workvolve.com/blog/ai-receptionist-for-tradies-australia
  7. https://webblend.au/servicem8-phone-agent-setup/
  8. https://aistaff.au/vendors/servicem8-phone-agent/
  9. https://frontdeskaisolutions.com.au/
  10. https://aidial.com.au/servicem8-ai-receptionist
- Google AI Mode:
  1. https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-phone-agent/introducing-the-servicem8-phone-agent
- Google AI Overview:
  1. https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-phone-agent/introducing-the-servicem8-phone-agent
  2. https://johnni.ai/servicem8-ai-receptionist/
  3. https://heyjodie.com/en-au/integrations/servicem8/
  4. https://www.youtube.com/watch?v=Exb5nXe7JFA
  5. https://aidial.com.au/servicem8-ai-receptionist
  6. https://aussieaiagency.com.au/best-ai-receptionist-australia-2026
  7. https://slashdot.org/software/artificial-intelligence/for-servicem8/
  8. https://voxreach.com.au/industries/tradies
  9. https://agentzap.ai/integrations/servicem8
  10. https://www.marlie.ai/integrations/servicem8
  11. https://www.answr.com.au/integrations/servicem8
- Gemini (web):
  1. https://www.usecarly.com/blog/servicem8-ai/
  2. https://elevenlabs.io/docs/reception-ai/integrations/servicem8
  3. https://johnni.ai/servicem8-ai-receptionist/
- Copilot (Bing):
  1. https://aistaff.au/best/servicem8-ai-receptionist/
  2. https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-phone-agent/introducing-the-servicem8-phone-agent
  3. https://sourceforge.net/software/ai-receptionists/integrates-with-servicem8/

**10. simPRO automation consultant Australia**

- ChatGPT (web, search):
  1. https://partners.simprogroup.com/partners/cb-tech-consulting
  2. https://simprotrainingandconsulting.au/
  3. https://www.prosuite.com.au/services
  4. https://www.vibe0.com.au/services/simpro-automation
  5. https://milabs.au/integrations/simpro/workflow-automation
- Perplexity (Sonar API):
  1. https://simprotrainingandconsulting.au/
  2. https://www.platinumconsultants.com.au/simpro-consulting
  3. https://synbiz.com.au/
  4. https://www.platinumconsultants.com.au/simpro-excellence-academy
  5. https://www.vibe0.com.au/services/simpro-automation
  6. https://getinthecloud.com.au/software-partners/simpro
  7. https://www.tradiesgo.com.au/simpro
  8. https://yesai.au/simpro-integration-and-automation-australia/
  9. https://www.mrtradeconsulting.com/about
  10. https://cleverops.com.au/integrations/simpro
- Google AI Mode:
  1. https://www.simprogroup.com/
  2. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMXh0c3R0ajF4GAo
  3. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMW1kbnk4eno0GAo
  4. https://partners.simprogroup.com/
- Google AI Overview:
  1. https://partners.simprogroup.com/
  2. https://www.vibe0.com.au/services/simpro-automation
  3. https://getinthecloud.com.au/software-partners/simpro
  4. https://www.platinumconsultants.com.au/
  5. https://partners.simprogroup.com/partners/cb-tech-consulting?taxon_id=113
  6. https://partners.simprogroup.com/t/service-partners-dt/service-partners
  7. https://andymus.com.au/simpro-consulting/
  8. https://yesai.au/simpro-integration-and-automation-australia/
  9. https://trademagnet.com.au/simpro
  10. https://www.prosuite.com.au/
  11. https://au.linkedin.com/in/mark-richards-03815355
- Gemini (web):
  1. https://www.prosuite.com.au/
  2. https://www.platinumconsultants.com.au/
  3. https://www.truekite.com.au/simpro-automation-services-for-trade-businesses
  4. https://getinthecloud.com.au/software-partners/simpro
  5. https://partners.simprogroup.com/
- Copilot (Bing):
  1. https://www.bing.com/search?q=Simpro%20Job%20Management%20Software&filters=local_ypid%3a%22YND630642784BEA876%22
  2. https://www.platinumconsultants.com.au/
  3. https://www.platinumconsultants.com.au/simpro-consulting
  4. https://andymus.com.au/simpro-consulting/
  5. https://findyourmo.com/

**11. Cliniko automation for reminders and recalls**

- ChatGPT (web, search):
  1. https://help.cliniko.com/en/articles/1023870-set-up-sms-appointment-reminders
  2. https://help.cliniko.com/en/articles/9825657-a-quick-overview-of-follow-up-messages
  3. https://help.cliniko.com/en/articles/8410284-set-up-patient-recalls
  4. https://help.peptalkr.com.au/en/articles/3691914-cliniko-s-recall-feature
  5. https://help.cliniko.com/en/articles/1345108-select-which-appointments-should-send-reminders
  6. https://texto.com.au/integrations/cliniko
- Perplexity (Sonar API):
  1. https://www.sidekickstudio.com.au/cliniko-automation
  2. https://www.cliniko.com/connected-apps/dataflows-sms/
  3. https://texto.com.au/integrations/cliniko
  4. https://aihealthcare.au/cliniko-ai-integration
  5. https://dataflows.com.au/blog/cliniko-sms-features-complete-guide
  6. https://lunasystems.com.au/integrations/cliniko
  7. https://sms.dataflows.com.au/cliniko/connect
  8. https://universalplugins.com/blog/cliniko-automation-examples
  9. https://www.nex-flow.io/cliniko-automation-n8n.html
  10. https://www.cliniko.com/connected-apps/
- Google AI Mode:
  1. https://help.cliniko.com/en/articles/1023870-set-up-sms-appointment-reminders
  2. https://help.cliniko.com/en/articles/8410284-set-up-patient-recalls
- Google AI Overview:
  1. https://help.cliniko.com/en/articles/2890282-a-quick-overview-of-appointment-reminders-confirmations
  2. https://www.cliniko.com/blog/news/improvement-to-patient-communications-in-cliniko/
  3. https://help.cliniko.com/en/articles/8410284-set-up-patient-recalls
  4. https://help.peptalkr.com.au/en/articles/3691914-cliniko-s-recall-feature
  5. https://help.cliniko.com/en/articles/1023870-set-up-sms-appointment-reminders
  6. https://www.facebook.com/Cliniko/videos/cliniko-this-week-follow-up-messages-and-multiple-reminders/904061718380845/
  7. https://www.youtube.com/watch?v=5STADDpbV44
  8. https://help.cliniko.com/en/articles/1023943-recalling-patients
  9. https://www.facebook.com/Cliniko/posts/patient-communications-in-cliniko-just-leveled-up-you-can-now-use-cliniko-to-sen/1100890798744270/
  10. https://www.cliniko.com/connected-apps/practice-autopilot/
  11. https://bookedsolid.health/blog/automating-patient-recalls-across-your-clinic
  12. https://help.cliniko.com/en/articles/1023934-set-up-email-appointment-reminders
- Gemini (web): answered with no cited URLs
- Copilot (Bing):
  1. https://help.cliniko.com/en/articles/8410284-set-up-patient-recalls
  2. https://help.cliniko.com/en/articles/1023983-set-up-recall-types
  3. https://www.cliniko.com/connected-apps/dataflows-sms/
  4. https://www.cliniko.com/blog/how-to/using-recalls-in-cliniko/

**12. We need to integrate Xero with HubSpot. Who can build this in Australia?**

- ChatGPT (web, search):
  1. https://upstreamtech.au/hubspot
  2. https://hellopeople.com.au/integrations/hubspot-integration
  3. https://www.codesquirrel.com.au/system-integration/hubspot/
  4. https://www.kongo.com.au/
  5. https://ecosystem.hubspot.com/marketplace/explore/solutions-partners?eco_PROFILE_INDUSTRIES=ECOMMERCE&eco_PROFILE_LOCATION_COUNTRY=AU&eco_language=si
  6. https://branchlead.com.au/
  7. https://ecosystem.hubspot.com/marketplace/explore/solutions-partners?eco_PROFILE_CATALOG_SERVICES=14&eco_PROFILE_INDUSTRIES=CONSTRUCTION_RENOVATION&eco_PROFILE_LOCATION_COUNTRY=AU
- Perplexity (Sonar API):
  1. https://workvolve.com/blog/hubspot-xero-integration-australia
  2. https://www.bajwaa.dev/blog/hubspot-xero-integration-guide
  3. https://kinghenry.au/hacks/xero-hubspot-integration-retirement-what-it-means
  4. https://twinmind.au/project/api-integration/
  5. https://www.codesquirrel.com.au/system-integration/xero/
  6. https://inventient.com.au/partners/xero/
  7. https://www.codesquirrel.com.au/system-integration/
  8. https://hellopeople.com.au/integrations/xero-integration
  9. https://hellopeople.com.au/xero
  10. https://hellopeople.com.au/integrations/hubspot-integration
- Google AI Mode:
  1. https://continuumsolutions.com.au/hubspot-and-xero-integration/
  2. https://www.hubspot.com/partnerships/xero
- Google AI Overview:
  1. https://apps.xero.com/au/app/data-sync-by-hubspot
  2. https://apps.xero.com/au/collection/connect-xero-and-hubspot
  3. https://www.codesquirrel.com.au/system-integration/xero/
  4. https://www.c9.com.au/Platforms-Technologies/Integrations-Platforms/Xero-Integration-Developers
  5. https://growthsmith.com.au/integrations/xero-hubspot/
  6. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync
  7. https://inventient.com.au/partners/xero/
  8. https://www.originalmind.com.au/xero
  9. https://jonathanbird.com.au/integrations/hubspot
  10. https://www.cognitionco.com.au/services/hubspot-automation/
  11. https://iddigital.com.au/xero-integrations-melbourne-australia-accounting-system-integration-id-digital-agency
  12. https://www.xero.com/au/integrators/
  13. https://www.mydbsync.com/workflow/xero-hubspot-integration
  14. https://getpinch.com.au/hubspot
  15. https://www.hubspot.com/partnerships/xero
- Gemini (web):
  1. https://www.hellokongo.com/hubspot-integrations/xero
  2. https://www.codesquirrel.com.au/system-integration/
  3. https://officeproconsulting.com.au/services/system-integration-crm/crm-integration/
  4. https://www.g2msolutions.com.au/hubspot-partner
  5. https://getpinch.com.au/hubspot
- Copilot (Bing):
  1. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync
  2. https://www.nbh.co/learn/how-to-connect-hubspot-and-xero-the-anz-business-guide/

**13. HubSpot Xero integration problems**

- ChatGPT (web, search):
  1. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync?error=invalid_request
  2. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync?ssrid=ssr
  3. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync?ctl=Login
  4. https://apps.xero.com/au/industry/property-realty/app/data-sync-by-hubspot/reviews
- Perplexity (Sonar API):
  1. https://brightdials.com/integrations/hubspot-xero
  2. https://www.fivetran.com/learn/hubspot-xero-integration
  3. https://integrateiq.com/integrations/hubspot-xero/
  4. https://bajwaa.dev/blog/hubspot-xero-integration-guide
  5. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync
  6. https://www.toynconsultancy.com/blog/hubspot-xero-integration
  7. https://worksbetter.ai/hubspot-xero-integration/
  8. https://hubxpert.com/hubspot-integration/xero
  9. https://www.clck.com.au/blog/hubspot-xero-integration/
  10. https://realbizdigital.net/workflow-automation/hubspot-xero/
- Google AI Mode:
  1. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync
  2. https://kenomont.com/blog/hubspot-salesforce-xero-myob-sync-problems
  3. https://www.clck.com.au/blog/hubspot-xero-integration/
- Google AI Overview:
  1. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync
  2. https://www.struto.io/blog/how-can-faulty-integrations-cause-hubspot-data-loss
  3. https://thetechnologyvault.com/troubleshooting-common-hubspot-integration-issues
  4. https://community.hubspot.com/t/why-won-t-xero-connect-in-hubspot-when-2fa-is-properly-enabled/157914/13
  5. https://digitalscouts.co/blog/common-hubspot-integration-mistakes-and-how-to-avoid-them
- Gemini (web):
  1. https://kenomont.com/blog/hubspot-salesforce-xero-myob-sync-problems
  2. https://worksbetter.ai/hubspot-xero-integration/
  3. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync
  4. https://community.hubspot.com/t/xero-to-hubspot-sync-contact-data-integrity-failure/157699
- Copilot (Bing):
  1. https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync
  2. https://community.hubspot.com/t/how-to-fix-xero-data-sync-2fa-errors-in-hubspot-integration/118058
  3. https://kinghenry.au/hacks/xero-hubspot-integration-retirement-what-it-means

**14. AI for plumbers in Australia**

- ChatGPT (web, search):
  1. https://tradiesline.ai/
  2. https://www.galaxera.com.au/trades/plumbers
  3. https://aistaff.au/ai-receptionist-for-plumbers/
  4. https://www.leadai.com.au/guides/ai-features-in-job-management-apps
  5. https://www.leadai.com.au/guides/best-ai-tools-for-plumbers
  6. https://aistaff.au/guides/ai-receptionist-for-australian-tradies/
- Perplexity (Sonar API):
  1. https://www.leadai.com.au/guides/best-ai-tools-for-plumbers
  2. https://www.agenticlabs.com.au/blog/ai-for-plumbers-australia
  3. https://sellstackai.com.au/ai-tools-for-plumbers-australia/
  4. https://aiwe.com.au/news/ai-for-plumbers-australia
  5. https://www.leadai.com.au/guides/best-ai-receptionist-for-plumbers-australia
  6. https://www.launchyourdream.ai/insights/ai-for-plumbers-australia-guide
  7. https://tradieaitools.com.au/best-ai-tools-for-australian-plumbers-in-2026-honest-review/
  8. https://plumberswithai.com.au/
  9. https://authenticai.com.au/blog/ai-for-plumbers-australia
  10. https://www.tradiebuddyai.com.au/ai-for-plumbers
- Google AI Mode:
  1. https://www.tradieassistant.app/for/plumbers
  2. https://www.tradiewebguys.com.au/ai-for-plumbers/
- Google AI Overview:
  1. https://www.alvo.au/clarity/
  2. https://stratifyiq.com.au/seo/plumbers
  3. https://skytechlabs.com.au/who-we-help/electrician/
  4. https://www.instagram.com/reel/DgWGCMCyJyh/
  5. https://www.instagram.com/reel/DcaAihlATMP/
  6. https://www.instagram.com/reel/DcvSltHBoZh/
  7. https://i4tbusiness.com/au/case-stuties-plumbing/
  8. https://www.youtube.com/watch?v=MulKe2Brwso
  9. https://www.eventbrite.com/e/1977022537630?aff=ebdiglgoogleliveevents
- Gemini (web):
  1. https://www.simprogroup.com/blog/beginners-guide-to-adopting-ai-for-plumbing-business
  2. https://plumbai.com.au/
  3. https://www.gofer.tech/industries/plumbers
  4. https://buzzlinkconnect.com.au/best-ai-tools/plumbers
  5. https://www.aiplumber.au/
- Copilot (Bing): no answer returned (not measured)

**15. AI for builders and renovators Australia**

- ChatGPT (web, search):
  1. https://useestimate.ai/
  2. https://www.buildxact.com/au/
  3. https://www.azadai.com.au/
  4. https://www.buildpass.ai/
- Perplexity (Sonar API):
  1. https://www.leadai.com.au/guides/best-ai-tools-for-builders
  2. https://www.leadai.com.au/trades/builders
  3. https://aiforbuilders.com.au/
  4. https://onautopilot.com.au/for/builders/
  5. https://www.leadai.com.au/trades
  6. https://www.leadai.com.au/guides
  7. https://www.launchyourdream.ai/insights/ai-for-builders-australia
  8. https://bajwaa.dev/industries/builders
  9. https://www.cim.build/au/blog/best-ai-tools-for-builders-australia
  10. https://www.zlink.com.au/blog/ai-for-builders-construction-australia
- Google AI Mode:
  1. https://www.buildpass.ai/
  2. https://www.buildmatetheapp.com.au/
- Google AI Overview:
  1. https://info.buildingtools.co/knowledge-base/whats-new-ai
  2. https://slashdot.org/software/ai-construction/in-australia/?page=2
  3. https://flowworks.com.au/industries/construction
  4. https://agents.insitive.com.au/ai-assistant
  5. https://www.eventbrite.com/e/1977022537630?aff=ebdiglgoogleliveevents
  6. https://www.eventbrite.com/e/2005321165588?aff=ebdiglgoogleliveevents
  7. https://www.conference.as/conference/digital-built-world-summit-2027
  8. https://www.google.com/search?q=product&prds=pvt:hg,pvo:29,productid:7210471712898805553&ibp=oshop
  9. https://www.google.com/search?q=product&prds=pvt:hg,pvo:29,productid:4088414762970198483,catalogid:2831600304236291137&ibp=oshop
- Gemini (web):
  1. https://www.buildxact.com/au/
  2. https://www.archistar.ai/aiprecheck/
  3. https://interscale.com.au/blog/ai-construction-tools/
  4. https://www.buildmatetheapp.com.au/
  5. https://www.aibuilder.au/
- Copilot (Bing):
  1. https://www.leadai.com.au/guides/best-ai-tools-for-builders
  2. https://www.buildxact.com/au/
  3. https://thegoodbuilder.com.au/technology-and-ai-for-builders-guide/

**16. Business process automation consultant Perth**

- ChatGPT (web, search): answered with no cited URLs
- Perplexity (Sonar API):
  1. https://opticloud.com.au/
  2. https://dapth.com/services/business-process-automation
  3. https://source-digital.com.au/business-automation
  4. https://www.processautomationgroup.com.au/
  5. https://www.zetta.com.au/enterprise/ai/ai-automation/
  6. https://stasx.com.au/services/business-process-automation
  7. https://agendis.com.au/
  8. https://www.zhamatix.com/business-process-management
  9. https://refinedit.com.au/business-process-automation-perth/
  10. https://www.linkedin.com/company/qplex
- Google AI Mode:
  1. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMXc4MW5kbHczGAo
  2. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMXF5cHozM3F5GAo
  3. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMXpoOWhxN3RjGAo
  4. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMXMyajczcF9wGAo
  5. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMWJ3cHRybm42GAo
- Google AI Overview:
  1. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMWJ3cHRybm42GAo
  2. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMXF5cHozM3F5GAo
  3. https://www.google.com/searchviewer/10?svid=CCYSESoPCg0vZy8xMXliZGhtOWtqGAo
  4. https://g3digital.com.au/ai-strategy
  5. https://www.myceliumai.com.au/ai-automation-perth
- Gemini (web):
  1. https://www.processautomationgroup.com.au/
  2. https://www.limitlessdevs.com.au/services/ai-automation-services
  3. https://cleverops.com.au/locations/perth
  4. https://aytechnology.net/ai-automation-services
- Copilot (Bing):
  1. https://www.bing.com/search?q=Austin%20Technology&filters=local_ypid%3a%22YN14C5BC313C051644%22
  2. https://www.bing.com/search?q=ISO%20Consulting%20Services&filters=local_ypid%3a%22YNC6C0FBD7209D9CCE%22
  3. https://www.bing.com/search?q=Clayton%20Consulting%20WA&filters=local_ypid%3a%22YN1BE8DAE2541FB140%22
  4. https://austintechnology.com.au/ai-automation-consulting/
  5. https://www.bing.com/search?q=Aligned%20Business%20Consulting&filters=local_ypid%3a%22YNCCE99765F93A9AFE%22
  6. https://www.bing.com/search?q=True%20Automation%20Pty%20Ltd&filters=local_ypid%3a%22YN5BC097A51AC70FF2%22
  7. https://revenuebase.ai/companies/business-process-automation-consultants/australia/perth

**17. n8n consultant Australia**

- ChatGPT (web, search):
  1. https://www.13labs.au/services/n8n-consultant-australia
  2. https://spruik.co/services/n8n-consulting/
  3. https://osher.com.au/n8n-consultants/
  4. https://workvolve.com/services/n8n-developer-australia
  5. https://www.vibe0.com.au/services/n8n-consultant
- Perplexity (Sonar API):
  1. https://www.13labs.au/services/n8n-consultant-australia
  2. https://osher.com.au/n8n-consultants/
  3. https://cognifyflow.com.au/services/n8n-automation/
  4. https://www.vibe0.com.au/services/n8n-consultant
  5. https://spruik.co/services/n8n-consulting/
  6. https://www.freelancer.com.au/hire/n8n
  7. https://agilityhq.au/no-code-tools/n8n
  8. https://worksbetter.ai/n8n-automation/
  9. https://automataworks.io/n8n-automation-consultant-australia/
  10. https://workvolve.com/blog/top-n8n-consultants-australia
- Google AI Mode:
  1. https://www.vibe0.com.au/services/n8n-consultant
  2. https://workvolve.com/blog/top-n8n-consultants-australia
- Google AI Overview:
  1. https://www.acuityaiconsulting.com/n8n-automation-consultant
  2. https://www.hyphn.com.au/ai-automation-agency-australia
  3. https://www.adriitsolutions.com/australia/perth/
  4. https://www.iotai.com.au/solutions/construction
  5. https://www.intelligenceassist.com.au/ai-tool/n8n/
  6. https://ciphernutz.com/hire-n8n-experts
- Gemini (web):
  1. https://osher.com.au/n8n-consultants/
- Copilot (Bing):
  1. https://osher.com.au/n8n-consultants/
  2. https://www.ailabaustralia.com/n8n-consultants-australia

**18. What does an AI audit for a small business include?**

- ChatGPT (web, search):
  1. https://www.cyber.gov.au/publication/artificial-intelligence-for-small-business
  2. https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products
  3. https://business.gov.au/online-and-digital/artificial-intelligence
- Perplexity (Sonar API):
  1. https://giovanniperri.com/blog/ai-audit-for-small-business/
  2. https://www.j9systems.com/blog/ai-audit-for-small-business
  3. https://www.blurstudio.ai/knowledge/ai-audit-for-small-business-what-you-get-and-cost
  4. https://www.lilachbullock.com/ai-audit-for-small-business-what-it-includes/
  5. https://wildrunai.com/blog/ai-audit-for-small-business-what-to-expect
  6. https://www.appliedagencyai.com/insights/what-is-an-ai-readiness-audit
  7. https://solugenius.com/uk/guides/what-is-an-ai-audit
  8. https://ai-collab.com.au/blog/what-an-ai-audit-includes
  9. https://www.primeai.solutions/blog/ai-audit-for-small-business
  10. https://pexalo.com/blog/what-ai-audit-looks-like/
- Google AI Mode:
  1. https://www.deployedai.com.au/blog/ai-audit-for-business
  2. https://www.auasb.gov.au/publications/impact-of-ai-on-auditors/
- Google AI Overview:
  1. https://aismartventures.com/posts/how-to-audit-your-existing-ai-investments-for-business-value-what-to-keep-cut-and-fix/
  2. https://verityai.co/blog/auditing-your-ai-questions-every-business-should-ask
  3. https://www.thinkingtogether.it/en/ai-audit/
  4. https://ncscorpglobal.com/blog/artificial-intelligence-in-auditing-reporting/
  5. https://www.linkedin.com/pulse/auditing-ai-fulton-abraham-s%C3%A1nchez-cpa
  6. https://www.aiaccount.com/blog/ai-powered-audits-making-quick-compliances-a-reality/
  7. https://www.wiz.io/academy/ai-security/ai-audit
  8. https://www.linkedin.com/posts/cpaaustralia_ai-is-reshaping-the-audit-profession-helping-activity-7508314379671486465-hoHj
- Gemini (web):
  1. https://www.janisconsulting.com/ai-readiness-audit
  2. https://aws.amazon.com/smart-business/resources-for-smb/ai-readiness-checklist/
- Copilot (Bing):
  1. https://aivolve.com/insights/what-does-an-ai-audit-include
  2. https://www.lilachbullock.com/ai-audit-for-small-business-what-it-includes/
  3. https://www.euvic.com/post/what-is-an-ai-audit-and-what-should-it-include/

**19. Is AI worth it for a small trades business?**

- ChatGPT (web, search):
  1. https://www.rba.gov.au/publications/bulletin/2026/nov/recent-developments-in-small-business-economic-and-financial-conditions.html
  2. https://www.abs.gov.au/statistics/industry/technology-and-innovation/characteristics-australian-business/latest-release
- Perplexity (Sonar API):
  1. https://www.leadai.com.au/guides/is-ai-worth-it-trade-business
  2. https://www.freetide.ai/ai-for-tradies
  3. https://www.pixelapps.com.au/trades/ai-for-tradies
  4. https://ailivefeed.com/guides/ai-for-trades-business
  5. https://mambastrategic.au/ai-trades-businesses-australia/
  6. https://zeebrix.com/blog/ai-automation-for-trades-businesses/
  7. https://www.leadai.com.au/guides/how-to-use-ai-in-a-trades-business
  8. https://corvana.com.au/blog/ai-solutions-for-tradies-australia-a-practical-guide
  9. https://bizkook.com/insights/ai-tradies
  10. https://team400.ai/blog/2026-04-14-is-ai-worth-it-small-business-australia
- Google AI Mode:
  1. https://www.25eight.co/guidance/is-ai-worth-it-for-small-business
  2. https://www.forbes.com/sites/terdawn-deboe/2026/05/29/34000-small-businesses-said-ai-is-working-the-data-says-otherwise/
- Google AI Overview:
  1. https://www.linkedin.com/posts/the-ai-journal_artificialintelligence-futureofwork-skilledtrades-activity-7519433713961717760-ZSj_
  2. https://ctech.au/how-small-businesses-are-using-ai-to-work-smarter-7-examples/
  3. https://www.youtube.com/shorts/J5HypaTr4RE
  4. https://www.youtube.com/shorts/mrF5_VKB8DE
  5. https://www.reddit.com/r/buildinpublic/comments/1smf0ja/is_ai_actually_useful_for_small_service_businesses/
  6. https://www.quora.com/What-surprising-opportunities-will-AI-open-up-for-small-businesses-and-entrepreneurs
  7. https://www.abroadworks.com/blog/ai-for-smbs
  8. https://prachesta.com/blog/why-is-ai-important-for-small-businesses
- Gemini (web):
  1. https://www.usecarly.com/blog/best-ai-tools-for-electricians/
  2. https://www.redridgeai.com/blog/ai-roi-for-small-business
  3. https://easyinsight.co.uk/insights/ai-roi-small-business
- Copilot (Bing):
  1. https://www.askzenixtechnologies.com/blogs/is-ai-worth-it-for-small-businesses-a-practical-cost-vs-roi-analysis
  2. https://techspective.net/2024/09/05/the-pros-and-concerns-of-ai-for-small-business/
  3. https://www.blissdrive.com/blog-ai-visibility/pros-and-cons-of-ai-for-small-business/

**20. Missed call text back service Australia**

- ChatGPT (web, search):
  1. https://textback.com.au/
  2. https://www.messageback.com.au/
  3. https://www.bizedge.com.au/pricing
  4. https://rightodesk.com/missed-call-text-back/
  5. https://opdigital.com.au/products/missed-call-text-back/
- Perplexity (Sonar API):
  1. https://springy.com.au/compare/missed-call-text-back-australia
  2. https://missedcallrecovery.com.au/
  3. https://metropolissky.com/missed-call-text-back
  4. https://aussieaiagency.com.au/missed-call-text-back
  5. https://www.kiwitxt.com/missed-call-text-back/
  6. https://fusionkong.com.au/services/missed-call-text-back
  7. https://technosoft.com.au/ai-solution/missed-call-text-back
  8. https://www.mydigitalgroup.com.au/features/missed-call-text-back
  9. https://momentuum.com.au/solutions/missed-call-text-back
  10. https://www.gibsonpromotions.com.au/what-we-do/demand-recovery
- Google AI Mode:
  1. https://opdigital.com.au/blog/missed-call-text-back-australia/
  2. https://fusionkong.com.au/services/missed-call-text-back
- Google AI Overview:
  1. https://www.withallo.com/product/missed-call-text-back
  2. https://www.linkedin.com/posts/digitlc_businessautomation-ausbiz-smallbusinessau-activity-7512663899981217793-2eg5
  3. https://www.instagram.com/reel/DgMoGPPB1WS/
  4. https://helpgenie.ai/blog/missed-call-text-back-software-pricing/
  5. https://www.thesmbhub.com/blog/missed-call-text-back/
  6. https://www.voxworks.ai/blog/after-hours-answering-service
  7. https://www.click2call.com.au/help/how-to-set-up-missed-call-alerts
  8. https://wiki.cloudpbxaustralia.com.au/sms_cards
  9. https://healthcoachengine.com/missed-call-text-back/
- Gemini (web):
  1. https://pingmate.com.au/
  2. https://busyback.com.au/
  3. https://workshophub.com.au/features/missed-call-text-back
- Copilot (Bing): no answer returned (not measured)

**21. AI implementation agency for Australian small businesses**

- ChatGPT (web, search):
  1. https://quigly.ai/
  2. https://appliers.ai/
  3. https://ai4smb.com.au/
  4. https://onautopilot.com.au/
  5. https://whaledigitalconsulting.com.au/
  6. https://proactivecg.com.au/
  7. https://ai4smb.com.au/services
- Perplexity (Sonar API):
  1. https://smbbrain.ai/
  2. https://smbbrain.ai/about
  3. https://www.codesquirrel.com.au/ai-consulting/
  4. https://sophie.com.au/
  5. https://www.propelai.com.au/
  6. https://aussiebusinessai.com.au/industries/sme
  7. https://bajwaa.dev/
  8. https://www.astraai.com.au/
  9. https://www.intelliagent.com.au/about
  10. https://www.intelliagent.com.au/
- Google AI Mode:
  1. https://aiapplied.au/services/ai-consulting/
  2. https://aiautomationagency.com.au/
  3. https://www.smecai.au/
- Google AI Overview:
  1. https://www.advancer.com.au/
  2. https://app.acuityscheduling.com/schedule.php?owner=15408671&appointmentType=99244769
  3. https://aiautomationagency.com.au/
  4. https://aivy.com.au/
  5. https://www.sparkinteract.com.au/services/ai-automation-agency/
  6. https://truespeak.io/blog/best-ai-automation-agencies-small-business-australia-2026
- Gemini (web):
  1. https://www.iotai.com.au/solutions/small-business
  2. https://sophie.com.au/
  3. https://www.sparkinteract.com.au/services/ai-automation-agency/
  4. https://aisuperior.com/ai-agencies-australia/
- Copilot (Bing):
  1. https://www.bing.com/search?q=Revium%20%7C%20Brisbane&filters=local_ypid%3a%22YNA49543C195CA54C%22
  2. https://www.bing.com/search?q=Small%20Business%20Association%20of%20Australia&filters=local_ypid%3a%22YNFE97425CCB74E8F3%22
  3. https://www.sparkinteract.com.au/services/ai-automation-agency/
  4. https://www.theitagency.com.au/ai-implementation/

**22. Privacy Act automated decision making small business 2026**

- ChatGPT (web, search):
  1. https://www.legislation.gov.au/C2024A00128/asmade/2024-12-10/text/1/epub/OEBPS/document_1/document_1.html
  2. https://www.oaic.gov.au/news/media-centre/new-resources-on-transparency-for-use-of-ai-and-automated-decision-making
  3. https://www.legislation.gov.au/C2024A00128/asmade/2024-12-10/text/1/pdf?utm_source=chatgpt.com#page=64
  4. https://www.legal500.com/intelligence/australia/privacy/transparency-in-automated-decision-making-what-the-oaic-guidance-means-for-your-business
  5. https://www.nortonrosefulbright.com/en/insights/publications/2026/06/oaic-consults-on-the-new-automated-decision-making-transparency-obligation
  6. https://4it.com.au/compliance/privacy-act-small-business-exemption-2026/
  7. https://amlcompliant.com.au/privacy-act/
  8. https://www.lawsociety.com.au/sites/default/files/2026-03/OAIC-Guide-to-privacy-for-reporting-entities-under-the-AML-CTF-Act.pdf?utm_source=chatgpt.com#page=5
  9. https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/privacy-guidance-for-reporting-entities-under-the-anti-money-laundering-and-counter-terrorism-financing-act
  10. https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-1-app-1-open-and-transparent-management-of-personal-information
  11. https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/summary-of-version-changes-to-app-guidelines
- Perplexity (Sonar API):
  1. https://colemangreig.com.au/insights/privacy-reform-in-australia-what-businesses-need-to-know-in-2026-2027/
  2. https://www.hireandrentalnews.com.au/privacy-act-changes-automated-decision-making-2026/
  3. https://www.upcover.com/blog/automated-decision-making-privacy-australia
  4. https://sprintlaw.com.au/articles/automated-decision-making-privacy-rules/
  5. https://www.codea.com.au/publication/is-software-helping-make-decisions-about-your-customers-or-staff-new-privacy-rules-start-on-10-december-2026/
  6. https://techengine.au/privacy-act-automated-decision-making-10-december-2026/
  7. https://www.legalink.net/xms/files/Newsletters/APAC/26_10_20_When_the_machine_decides_Is_your_privacy_policy_compliant_with_ne.ments.pdf
  8. https://zatersio.com.au/blog/automated-decision-making-privacy-act-australia
  9. https://www.basicsolutions.com.au/blog/privacy-act-automated-decisions-small-business
  10. https://www.gravit.com.au/resources/privacy-act-automated-decisions-2026/
- Google AI Mode:
  1. https://www.responsibleaiaustralia.com.au/news/automated-decision-making-privacy-policy-australia
  2. https://coastalcyber.com.au/insights/small-business-privacy-exemption-ending
  3. https://www.oaic.gov.au/news/media-centre/new-resources-on-transparency-for-use-of-ai-and-automated-decision-making
- Google AI Overview:
  1. https://www.linkedin.com/pulse/automated-decisions-your-privacy-policy-new-rules-from-10-december-emyqc
  2. https://withpocket.com.au/insights/oaic-privacy-compliance-sweep-2026/
  3. https://mylegalpal.com/legal-updates/australia-ai-privacy-rules-new-disclosure-requirements-from-december-2026/
  4. https://www.oaic.gov.au/news/speeches/law-council-of-australia
  5. https://riseos.care/blog/adm-transparency-december-2026/
  6. https://www.instagram.com/p/DakBwj2ET1b/
- Gemini (web):
  1. https://www.basicsolutions.com.au/blog/privacy-act-automated-decisions-small-business
  2. https://legalvision.com.au/automated-decision-making-new-privacy-rules/
  3. https://www.whitecase.com/insight-alert/australian-privacy-update-automated-decision-making-transparency-requirement
  4. https://www.hireandrentalnews.com.au/privacy-act-changes-automated-decision-making-2026/
- Copilot (Bing):
  1. https://www.responsibleaiaustralia.com.au/news/automated-decision-making-privacy-policy-australia
  2. https://www.gtlaw.com.au/insights/automated-decision-making-transparency-under-the-privacy-act
  3. https://growthdigital.com.au/insights/automated-decision-making-privacy-act-automation-australia/

**23. AI lead follow up for service businesses Australia**

- ChatGPT (web, search): answered with no cited URLs
- Perplexity (Sonar API):
  1. https://www.xgrow.com.au/ai-lead-nurturing/
  2. https://onautopilot.com.au/services/ai-lead-engine/
  3. https://datadesk.com.au/services/lead-follow-up
  4. https://www.leadai.com.au/ai-for/leads
  5. https://www.leadai.com.au/guides/ai-leads-for-tradies
  6. https://autopilotbusinesssolutions.com.au/
  7. https://tradiescape.com/services/ai-crm-automation
  8. https://paradiseai.ai/blog/ai-lead-follow-up-home-services-australia/
  9. https://www.aiautomationsydney.com.au/ai-agent-lead-follow-up-agent/
  10. https://aussieaiagency.com.au/ai-crm
- Google AI Mode:
  1. https://trademagnet.com.au/services/ai-automations
  2. https://truespeak.io/blog/best-lead-follow-up-services-australia-2026
  3. https://www.lupodigital.com/blog/best-ai-crm-platforms-for-australian-businesses-2026
- Google AI Overview:
  1. https://mambastrategic.au/insights/
  2. https://info1628448.wixsite.com/innovate-admin-virtu/booking-calendar/appointment-setting-assignments?utm_source=google&utm_medium=book_button&utm_campaign=Appointment+Setting+Assignments
  3. https://reply.io/blog/ai-lead-follow-up/
  4. https://www.youtube.com/watch?v=3nO17aG6HKQ&t=11
  5. https://nexalab.io/blog/ai-automation-services/
  6. https://flowworks.com.au/blog/ai-tools-small-business-australia
  7. https://nodusaisystems.com/blog/best-ai-automation-agency-small-business-australia.html
  8. https://revenuebase.ai/companies/ai-lead-generation-services/australia
- Gemini (web):
  1. https://www.aiautomationsydney.com.au/ai-agent-lead-follow-up-agent/
  2. https://buzzpilot.com.au/ai-automation-for-australian-business-stop-losing-leads/
  3. https://www.aiautomationmelbourne.com.au/ai-agent-lead-follow-up-agent/
  4. https://www.invextech.com/insights/australian-service-business-ai-crm-automation
  5. https://tradealliance.com.au/ai-for-lead-generation/
- Copilot (Bing):
  1. https://www.leadai.com.au/
  2. https://www.thelegionai.com/platform/lead-follow-up

**24. What is bajwaa.dev?**

- ChatGPT (web, search):
  1. https://www.bajwaa.dev/
  2. https://www.bajwaa.dev/about
  3. https://bajwaa.dev/how-it-works
- Perplexity (Sonar API):
  1. https://bajwaa.dev/
  2. https://bajwaa.dev/about
  3. https://bajwaa.dev/ai-implementation-melbourne
  4. https://bajwaa.dev/ai-implementation-sydney
  5. https://bajwaa.dev/ai-implementation
  6. https://www.bajwaa.dev/ai-implementation-perth
  7. https://bajwaa.dev/ai-implementation-adelaide
  8. https://bajwaa.dev/ai-implementation-brisbane
  9. https://bajwaa.dev/solutions/business-process-automation
  10. https://bajwaa.dev/how-it-works
- Google AI Mode: answered with no cited URLs
- Google AI Overview:
  1. https://bajwaa.dev/
  2. https://bajwaa.dev/about
  3. https://bajwaa.dev/ai-implementation-perth
  4. https://bajwaa.dev/pricing
  5. https://bajwaa.dev/blog/train-your-team-to-use-ai
  6. https://bajwaa.dev/how-it-works
- Gemini (web):
  1. https://bajwaa.dev/about
  2. https://bajwaa.dev/
  3. https://bajwaa.dev/work
  4. https://bajwaa.dev/blog
  5. https://bajwaa.dev/tools
- Copilot (Bing):
  1. https://www.youtube.com/@Dev-Bajwa
  2. https://x.com/ammandev
  3. https://www.famousbirthdays.com/people/dev-bajwa.html

**25. Who is Shahzaib Bajwa?**

- ChatGPT (web, search):
  1. https://www.bajwaa.dev/
  2. https://www.bajwaa.dev/about
  3. https://tribune.com.pk/story/670981/visa-row-us-authorities-intent-on-repatriating-comatose-pakistani-student
  4. https://tribune.com.pk/story/674087/visa-issue-of-comatose-student-shahzaib-bajwa-resolved-brother?amp=1
- Perplexity (Sonar API):
  1. https://bajwaa.dev/about
  2. https://www.linkedin.com/in/shahzaib-bajwa
  3. https://www.linkedin.com/in/shahzebbajwa
  4. https://www.startribune.com/duluth-hospital-state-dept-rejected-visa-extension-for-comatose-student/245305021/
  5. https://www.duluthnewstribune.com/news/pakistani-exchange-student-in-coma-faces-flight-back-home
  6. https://www.linkedin.com/in/shahzaib-bajwa-a2547510a
  7. https://www.linkedin.com/in/muhammad-shahzaib-bajwa-md-b3860b250
  8. https://www.linkedin.com/in/shahzaib-labeeb-bajwa-12726a2b0
  9. https://www.nbcnews.com/health/health-news/deportation-delayed-comatose-exchange-student-n35951
  10. https://www.cbsnews.com/news/minn-hospital-says-comatose-student-must-go-home-to-pakistan/
- Google AI Mode:
  1. https://www.linkedin.com/in/muhammad-shahzaib-bajwa-md-b3860b250
- Google AI Overview:
  1. https://abcnews.com/Health/comatose-pakistani-student-visa-extension/story?id=22632953
  2. https://tribune.com.pk/story/688752/family-of-comatose-student-sues-us-hospital-doctor-media
  3. https://bajwaa.dev/about
  4. https://www.nbcnews.com/health/health-news/family-fights-block-deportation-comatose-exchange-student-n33926
  5. https://www.mprnews.org/story/2014/02/12/exchange-students-family-plea-to-keep-him-in-us-hospital
  6. https://www.kare11.com/article/news/local/comatose-pakistani-exchange-student-wont-be-deported/89-107573438
  7. https://www.themuslimguy.com/good-news-state-department-will-not-deport-pakistani-student-in-coma/
  8. https://ae.linkedin.com/in/shahzaib-bajwa
  9. https://www.linkedin.com/in/muhammad-shahzaib-bajwa-md-b3860b250
- Gemini (web):
  1. https://bajwaa.dev/about
  2. https://www.researchgate.net/profile/Muhammad-Shahzaib-Bajwa
  3. https://tribune.com.pk/story/671234/shahzaib-bajwas-family-facilitated-in-best-possible-way-foreign-office
- Copilot (Bing):
  1. https://www.tiktok.com/@shahzaib._.bajwa
  2. https://www.tiktok.com/@shahzaib.bajwa408
  3. https://www.snapchat.com/@shahzaib.bajwa8
