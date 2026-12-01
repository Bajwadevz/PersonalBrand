# Keyword demand by nation, city and business type (Australia)

Prepared 1 December 2026 by the demand researcher. This report fills the two gaps the earlier research named: no keyword volumes, and nothing checked with an Australian location.

Read these three points first.

1. **Volumes are now real, but small.** The whole "hire someone for AI" market in Australia is a few thousand searches a month. The biggest hire-intent terms are "ai receptionist" (1,000 a month), "ai consultant" (880) and "ai automation agency" (480).
2. **The site's main phrase is a small one.** "ai implementation" gets 90 searches a month. "ai consultant" gets about ten times that. Titles and headings should carry "AI consultant" and "AI automation" next to "AI implementation".
3. **Only four cities have measurable city-name demand:** Sydney, Melbourne, Brisbane and Perth. Every other city on the list returned no data.

Every number below carries its source and date. "nd" and "no data" mean the tool returned nothing, which for Google Ads data usually means fewer than about 10 searches a month.

---

## 1. Method and data sources

All data was pulled on 1 December 2026 Australian time (30 November 2026, 19:40 to 21:20 UTC). The machine used is outside Australia, so every source was asked for Australian data by parameter, not by location.

### What worked

| Source | What it gave | Settings | Cost |
|---|---|---|---|
| Apify actor `automation-lab/bulk-keyword-metrics-checker` | National monthly Google search volume, CPC, competition and 12 months of history for 886 keywords. 451 came back with volume, 435 with no data. The actor says its data is DataForSEO Labs Keyword Overview, which is built on Google Ads figures. | Location "Australia" (code 2036), English. Monthly history runs November 2025 to October 2026. Rows were last refreshed by the provider between 25 August and 25 November 2026. | About US$1.04 |
| Apify actor `memo23/keyword-metrics` | City-level Google Ads volume for 50 generic keywords in each of Sydney, Melbourne, Brisbane, Perth and Adelaide. This is searches made by people located in that city. | Country "au", location set to the Google Ads city name (for example "Perth,Western Australia,Australia"), Google only. | About US$1.50 (five runs) |
| Apify actor `santhej/keyword-research-tool` | Two small test runs (33 keywords). Same underlying source as the first actor, and the numbers matched. | Location code 2036. | About US$0.07 |
| Google autocomplete (public suggest endpoint) | 1,374 seed queries answered, 1,103 with suggestions, 7,299 unique suggestions. Used for city checks, business-type checks and the question list. | `gl=au`, `hl=en-AU`. | Free |
| Google Trends (public endpoints) | National interest over time (5 years and 12 months), state by state mix, and related queries for 13 groups of terms. | `geo=AU`, 12 months to 30 November 2026 and 5 years. | Free |

Total paid spend: about US$2.61, worked out from the actors' list prices. I did not check it against the Apify bill.

### What failed

| Source | Result |
|---|---|
| AgentGrown `keyword_volume` | Failed. "No site bajwaa.dev on this account." The account holds one other site. The tool also only returns United States data and has no location setting, so it would not have answered the question anyway. I did not run it against the other site. |
| treg (MCP and command line) | Failed. Both return "not signed in, or this token is invalid or expired". The catalogue search still works and lists keyword volume endpoints from US$0.0005 a call, so this is worth fixing with `treg login`. |
| Apify actor `magenta_waterwheel/keyword-search-volume` | Refused. It needs a paid Apify plan. Not charged. |
| `santhej/keyword-research-tool` for the full list | Capped at 25 keywords a run on the free Apify plan, so I switched actors. |
| Google Trends by city | Failed. Asking for city-level data across Australia returned HTTP 429 every time. Asking inside one state worked once, for Western Australia, and returned zero for every town including Perth, which means Trends does not have enough data at city level for these terms. New South Wales, Victoria and Queensland timed out or returned 429. |
| Google result pages | Not fetched, as instructed. No browser automation was used. |

### How to read the numbers

- **Volumes come in steps.** Google Ads reports 10, 20, 30, 40, 50, 70, 90, 110, 140, 170, 210, 260, 320, 390, 480, 590, 720, 880, 1,000, 1,300 and so on. A "20" is a band, not a count.
- **Close variants share one number.** "ai consultant", "ai consultants" and "ai consulting" all show 880 because Google counts them together. Do not add them up. The same applies to "ai agency" and "ai agents" (6,600), which means the "ai agency" figure is mostly people looking up AI agents, not agencies.
- **One term is contaminated.** "ai for trades" shows 2,900, but that is share trading, not tradespeople. Ignore it. "ai for tradies" is the real one, at 70.
- **In the city tool, 10 is the floor.** It returned 10 for every keyword with little or no demand. Treat 10 in the city tables as "little or none".
- **CPC is in US dollars** as returned by the tools. It is what advertisers pay per click and is a fair sign of how much an enquiry is worth.
- **The headline volume and the monthly history can differ.** The headline is the provider's 12-month figure. The trend column uses the monthly series.
- **Autocomplete is only partly localised.** With `gl=au` the endpoint returned Australian cities and "australia" suggestions, but United Kingdom and United States suggestions leaked in as well. An autocomplete hit shows the phrase is typed often enough for Google to suggest it. It is not a volume.
- **Google Trends shows relative interest, not searches.** It also looks polluted for AI terms this year. The related queries for "ai automation" and "ai agents" in Australia include "how to make sushi", "top tourist attractions in paris" and "cheapest flights to tokyo", which are the kind of test prompts automated tools send. Trends shows a large bulge from March to June 2026 for almost every AI term. The Google Ads monthly numbers do not show it ("ai automation" sat between 720 and 1,300 across the 12 months, with only a mild rise in March). I trust the Google Ads series over Trends for direction.

### Two cross-checks against Search Console

The launch plan records Search Console data for the 28 days to 27 November 2026. "ai automation perth" had 23 impressions at position 66, and the volume tool says 20 to 40 searches a month. "hubspot xero integration" had 23 impressions at position 26, against 90 to 140 a month. Both are the right order of magnitude, which gives some confidence in the volumes.

---

## 2. Keyword table

Source for every row: Google Ads data for Australia through DataForSEO, pulled with the Apify actor `automation-lab/bulk-keyword-metrics-checker` on 1 December 2026. Monthly history covers November 2025 to October 2026. Trend is "rising" when the last three months average at least 25 percent above the first three, "falling" when at least 20 percent below, otherwise "flat". Where the trend and the year-on-year column disagree, the keyword is small and jumpy and neither should be leaned on.

| Keyword | Monthly AU volume | Trend (monthly average Nov 2025 to Jan 2026, then Aug to Oct 2026) | Oct 2026 vs Oct 2025 | CPC (USD) | Intent | Suggested target |
|---|---|---|---|---|---|---|
| ai receptionist | 1,000 | rising (730 to 1,567) | +233% | 20.08 | hire | /solutions/ai-receptionist |
| ai receptionist australia | 480 | rising (270 to 1,020) | +306% | 23.63 | hire | /solutions/ai-receptionist |
| ai answering service | 390 | rising (90 to 790) | +433% | 38.45 | hire | /solutions/ai-receptionist |
| ai receptionist for small business | 110 | rising (47 to 267) | +1,100% | 16.40 | hire | /solutions/ai-receptionist |
| ai receptionist for tradies | 70 | rising from zero (0 to 140) | n/a | 12.41 | hire | /solutions/ai-receptionist |
| ai virtual receptionist | 70 | rising (57 to 153) | +680% | 16.08 | hire | /solutions/ai-receptionist |
| ai phone answering | 170 | flat (140 to 150) | +0% | 34.53 | hire | /solutions/ai-receptionist |
| ai phone answering service | 70 | rising (50 to 93) | +180% | 25.11 | hire | /solutions/ai-receptionist |
| ai voice agent | 210 | rising (163 to 227) | +53% | 15.40 | hire | /solutions/ai-receptionist |
| ai medical receptionist australia | 40 | flat (30 to 27) | +50% | 14.25 | hire | /industries/clinics |
| best ai receptionist australia | 50 | rising (27 to 90) | +175% | 28.75 | compare | /blog/ai-receptionist-cost-australia |
| ai receptionist cost | 20 | rising (17 to 23) | +300% | 9.58 | cost | /blog/ai-receptionist-cost-australia |
| how much does an ai receptionist cost | 10 | flat (10 to 10) | +0% |  | cost | /blog/ai-receptionist-cost-australia |
| ai receptionist vs human receptionist | no data | no data | n/a |  | compare | /blog/ai-receptionist-cost-australia |
| virtual receptionist | 480 | flat (560 to 623) | +39% | 43.88 | compare | /blog/ai-receptionist-cost-australia |
| virtual receptionist australia | 210 | flat (273 to 323) | +51% | 57.79 | compare | /blog/ai-receptionist-cost-australia |
| phone answering service | 390 | flat (530 to 467) | +22% | 40.80 | compare | /blog/ai-receptionist-cost-australia |
| missed call text back | 40 | rising (27 to 47) | +600% | 9.27 | how-to | /tools/missed-call-calculator and the missed-call text-back post |
| ai consultant (same number as "ai consulting" and "ai consultants") | 880 | rising (553 to 880) | +49% | 22.77 | hire | /ai-implementation |
| ai consultant australia | 90 | rising (50 to 117) | +367% | 35.10 | hire | /ai-implementation |
| ai consultant near me | 70 | rising (7 to 167) | n/a | 10.04 | hire | /ai-implementation |
| ai consulting services | 140 | rising (83 to 120) | -44% | 24.84 | hire | /ai-implementation |
| ai consulting companies | 140 | rising (70 to 157) | -18% | 34.21 | compare | not a page: get listed in directories |
| ai consultant for small business | 40 | rising (23 to 33) | +50% | 12.51 | hire | /ai-implementation |
| ai implementation | 90 | rising (83 to 107) | +27% | 18.30 | how-to | /ai-implementation |
| ai implementation consultant | 50 | rising (33 to 83) | +80% | 58.16 | hire | /ai-implementation |
| ai implementation services | 10 | flat (10 to 10) | +0% |  | hire | /ai-implementation |
| ai implementation cost | 10 | flat (10 to 10) | +0% |  | cost | /blog/ai-implementation-cost-australia |
| ai automation | 1,000 | flat (867 to 960) | +14% | 24.73 | how-to | / |
| ai automation agency | 480 | rising (300 to 397) | +50% | 13.21 | hire | / |
| ai automation agency australia | 70 | rising (33 to 133) | +767% | 16.03 | hire | / |
| ai automation australia | 40 | rising (17 to 57) | +1,000% | 12.24 | hire | / |
| ai automation services | 110 | rising (37 to 113) | +200% | 25.08 | hire | /ai-implementation |
| ai automation for small business | 40 | rising (17 to 67) | +100% | 40.45 | hire | / |
| ai automation near me | 40 | rising (10 to 90) | +1,000% |  | hire | / |
| ai automation consultant | 50 | rising (20 to 57) | +50% | 11.80 | hire | /ai-implementation |
| ai automation pricing | 10 | rising (3 to 7) | n/a |  | cost | /pricing |
| ai agency (same number as "ai agents", so mostly not agency searches) | 6,600 | rising (4,133 to 9,533) | +175% | 15.97 | hire | / |
| ai agency australia (same number as "ai agents australia") | 140 | rising (110 to 203) | -18% | 9.59 | hire | / |
| ai services | 260 | rising (187 to 280) | +52% | 12.41 | hire | /ai-implementation |
| ai integration | 170 | flat (120 to 140) | +27% | 37.03 | hire | /ai-implementation |
| automation consultant | 110 | flat (130 to 110) | -67% | 9.14 | hire | /ai-implementation |
| ai companies australia | 390 | rising (353 to 500) | +23% | 23.76 | compare | not a page: get listed in directories |
| ai for business | 720 | rising (597 to 783) | +49% | 40.23 | how-to | /blog/ai-use-cases-small-business-australia |
| ai for small business | 210 | flat (153 to 173) | +0% | 17.31 | how-to | /blog/ai-use-cases-small-business-australia |
| how much does ai cost | 40 | rising (33 to 47) | +25% | 10.44 | cost | /pricing |
| claude for business | 320 | rising (30 to 433) | +1,867% | 33.78 | how-to | new post |
| chatgpt for business | 320 | rising (233 to 293) | -56% | 41.39 | how-to | new post |
| business process automation (same number as "process automation") | 480 | flat (343 to 420) | +23% | 36.13 | hire | /solutions/business-process-automation |
| business automation | 170 | rising (110 to 140) | +55% | 17.38 | hire | /solutions/business-process-automation |
| workflow automation | 210 | rising (160 to 213) | +53% | 27.23 | how-to | /solutions/business-process-automation |
| crm automation | 70 | flat (47 to 40) | +25% | 51.25 | hire | /solutions/crm-automation |
| hubspot consultant | 30 | flat (37 to 30) | +0% | 54.10 | hire | /solutions/crm-automation |
| ai audit (ambiguous: also means auditing AI) | 170 | rising (113 to 150) | +21% | 4.37 | hire | /ai-operations-audit |
| ai readiness assessment | 50 | rising (27 to 47) | +0% | 15.35 | hire | /ai-operations-audit |
| automated decision making privacy act | 110 | rising (50 to 210) | +357% | 4.11 | legal | /blog/privacy-act-automated-decisions-small-business |
| is it legal to record phone calls in australia | 50 | rising (37 to 63) | +40% |  | legal | /blog/ai-call-recording-laws-australia |
| call recording laws australia | 20 | flat (20 to 20) | +0% |  | legal | /blog/ai-call-recording-laws-australia |
| ai call recording | 10 | rising (10 to 13) | +0% | 5.62 | legal | /blog/ai-call-recording-laws-australia |
| ai policy for small business | 10 | rising from zero (0 to 10) | n/a | 8.45 | legal | new post |
| hubspot xero integration (same number as "xero hubspot integration") | 140 | falling (140 to 90) | -47% | 12.09 | how-to | /blog/hubspot-xero-integration-guide |
| servicem8 pricing | 390 | flat (323 to 390) | +22% | 44.01 | cost | /integrations/servicem8 |
| servicem8 vs tradify | 140 | rising (113 to 150) | +55% | 20.18 | compare | new post |
| servicem8 alternatives | 50 | rising (40 to 70) | +125% | 25.79 | compare | new post |
| servicem8 api | 170 | flat (163 to 160) | -33% | 80.30 | how-to | /integrations/servicem8 |
| servicem8 ai | 30 | rising (23 to 33) | +0% | 28.02 | how-to | /integrations/servicem8 |
| servicem8 phone agent | 30 | flat (37 to 30) | +33% | 21.94 | compare | /integrations/servicem8 |
| servicem8 xero integration | 20 | rising (13 to 23) | +0% | 7.80 | how-to | /integrations/servicem8 |
| servicem8 automation | 10 | falling (13 to 10) | +0% |  | hire | /integrations/servicem8 |
| simpro pricing | 210 | rising (150 to 227) | +53% | 42.84 | cost | /integrations/simpro (HELD) |
| simpro api | 260 | flat (200 to 243) | -19% | 11.53 | how-to | /integrations/simpro (HELD) |
| simpro ai | 40 | rising (23 to 47) | +67% | 24.49 | how-to | /integrations/simpro (HELD) |
| aroflo api | 110 | rising (77 to 110) | +22% | 15.69 | how-to | new page (AroFlo is not in the URL map) |
| xero integrations | 210 | flat (183 to 160) | -19% | 3.60 | compare | /integrations/xero (HELD) |
| xero ai | 170 | rising (130 to 183) | +24% | 5.79 | how-to | /integrations/xero (HELD) |
| xero jax | 140 | rising (130 to 173) | -18% | 1.79 | how-to | new post |
| xero integration | 90 | rising (57 to 97) | +120% | 38.62 | hire | /integrations/xero (HELD) |
| myob ai | 70 | rising (40 to 63) | +75% | 15.28 | how-to | new post |
| cliniko api | 170 | flat (150 to 133) | -47% |  | how-to | /integrations/cliniko (HELD) |
| cliniko integrations | 70 | flat (53 to 57) | +0% | 12.75 | compare | /integrations/cliniko (HELD) |
| cliniko ai | 30 | flat (27 to 23) | +0% | 6.20 | how-to | /integrations/cliniko (HELD) |
| cliniko ai receptionist | 20 | falling (17 to 10) | -50% | 5.25 | hire | /industries/clinics |
| job management software for tradies | 110 | rising (90 to 160) | +55% | 63.08 | compare | new post |
| tradie software | 90 | falling (103 to 77) | +0% | 25.75 | compare | new post |
| crm for tradies | 30 | flat (27 to 30) | +0% | 61.87 | compare | new post |
| construction crm | 40 | rising (27 to 57) | +40% | 56.51 | compare | /industries/builders |

### What Google Trends adds (relative interest, Australia, 12 months to 30 November 2026)

Source: Google Trends public endpoints, fetched 1 December 2026. Numbers are relative interest on a 0 to 100 scale inside each comparison, not searches.

| Comparison | Average relative interest over 12 months |
|---|---|
| ai automation, ai agency, ai consultant, ai for small business, ai receptionist | 43, 24, 8, 8, 4 |
| ai services, ai automation, ai chatbot, ai consulting, ai implementation | 50, 28, 17, 10, 7 |
| ai automation, crm automation, ai voice agent, business process automation, ai automation agency | 43, 2, 2, 1, 1 |
| ai receptionist, virtual receptionist, ai answering service, ai phone answering, missed call text back | 45, 5, 0, 0, 0 |
| cliniko, simpro, servicem8, tradify, aroflo | 54, 51, 43, 32, 25 |

Three things stand out.

- **Five-year view:** every AI service term was at or near zero relative interest until the first half of 2025, then rose steeply. This is a market that is about 18 months old.
- **"ai receptionist" is the one term that held its level** through the second half of 2026 (relative interest 67 in June, 48 in November), while "ai automation" fell from 90 in May to 13 in November. Given the pollution noted above, the safer reading is that receptionist demand is real and steady, and the general "AI automation" spike was partly noise.
- **"ai services" looks big on Trends but is the wrong crowd.** Its related queries are "aws ai services", "azure ai services" and "ai in financial services". The Google Ads figure of 260 a month is the better guide.

---

## 3. Cities

### 3a. Searches that include the city name (national volume)

Source: same as section 2. These are the searches a city page would target. "nd" means no data.

| Search (plus city name) | Sydney | Melbourne | Brisbane | Perth | Adelaide | Gold Coast | Canberra | Newcastle | Hobart | Darwin | Sunshine Coast | Geelong | Wollongong |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ai automation | 40 | 50 | nd | 20 | nd | nd | nd | nd | nd | nd | nd | nd | nd |
| ai consultant | 140 | 110 | 20 | 20 | nd | nd | nd | nd | nd | nd | nd | nd | nd |
| ai agency | 50 | 90 | 50 | 20 | nd | nd | nd | nd | nd | nd | nd | 10 | nd |
| ai automation agency | 30 | 40 | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd |
| ai services | nd | nd | nd | 20 | nd | nd | nd | nd | nd | nd | nd | nd | nd |
| ai receptionist | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd |
| ai implementation | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd |
| ai companies | 20 | 30 | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd |
| business process automation | 10 | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd |
| crm automation | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd |
| hubspot consultant | 10 | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd | nd |
| virtual receptionist | 70 | 70 | 50 | 30 | 20 | 10 | nd | nd | nd | nd | nd | nd | nd |
| ai training | 40 | 40 | 40 | 40 | nd | nd | 10 | nd | nd | nd | nd | nd | nd |
| ai courses | 390 | 480 | 140 | 210 | 70 | 10 | nd | nd | nd | nd | nd | nd | nd |

Notes:
- "ai consultant" and "ai consulting" plus a city share one number, so only "ai consultant" is shown.
- "ai agency" plus a city may include "ai agents" plus a city, for the reason given in section 1.
- "ai receptionist" plus a city has no data anywhere. People do not search for a receptionist product by city. "virtual receptionist" plus a city does have small volumes.
- "ai training" and "ai courses" are shown only to make the point that the largest city-name demand is for learning, not hiring. "ai courses melbourne" (480) beats every hire term in every city.

### 3b. Searches with no city name, made from inside each city

Source: Google Ads city-level data pulled with the Apify actor `memo23/keyword-metrics` on 1 December 2026. Only five cities were run, because the free plan allows five runs a day. In this table 10 is the floor value.

| Search (no city name), searches made from inside the city | Sydney | Melbourne | Brisbane | Perth | Adelaide | Trend flag in Perth |
|---|---|---|---|---|---|---|
| ai automation | 320 | 210 | 90 | 70 | 50 | flat |
| ai automation agency | 110 | 140 | 40 | 30 | 20 | falling |
| ai consultant | 260 | 170 | 70 | 40 | 30 | rising |
| ai agency | 1,900 | 1,600 | 720 | 480 | 320 | rising |
| ai services | 70 | 70 | 20 | 20 | 10 | rising |
| ai implementation | 40 | 20 | 10 | 10 | 10 | rising |
| ai receptionist | 260 | 260 | 210 | 70 | 40 | rising |
| virtual receptionist | 90 | 90 | 70 | 50 | 10 | rising |
| ai answering service | 140 | 20 | 10 | 10 | 10 | flat |
| ai voice agent | 70 | 50 | 20 | 10 | 10 | rising |
| ai for business | 170 | 170 | 90 | 50 | 40 | rising |
| ai for small business | 70 | 50 | 20 | 10 | 10 | falling |
| ai for tradies | 20 | 10 | 10 | 10 | 10 | falling |
| business process automation | 210 | 50 | 20 | 20 | 10 | falling |
| workflow automation | 70 | 40 | 20 | 10 | 10 | flat |
| crm automation | 20 | 10 | 10 | 10 | 10 | flat |
| ai for accountants | 480 | 260 | 110 | 70 | 50 | rising |
| ai for real estate | 90 | 70 | 140 | 20 | 10 | falling |
| ai for lawyers | 90 | 70 | 30 | 20 | 10 | rising |
| ai for builders | 10 | 10 | 10 | 10 | 10 | rising |
| ai for plumbers | 10 | 10 | 10 | 10 | 10 | falling |
| ai for electricians | 10 | 10 | 10 | 10 | 10 | flat |
| ai for dentists | 10 | 10 | 10 | 10 | 10 | falling |
| servicem8 | 4,400 | 3,600 | 2,900 | 2,400 | 1,000 | flat |
| simpro | 1,900 | 1,900 | 1,600 | 1,000 | 480 | flat |
| aroflo | 1,900 | 1,900 | 1,000 | 590 | 720 | falling |
| cliniko | 5,400 | 5,400 | 1,900 | 2,400 | 1,300 | flat |
| hubspot xero integration | 50 | 20 | 10 | 10 | 10 | flat |
| xero integration | 30 | 20 | 10 | 10 | 10 | flat |
| n8n | 5,400 | 4,400 | 1,900 | 1,300 | 720 | falling |

Perth sits at roughly a quarter to a third of Sydney on most terms, which matches its share of population. Brisbane stands out on "ai receptionist" (210, close to Sydney's 260) and "ai for real estate" (140, the highest of the five).

### 3c. Google Trends by state

Source: Google Trends, 12 months to 30 November 2026, fetched 1 December 2026. Share of relative interest across five terms inside each state.

| State | ai automation | ai agency | ai consultant | ai for small business | ai receptionist |
|---|---|---|---|---|---|
| New South Wales | 52 | 26 | 9 | 9 | 4 |
| Victoria | 50 | 26 | 10 | 10 | 4 |
| Queensland | 45 | 29 | 10 | 11 | 5 |
| Western Australia | 49 | 26 | 9 | 10 | 6 |
| South Australia | 52 | 27 | 8 | 8 | 5 |
| Australian Capital Territory | 54 | 31 | 10 | 5 | 0 |
| Tasmania | 57 | 43 | 0 | 0 | 0 |
| Northern Territory | 27 | 45 | 4 | 14 | 10 |

The mix is nearly the same in every large state. There is no sign that Western Australia searches differently from the east. Tasmania, the ACT and the Northern Territory are too small for Trends to measure most terms.

For job software, the same method shows simPRO takes a larger share in South Australia (29), Western Australia (28) and Queensland (27) than in New South Wales (23), and Cliniko is strongest in New South Wales (30) and Victoria (29).

### 3d. City verdicts

"Autocomplete" below counts how many of 22 service phrases Google suggested with that city name when given the phrase and the first three letters of the city (for example "ai automation per"). Fetched 1 December 2026 with `gl=au`.

| City | Evidence of demand | Verdict |
|---|---|---|
| Sydney | City-name hire searches total about 300 a month: "ai consultant sydney" 140 (40 in November 2025, 210 in October 2026), "ai agency sydney" 50, "ai automation sydney" 40, "ai automation agency sydney" 30, "ai companies sydney" 20. From inside Sydney: "ai automation" 320, "ai receptionist" 260, "ai consultant" 260. Autocomplete 17 of 22. | **Build now, on demand alone.** Nearly four times Perth. See the note under this table. |
| Melbourne | About 320 a month: "ai consultant melbourne" 110 (70 in November 2025, 210 in October 2026), "ai agency melbourne" 90, "ai automation melbourne" 50, "ai automation agency melbourne" 40, "ai companies melbourne" 30. From inside Melbourne: "ai receptionist" 260, "ai automation" 210, "ai consultant" 170. Autocomplete 17 of 22. | **Build now, on demand alone.** The largest city-name market. |
| Brisbane | About 70 a month and new: "ai agency brisbane" 50 (zero until March 2026), "ai consultant brisbane" 20 (zero until May 2026, 90 in October 2026). From inside Brisbane: "ai receptionist" 210, "ai for real estate" 140, "ai automation" 90. Autocomplete 12 of 22. | **Later.** Next in line. Recheck monthly volumes in February 2027. If "ai consultant brisbane" holds near 90, build. |
| Perth | About 80 a month: "ai automation perth", "ai consultant perth", "ai agency perth" and "ai services perth" at 20 each. The first three were zero until March 2026 and have run at 20 to 70 a month since. From inside Perth: "ai automation" 70, "ai receptionist" 70, "ai consultant" 40. Autocomplete 14 of 22, including "ai automation agency perth", which Google also offered beside "ai automation agency pricing". Search Console already shows impressions for six Perth queries. | **Page exists. Keep it and make it stronger.** The demand is real but small. Perth alone will not fill the calendar. |
| Adelaide | No city-name volume for any of 14 service phrases. Autocomplete 11 of 22 ("ai automation adelaide", "ai consultant adelaide", "ai agency adelaide", "ai automation agency adelaide"). From inside Adelaide: "ai automation" 50, "ai receptionist" 40, "ai consultant" 30. | **Later.** Typed often enough to be suggested, not often enough to be counted. Recheck in February 2027. |
| Gold Coast | No city-name volume except "virtual receptionist gold coast" at 10. Autocomplete 11 of 22, including "ai automation agency gold coast". No inside-the-city data (not run). | **Later.** Same position as Adelaide. |
| Canberra | No data for every phrase. Autocomplete 5 of 22 ("ai consultant canberra", "ai agency canberra", "ai company canberra", training and courses). | **Not worth it.** |
| Newcastle | No data for every phrase. Autocomplete 6 of 22, but the suggestions appeared beside "new york" and "new zealand", so some of this is Newcastle in England. | **Not worth it.** |
| Hobart | No data. Autocomplete 2 of 22, both training and courses. | **Not worth it.** |
| Darwin | No data. Autocomplete 2 of 22, both training and courses. | **Not worth it.** |
| Sunshine Coast | No data. Autocomplete 4 of 22 ("ai consultant sunshine coast", "ai agency sunshine coast"). | **Not worth it.** |
| Geelong | "ai agency geelong" 10, first seen September 2026. Autocomplete 2 of 22. | **Not worth it.** |
| Wollongong | No data. Autocomplete 2 of 22 ("ai automation wollongong"). | **Not worth it.** |

**Note on Sydney and Melbourne.** The council decided on 30 November to keep one city page (Perth), because Google's scaled content policy targets thin city pages and the business has no presence to back them. These verdicts are about demand only. The numbers are the case for reopening that decision for two cities, not thirteen, and only if each page carries real substance: work done for clients in that city, the time zone overlap, and local facts. If that substance is not there yet, the fallback is to win "ai consultant australia" (90 a month, up 367 percent on a year ago) and "ai automation agency australia" (70, with 260 in October 2026) on the national pages, since the same people search both ways.

---

## 4. Business types

Source for volumes: same as section 2, national, 1 December 2026. Autocomplete observations fetched the same day with `gl=au`. Google Trends 12-month relative interest was zero or near zero for "ai for plumbers", "ai for electricians", "ai for dentists" and "ai for tradies", and is not repeated in each row.

| Business type | Terms with evidence of demand | Verdict |
|---|---|---|
| Tradies in general | "ai for tradies" 70 (flat). "ai receptionist for tradies" 70 (zero in late 2025, average 140 for August to October 2026). "job management software for tradies" 110 (CPC US$63.08). "tradie software" 90. "crm for tradies" 30 (CPC US$61.87). "tradie admin" 30. Autocomplete for "ai for tradies" suggests "ai receptionist for tradies", "ai agent for tradies", "ai quoting for tradies" and "ai admin for tradies". | **Now, through the AI receptionist page and the industries hub.** Trade owners search for the job to be done (answer the phone, quote, job software), not for "AI for tradies". |
| Plumbers | "ai for plumbers": no data. "ai receptionist for plumbers" 20 (30 in recent months). "crm for plumbers" 10. "plumber answering service" 10 and falling. Autocomplete suggests "ai receptionist for plumbers", "ai dispatcher for plumbers" and "ai answering service for plumbers". | **Later.** Keeping the plumbing page on hold is right. Cover plumbers as a section of the AI receptionist page. |
| Electricians | "ai for electricians": no data. "ai receptionist for electricians" 10. "crm for electricians" 10. Autocomplete suggests "ai tools for electricians" and "ai receptionist for electricians". | **Not worth its own page yet.** |
| Air conditioning and HVAC | "ai for hvac" 10. "ai for hvac business" 10, falling to zero. "hvac answering service" 10. "ai for air conditioning": no data, and autocomplete returns air conditioner products, not business help. | **Keep the planned page as proof, not as a traffic page.** Search demand is close to zero. The page earns its place from the case study and the calculator. |
| Builders and construction | "ai for construction", "ai in construction" and "construction ai" share 260 (flat, CPC US$30.39). "construction crm" 40 (rising, CPC US$56.51). "ai estimating software" 40. "builder crm" and "crm for builders" 30. "ai for builders" 20. Autocomplete suggests "ai for construction estimating" and "ai consultant for construction". | **Now.** Already in wave 1. Use "AI in construction" and "construction CRM" in the headings, not only "AI for builders". |
| Clinics and allied health | "cliniko" 22,200 (brand). "ai for healthcare" 720 (broad and mostly informational). "ai scribe" 590. "cliniko api" 170. "cliniko integrations" 70. "ai medical receptionist australia" 40. "ai medical receptionist" 30. "cliniko ai" 30. "cliniko ai receptionist" 20. Autocomplete suggests "ai receptionist for medical practice", "ai scribe for allied health" and "does cliniko have ai integration". | **Now.** Already in wave 1. Lead with Cliniko and the medical receptionist terms. |
| Dentists | "ai dental receptionist" 30. "ai in dentistry" 30. "dental ai receptionist" 20. "ai receptionist for dentists" 10. Autocomplete suggests "ai receptionist for dental office" and "best ai receptionist for dental office". | **A section on the clinics page.** Not enough for its own page. |
| Real estate | "ai for real estate", "ai in real estate" and "real estate ai" share 480 (up 51 percent on a year ago). "propertyme api" 70. "ai for real estate agents" 50. "real estate chatbot" 40. "ai property management" 20. Brisbane is the strongest city (140 from inside Brisbane). Autocomplete leans to tools: listings, photo editing, marketing. | **Later, and start with a post.** Good volume, but agents are mostly hunting for tools, and there is no case study yet. |
| Law firms | "ai for lawyers" 320 (up 86 percent, CPC US$35.80). "legal ai australia" 140 (up 200 percent). "ai for law firms" 90 (up 120 percent). "ai receptionist for law firms" 10. Autocomplete suggests "ai for lawyers australia" and "ai consultant for law firms". | **Later, and start with a post tied to the law intake demo.** High click value, slow buyers. |
| Accountants | "ai for accountants" and "ai in accounting" share 1,300 (up 510 percent, average 2,433 for August to October 2026). Sydney 480 and Melbourne 260 from inside those cities. "ai bookkeeping" 110. "accounting automation" 90. "ai for accountants australia" 40. Autocomplete leans to learning: course, certificate, training. | **New post now, page later.** The largest volume of any business type, but most of it is accountants wanting to learn. |
| Cleaning | "cleaning business software" 70 and falling. "ai for cleaning business": no data. Autocomplete suggests "ai receptionist for cleaning business". | **Not worth it.** |
| Landscaping | "landscaping business software" 40 and falling. "ai for landscaping" 10, and autocomplete shows it means garden design ideas, not running the business. | **Not worth it.** |

---

## 5. Top 30 questions people ask

Every question is a Google autocomplete suggestion returned on 1 December 2026 with `gl=au`, quoted as Google gave it, with one typing error fixed. Where a monthly Australian volume exists it is shown, from the source in section 2. Related queries from Google Trends added only two usable items ("ai receptionist for small business" and "ai implementation consultant"), and both are already in the keyword table.

**Hire: is this worth doing, and who does it**
1. what does an ai consultant do (10 a month)
2. what does an ai automation consultant do
3. what is an ai automation agency (10)
4. is ai automation agency worth it
5. is ai receptionist worth it (10)
6. does ai receptionist work
7. can ai answer my phone calls (10 for "can ai answer phone calls")
8. what does an ai receptionist do

**Cost**
9. how much does an ai receptionist cost per month (10 for "how much does an ai receptionist cost")
10. how much does it cost to have an ai receptionist
11. how much does an ai consultant charge per hour
12. how much does it cost to hire an ai consultant
13. how much does it cost to implement ai into a business
14. how much does ai cost (40)
15. how much does servicem8 cost (390 for "servicem8 pricing")

**How-to**
16. how to implement ai in your business (10)
17. how can ai help small businesses (10)
18. how can small businesses use ai
19. what can ai automate
20. how to integrate hubspot with xero
21. how to link servicem8 to xero

**Compare**
22. ai receptionist vs human receptionist in australia
23. ai receptionist vs virtual receptionist
24. what is the best ai for small business owners (20 for "best ai for small business")
25. tradify vs servicem8 (140)
26. does hubspot integrate with xero
27. does servicem8 integrate with xero
28. does cliniko have ai integration

**Legal**
29. is it legal to record phone calls in australia (50)
30. is it legal to record a phone call in western australia

Three more that came up and are worth a line each: "is it legal to record phone calls in victoria", "is chatgpt safe for business use" and "ai privacy laws australia".

A gap worth knowing: Google returned no suggestions at all for "is ai receptionist legal", "do i have to tell customers i use ai" or "ai call recording australia". People are not yet asking the AI version of the legal question. They ask the plain call recording question, state by state. The call recording guide should be titled around the plain question and answer the AI part inside it.

---

## 6. The 15 best opportunities

Ranked by monthly demand and how close the search is to an enquiry. Volumes are national Australian figures from section 2 unless stated.

| # | Opportunity | Demand | Why |
|---|---|---|---|
| 1 | AI receptionist page (`/solutions/ai-receptionist`) | "ai receptionist" 1,000, "ai receptionist australia" 480 (averaging 1,020 for August to October 2026), "ai answering service" 390 | The largest hire-intent cluster and the fastest growing: up 233 to 433 percent on a year ago. |
| 2 | Put "AI consultant" on the main service page (`/ai-implementation`) | "ai consultant" 880, "ai consultant australia" 90, "ai consultant near me" 70 | Ten times the volume of "ai implementation" (90), and the page does not target it today. |
| 3 | "AI automation agency" on the home page | "ai automation agency" 480, "ai automation agency australia" 70 (260 in October 2026), "ai automation services" 110 | Pure hire intent, and the Australia version is up 767 percent on a year ago. |
| 4 | Sydney and Melbourne pages, if they can carry real substance | About 300 and 320 city-name hire searches a month | Each is nearly four times Perth, and "ai consultant" plus city went from 40 to 70 a month up to 210 inside a year. |
| 5 | AI receptionist cost guide (`/blog/ai-receptionist-cost-australia`) aimed at people shopping for a human service | "virtual receptionist" 480 (CPC US$43.88), "phone answering service" 390, "virtual receptionist australia" 210 (CPC US$57.79) | These buyers already pay for call answering, and their clicks are among the most expensive in the set. |
| 6 | Tradie job software comparison (new post) | "servicem8 pricing" 390, "servicem8 vs tradify" 140, "job management software for tradies" 110 (CPC US$63.08), "tradie software" 90, "servicem8 alternatives" 50 | Far more demand than "servicem8 ai" (30), and it reaches the owner at the moment they choose the system we connect to. |
| 7 | Perth page, strengthened | About 80 city-name searches a month, all new since March 2026 | Search Console already shows the site being tested for six Perth queries, at positions 63 to 66 where a position was recorded. |
| 8 | HubSpot and Xero guide (`/blog/hubspot-xero-integration-guide`) | "hubspot xero integration" 140, falling to about 90 | The site's best current position (26), and autocomplete shows the exact questions: "does hubspot integrate with xero", "hubspot xero invoice integration". |
| 9 | Business process automation page | "business process automation" 480 (CPC US$36.13), "business automation" 170, "workflow automation" 210 | Steady demand with high click value. Aim it at small business, since large firms own the head term. |
| 10 | Privacy Act automated decisions guide | "automated decision making privacy act" 110, averaging 210 for August to October 2026, up 357 percent | The rule starts 10 December 2026, so demand is peaking now. Publish before then. |
| 11 | AI for accountants (new post) | "ai for accountants" 1,300, up 510 percent, 2,433 average in recent months | The largest business-type term by far. Mostly learning intent, so write a guide, not a sales page. |
| 12 | Call recording law guide | "is it legal to record phone calls in australia" 50, plus state versions in autocomplete for WA, NSW, Victoria and South Australia | Low volume but no AI-specific answer exists, and it removes the main objection to an AI receptionist. |
| 13 | AI for lawyers (new post tied to the law demo) | "ai for lawyers" 320 (CPC US$35.80), "legal ai australia" 140, "ai for law firms" 90 | All three rising 86 to 200 percent, and a demo already exists to back it. |
| 14 | Xero AI and JAX explainer (new post, then `/integrations/xero`) | "xero ai" 170, "xero jax" 140, "xero integrations" 210, "xero integration" 90 (up 120 percent) | Owners are asking what Xero's own AI does. Answering that leads into what it does not do. |
| 15 | Clinics page built around Cliniko and the medical receptionist | "cliniko api" 170, "cliniko integrations" 70, "ai medical receptionist australia" 40, "ai dental receptionist" 30 | Small numbers, but no agency competes for them and the case study exists. |

### Things that did not earn a place

- **"ai for tradies"** (70, flat) and every "ai for" plus trade term. The demand is in the job to be done, not the label.
- **"ai implementation cost"** (10) and "ai automation pricing" (10). The price page matters for conversion, not for search traffic.
- **"crm automation"** (70) and "hubspot consultant" (30). Small, though clicks cost US$51 to US$54, so the page is worth keeping.
- **"n8n consultant", "n8n agency", "n8n australia".** No data, despite "n8n" itself at 18,100. People search the tool, not help with it.
- **"ai chatbot"** (246,000). Consumer chatbot searches. "ai chatbot for business" is 70 and falling.
- **Integration phrases for trade software.** "servicem8 integration", "simpro integration", "simpro xero integration" and "servicem8 automation" are all at 10. The API terms are larger ("simpro api" 260, "servicem8 api" 170, "cliniko api" 170, "aroflo api" 110) but those are developers.

---

## 7. What is still missing

- **Inside-the-city volumes for Gold Coast, Canberra, Newcastle, Hobart and Darwin.** The free plan allowed five city runs. One more day of runs (about US$1.50) would finish the set, though the city-name data already says these are too small.
- **Sunshine Coast, Geelong and Wollongong** were checked for city-name searches and autocomplete only.
- **Google Trends by city** could not be retrieved, and where it answered (Western Australia) it had no data.
- **Autocomplete was not fetched from an Australian address.** The `gl=au` setting worked in part. A rerun from an Australian connection would be cleaner.
- **No "People also ask" data.** That needs result pages, which were out of bounds.
- **Third-party resellers.** All volumes are Google Ads figures passed through DataForSEO and Apify actors. I could not check them against a Google Ads account. The two Search Console cross-checks in section 1 are the only independent test.
- **Search Console is the better long-run source.** Once the new pages are indexed, compare real impressions with these volumes each month and correct the ranking in section 6.
