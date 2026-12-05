# Markdown for AI agents, and how to see bot traffic on Vercel

Research date: 5 December 2026. Author: SEO and AI search specialist. Scope: the owner's question, "look at the markdown files that people are now putting on websites for the agents to read: how to check bot analysis and how they put up information."

Source labels:
- **Primary**: the company describing its own product, crawler or policy (Google, OpenAI, Anthropic, Vercel, Cloudflare, IETF).
- **Study**: log data or an experiment with a stated method. "Vendor" means the publisher sells a related tool.
- **Reporting**: trade press or commentary.
- **Our data**: checks run against bajwaa.dev today.

Every number below comes from the linked source. Where something is unconfirmed, it says so.

---

## 1. Short answer

1. **There are two different audiences, and the evidence splits along that line.**
   - **Crawlers that feed AI answers** (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot) do not ask for markdown through the `Accept` header. They do fetch a `.md` copy of a page when the HTML links to it with `<link rel="alternate" type="text/markdown">`.
   - **Coding agents** (Claude Code, Cursor, OpenCode, Copilot CLI) send `Accept: text/markdown` on nearly every request. They are a developer audience, not our buyers.
2. **llms.txt: the 3 December decision stands.** No log study published since June shows AI crawlers reading it. The Ahrefs figure is correct: 97% of about 38,000 llms.txt files got zero requests in May 2026. The study was published 15 June 2026 and measured May traffic.
3. **Markdown twins are different from llms.txt in one way only.** Crawlers do fetch them when the page links to them. No study shows that this leads to more citations or more referral traffic. Profound's controlled test found no significant change in bot visits. Dries Buytaert found crawl volume went up about 7%, because bots fetch both copies.
4. **No search or AI engine has said it uses any of these files to rank or cite pages.** Google says Search ignores llms.txt and Markdown. Microsoft's Fabrice Canel said Bing would "crawl anyway to check similarity". OpenAI and Anthropic document robots.txt and IP lists, not markdown.
5. **Recommendation: a small, measured test, not a rollout.** Build `.md` twins for the indexable blog posts only, plus the alternate link and server-side logging. Run it for 30 days. Keep it only if verified AI crawlers fetch the twins and nothing breaks. Skip llms.txt, NLWeb, MCP and `/.well-known` files. Treat `Accept` negotiation as optional (section 5.4).
6. **Bot measurement does not depend on building anything.** Vercel's Firewall page already groups traffic by user agent and path on every plan, but only for the past day. For a 30-day record we need either a log drain or our own counter in the route handler (section 4).

---

## 2. What sites are publishing for agents in late 2026

### 2.1 llms.txt and llms-full.txt

**What it is.** A markdown index at `/llms.txt` that lists a site's key pages. `llms-full.txt` holds the whole site's text in one file.

**Who uses it.** Mostly developer documentation sites:
- Vercel publishes `/llms.txt`, `/agent.txt` and `/docs/llms-full.txt` ([Vercel docs, last updated 17 Sep 2026](https://vercel.com/docs/agent-resources/markdown-access), Primary).
- OpenAI's crawler docs link to an llms.txt and offer `.md` pages ([OpenAI](https://developers.openai.com/api/docs/bots), Primary).

**Who requests it.**

| Source | Sample | Finding | Type |
|---|---|---|---|
| [Ahrefs, Louise Linehan, 15 Jun 2026](https://ahrefs.com/blog/llmstxt-study/) | 137,210 domains in May 2026. 38,360 of them (28%) had an llms.txt. | 97% of files got zero requests. 96% of requests came from bots. AI bots made 19.5% of requests: GPTBot 4.51%, ClaudeBot 0.8%, OAI-SearchBot 0.74%. Ahrefs' own crawlers made 10.6% and other SEO tools 11.1%. Zero AI bot requests to llms.txt paths that returned 404. Verdict: "largely decoration". | Study (vendor). Ahrefs' customers skew SEO-aware, so the 28% adoption figure is a ceiling. |
| [Dries Buytaert, 5 Mar 2026](https://dri.es/node/6121) | One site, one month of Cloudflare logs | 52 llms.txt requests, all from SEO audit tools. Across the Acquia hosting fleet: about 5,000 of 400 million requests (0.001%), nearly all from SEO tools. | Study |
| [The GEO Lab, Artur Ferreira, 20 Jul 2026, corrected 25 Jul](https://thegeolab.net/llmstxt-vs-rss-measured/) | One site, 78 days, IP-verified | 7 verified AI fetches of llms.txt (GPTBot 4, OAI-SearchBot 2, bingbot 1). ClaudeBot made 5,975 verified requests to the site and never fetched it. 72% of bot-claimed llms.txt requests failed IP verification. | Study |
| [Arrivl, 16 Sep 2026](https://arrivl.ai/blog/does-anything-fetch-your-llms-txt) | 39 business sites, 46 days | 40 llms.txt requests from OpenAI and Anthropic fetchers, against 195,245 ordinary page requests. Verified-bot subset (9 sites, about 3 weeks): GPTBot, OAI-SearchBot, ClaudeBot and Claude-User made zero verified requests. | Study (vendor) |

I found no larger or newer study than Ahrefs, and nothing that reverses it.

**Engine confirmation.**
- Google: "You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search", and an llms.txt "will neither harm nor help" ([Google AI optimisation guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), Primary, page shows no date).
- No AI company has said it reads llms.txt for answers or citations.

**Verdict:** keep `/llms.txt` as a 404, as decided on 3 December.

### 2.2 Per-page markdown twins (`/page.md` or `/index.md`)

**What it is.** Every HTML page gets a markdown copy at a predictable URL. The HTML page advertises the copy with `<link rel="alternate" type="text/markdown" href="...md">`, the same pattern as RSS feed discovery.

**Who uses it.**
- Vercel docs and Knowledge Base: append `.md` to any URL ([Vercel](https://vercel.com/docs/agent-resources/markdown-access), Primary).
- OpenAI's developer docs ([OpenAI](https://developers.openai.com/api/docs/bots), Primary).
- Dries Buytaert's blog ([dri.es](https://dri.es/node/6051)).
- WordPress and TYPO3 plugins, for example "Markdown Twin" and "Serve Markdown" in the WordPress plugin directory.

**Who requests it. This is where twins differ from llms.txt.**

| Source | Finding | Type |
|---|---|---|
| [Dries Buytaert, 5 Mar 2026](https://dri.es/node/6121) | `.md` fetches as a share of each bot's requests: GPTBot 1,177 of 3,385 (34.8%), OAI-SearchBot 1,300 of 5,722 (22.7%), Amazonbot 1,840 (10.9%), Meta 485 (5.4%), ClaudeBot 149 (2.1%), Claude-User 7 of 94, ChatGPT-User 8 of 13,864 (0.1%), PerplexityBot 1 of 467. Bots found the twins only through the `.md` URLs and the auto-discovery link. Crawl volume rose about 7%. One citation per 1,241 pages crawled. Conclusion: "no clear benefit today". | Study |
| [Botify, Felicia Crawford, 13 Jul 2026](https://www.botify.com/blog/markdown-new-research-insights) | One self-hosted blog. GPTBot 1,273 markdown reads via links and head discovery, ClaudeBot 615, Meta 470. Content negotiation had the fewest requests. No citation or traffic effect measured. | Study (vendor: Botify sells markdown serving) |
| [Arrivl, 16 Sep 2026](https://arrivl.ai/blog/does-anything-fetch-your-llms-txt) | 8,179 twin requests on 5 sites. 7,993 came from bingbot on one site. The other 4 sites got 186 twin requests, against 100 llms.txt requests across all 39 sites. | Study (vendor) |
| [Forge AI Bot Log, Roger McSaveney, 25 Sep 2026](https://www.forgeaibotlog.com/articles/do-ai-crawlers-support-markdown-content-negotiation/) | Reports GoodBarber's logs: GPTBot followed alternate links to `.md` copies about 5,800 times. Forge's own news site, which does not link twins, got no AI crawler `.md` requests in 30 days. | Study (vendor), partly second-hand |
| [Profound, Brandon Punturo, 17 Feb 2026](https://www.tryprofound.com/blog/does-markdown-increase-ai-bot-traffic) | Randomised test: 381 pages on 6 sites, 19 Jan to 8 Feb 2026. Markdown pages got about one extra median bot visit. The mean was about 16% higher, but within noise. Large enough to detect a lift above 40%. "No clear evidence that Markdown increases AI bot traffic." | Study (vendor) |
| John Mueller, reported by [TechWyse, 2 Sep 2026](https://www.techwyse.com/news/search-seo/google-mueller-markdown-files-ai-crawlers-seo-tools) | On his test sites, only SEO tools fetched the markdown files. He advised logging the `Accept` header before drawing conclusions. | Reporting |

**Engine confirmation.**
- None. No engine has confirmed it uses twins.
- Mueller (5 Feb 2026): "Why would they want to see a page that no user sees?"
- Canel (Bing): "really want to double crawl load? We'll crawl anyway to check similarity" ([PPC Land, 5 Feb 2026](https://ppc.land/google-and-bing-say-no-separate-markdown-pages-for-ai-violate-search-policies/), Reporting). PPC Land calls the practice a conflict with cloaking policy. That is the outlet's framing, not a Google statement.

### 2.3 Markdown through `Accept: text/markdown` (content negotiation)

**What it is.** The same URL returns HTML to browsers and markdown to clients that ask for it. The markdown response sets `Vary: Accept`.

**Who sends the header.**
- [Checkly, Feb 2026](https://www.checklyhq.com/blog/state-of-ai-agent-content-negotation/) (Study) tested 7 coding agents. Three send it:
  - Claude Code: `text/markdown, text/html, */*`
  - Cursor: with q-values
  - OpenCode: with q-values
  - Codex, Gemini CLI, GitHub Copilot and Windsurf did not.
- Cloudflare repeats the same three as of February 2026 ([Cloudflare, 17 Apr 2026](https://blog.cloudflare.com/agent-readiness/), Primary).
- acceptmarkdown.com adds that Copilot CLI and Microsoft Copilot send `text/markdown, text/html, */*` (undated, operator not named, so unverified).

**Do AI crawlers send it?**
- Dries Buytaert: "no AI crawler" used it ([dri.es](https://dri.es/node/6121)).
- GoodBarber's September 2026 nginx logs, via [Forge](https://www.forgeaibotlog.com/articles/do-ai-crawlers-support-markdown-content-negotiation/):

  | Client | Share of requests sending the header |
  |---|---|
  | Claude Code | 99.1% |
  | ShapBot | 98.3% |
  | ExaSearchBot | 93.5% |
  | GPTBot | 0.1% |
  | PerplexityBot | 0.1% |
  | ChatGPT-User | 0.0% |
  | ClaudeBot | 0.0% |

**Adoption.** Cloudflare's scan found markdown negotiation working on 3.9% of sites ([Cloudflare](https://blog.cloudflare.com/agent-readiness/)).

**Engine confirmation.** None. I found no Google or Bing statement on whether negotiation counts as cloaking. Commentators note that Mueller's criticism was aimed at separate pages, not negotiation (Reporting, unconfirmed).

### 2.4 Cloudflare "Markdown for Agents"

- **What it does:** converts HTML to markdown at the edge when a client sends `Accept: text/markdown`. Launched 12 Feb 2026. Docs modified 25 Nov 2026 ([Cloudflare docs](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/), Primary).
- **Plans:** Pro, Business and Enterprise.
- **Headers:** sets `Vary: Accept`. Adds `Content-Signal: ai-train=yes, search=yes, ai-input=yes` when the origin sends no signal.
- **Clients:** the docs name none.
- **Radar data:** Cloudflare Radar's AI Insights page has a "content type" chart that includes markdown served to AI bots, added 12 Feb 2026 ([changelog](https://developers.cloudflare.com/changelog/2026-02-12-radar-ai-bots-content-type)). The page returned 403 to my fetch, so I have no current share figure.
- **For us:** we have no Cloudflare in front of Vercel, so this feature does not apply.

### 2.5 Vercel's guidance and features

- **Blog post** ([Vercel, Zach Cowan and Mitul Shah, 3 Feb 2026](https://vercel.com/blog/making-agent-friendly-pages-with-content-negotiation), Primary):
  - Recommends content negotiation over separate `.md` URLs, plus a markdown sitemap.
  - Example page: about 500KB of HTML against 3KB of markdown.
  - Says "many agents already send" the header but names none.
- **Docs** ([Vercel, last updated 17 Sep 2026](https://vercel.com/docs/agent-resources/markdown-access), Primary). This is the main Next.js recipe:
  - a route handler that returns `text/markdown; charset=utf-8`, `Link: <html url>; rel="canonical"` and `Vary: Accept`
  - a `beforeFiles` rewrite matching `accept` against `(.*)text/markdown(.*)`
  - a markdown discovery index
  - States "The Vercel CDN includes `Accept` in its cache key".
  - Caveat in the docs: the rewrite ignores q-values. Use the `@vercel/agent-readability` package for proper negotiation and for detecting agents that don't send the header.
  - Vercel's own docs serve markdown to "a recognized AI agent" with no stated format preference. That is user-agent based serving.
- **`@vercel/agent-readability`:** a third-party listing says it supports Next.js 14 and 15 ([socket.dev](https://socket.dev/npm/package/@vercel/agent-readability)). Next.js 16 support is unconfirmed.
- **Platform feature:** I found no Vercel setting that converts customer HTML to markdown automatically, the way Cloudflare does. It is build-it-yourself.

### 2.6 AGENTS.md

A markdown file in a code repository that gives coding agents project instructions. OpenAI released it in August 2025 and donated it to the Linux Foundation's Agentic AI Foundation in December 2025, alongside Anthropic's MCP ([OpenAI](https://openai.com/index/agentic-ai-foundation/), Primary).

**It is not a website file.** Its audience is agents editing our repo. It has nothing to do with AI search.

### 2.7 NLWeb

Microsoft's protocol for a conversational `/ask` endpoint on a site. Cloudflare offers a deploy path, and Wix began an English rollout in March 2026 (Reporting via search results, not opened in full).

- No reliable count of live sites exists.
- The W3C community group page lists the nlweb.ai TLS certificate as expired on 4 Aug 2026 ([W3C NLWeb CG](https://www.w3.org/groups/cg/nlweb/activity/2026/)).
- No engine has said it queries NLWeb endpoints.

**Not relevant** for a 41-post service site.

### 2.8 `/.well-known` files, MCP endpoints and WebMCP

- **Cloudflare's Agent Readiness score** checks Link headers, markdown negotiation, Content Signals, Web Bot Auth, Agent Skills, API Catalog (RFC 9727), OAuth discovery, MCP Server Card and WebMCP. MCP Server Cards and API Catalogs together appear on "fewer than 15 sites" in its dataset ([Cloudflare, 17 Apr 2026](https://blog.cloudflare.com/agent-readiness/), Primary).
- **Vercel** publishes `/.well-known/ai-catalog.json` and `/.well-known/api-catalog` for its own API ([Vercel](https://vercel.com/docs/agent-resources/markdown-access)).
- **These are for sites with an API or tools** an agent can call. Ours has a contact form and calculators.
- **WebMCP** (browser API for sites to expose tools to agents): Chrome's May 2026 intent planned a developer trial from Chrome 146 and shipping at 157. Its November 2026 notes call it `document.modelContext`. Firefox and Safari had no signal as of May 2026 (Chromium blink-dev, Primary).
- **Verdict:** premature for us.

### 2.9 Other 2026 changes worth knowing

- **IETF aipref:** drafts define a `Content-Usage` HTTP header and robots.txt rule for AI usage preferences. Vocab draft -07 and attach draft -05, August 2026. Still Internet-Drafts ([IETF](https://www.ietf.org/archive/id/draft-ietf-aipref-attach-05.html)).
- **Anthropic** says that "As of October 30, 2026" it recognises a machine-readable "no AI training" signal based on the aipref draft ([Anthropic support](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler), Primary). We want to be in training data, so no action.
- **Anthropic** now names `Claude-Agent` for browsers it hosts on users' behalf (same page).

---

## 3. Does the 3 December decision still hold?

**llms.txt: yes.** The Ahrefs finding is accurate:
- It is "97% of llms.txt files got zero requests in May 2026", published 15 June 2026.
- The earlier note in `docs/seo/research/2026-11-29-ai-search-offsite-sources.md` calls it "Ahrefs (May 2026)". That is the data month. Both dates are right.
- Three later studies (GEO Lab, July; Arrivl, September; Forge, September) agree.

**Markdown twins: the evidence is different, but it is not evidence of benefit.**
- Linked `.md` twins get real fetches from GPTBot and OAI-SearchBot. llms.txt does not.
- Nobody has shown a citation, ranking or referral gain from twins.
- The only controlled test (Profound) found nothing significant.

**Content negotiation: evidence of coding-agent use only.**
- Major AI crawlers send the header on about 0.1% of requests or less.

**So the round 3 line "llms.txt and Markdown copies: no" was right about benefit, but too broad about fetching.**
- A small twin test is cheap.
- It would give us our own data instead of other people's.
- It needs a clear stop rule.

---

## 4. How to check bot and AI crawler traffic on Vercel without Cloudflare

### 4.1 What exists in this repo today

- **`src/app/robots.ts`:**
  - Allows everyone and disallows `/api/`.
  - Names GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, Claude-SearchBot, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended and Bingbot with the same rules.
  - Blocks everything on preview deployments.
  - Our data: the live robots.txt matches.
- **`next.config.ts`:** www to apex redirect, legacy redirects, two security headers, and long cache on images. No rewrites. No `proxy.ts` (Next 16's new name for middleware) or `middleware.ts`.
- **`src/app/ClientAnalytics.tsx`:**
  - Vercel Web Analytics, with query strings and hashes stripped.
  - Client-side custom events through `funnelEvent`. Vercel says custom events need a Pro or Enterprise plan ([Vercel](https://vercel.com/docs/analytics/custom-events)), so the project is probably on Pro. I could not confirm the plan through the API.
- **`vercel.json`:** none.
- **Live headers (our data, 5 Dec):**
  - `/blog/ai-implementation-cost-australia` returns `vary: rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch` and `x-vercel-cache: HIT`.
  - Sending `Accept: text/markdown` returns the same HTML.
  - `/llms.txt` returns 404.
- **Live finding (our data):** `/blog/<slug>.md` already returns **200 with the HTML page**, matched to `/blog/[slug]`.
  - Cause: `getPostBySlug` in `src/lib/api.ts` strips a trailing `.md`.
  - The canonical tag points to the clean URL, so it is not harmful today.
  - It does mean any `.md` route must take priority over the page route (section 5.2).

### 4.2 Vercel Web Analytics: does it count bots?

No.
- "Web Analytics doesn't count traffic that comes from automated processes or accounts", judged by user agent ([Vercel docs, 11 Aug 2026](https://vercel.com/docs/analytics), Primary).
- It is also a client-side script, and AI crawlers don't run JavaScript (Vercel/MERJ, cited in our 29 Nov research).
- **Use it only for human AI referrals**, as set up in round 3. It will never show GPTBot or ClaudeBot.

### 4.3 Vercel Firewall: Traffic tab (all plans, last 24 hours)

The project Firewall page has a **Traffic** view. It groups requests by user agent, request path, IP, ASN, JA4 fingerprint and country ([Vercel Firewall Observability, 10 Sep 2026](https://vercel.com/docs/vercel-firewall/firewall-observability), Primary).

- **Time range:** past day by default. Can be narrowed to past hour or live. So it is a daily snapshot, not a 30-day history.
- **Query builder:** filters verified bots by `botName` and `botVerified` on all plans.
- **Bot verification:** Vercel checks IP ranges, reverse DNS and Web Bot Auth signatures. Its verified directory includes GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, Claude-SearchBot, PerplexityBot, Perplexity-User, Googlebot, bingbot and Applebot ([Vercel Bot Management, 10 Sep 2026](https://vercel.com/docs/bot-management), Primary).
- **Unverified traffic** (claimed names and categories such as `agent`) is masked unless the project is a paid "Priority project".
- **AI bots managed ruleset:** off ("Allow") by default. It can be set to Log or Deny.
  - Bot Protection is also off by default. Verified bots skip it.
  - I could not read the project's firewall settings: the Vercel connection was refused firewall access.
  - **Action:** the owner should confirm in the dashboard that "AI bots" is not set to Deny. If it is set to Log, it gives a per-request record of AI bot hits without blocking them.

**How to use it:** once a week, open Firewall, then Traffic, filter the last 24 hours, group by User Agent and then by Request Path, and note GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, Claude-User, ChatGPT-User, PerplexityBot, Perplexity-User, Googlebot, bingbot and Applebot.

### 4.4 Runtime logs (all plans, short retention)

([Vercel Runtime Logs, 28 Aug 2026](https://vercel.com/docs/logs/runtime), Primary)

- **Retention:**

  | Plan | Retention |
  |---|---|
  | Hobby | 1 hour |
  | Pro | 1 day |
  | Pro with Observability Plus | 30 days |

- **User agent:** each log entry's detail panel shows it.
- **Search limits:** free-text search covers only the message and request path. You cannot filter by user agent in the search box.
- **Coverage:** cached static pages appear only partly. Vercel says to use Log Drains for all static requests.
- **Verdict:** fine for spot checks. Not a 30-day record unless we pay for Observability Plus or a drain.

### 4.5 A 30-day record without new subscriptions

Any route we build for agents can count its own requests:
- In a dynamic route handler, read the `user-agent` header.
- Map it to a short bot label (for example `gptbot`, `oai-searchbot`, `claudebot`, `claude-user`, `chatgpt-user`, `perplexitybot`, `other-agent`, `browser`).
- Send a server-side custom event with `track()` from `@vercel/analytics/server`, which Vercel documents for route handlers ([Vercel](https://vercel.com/docs/analytics/custom-events)).
- This keeps the counts in the same Web Analytics dashboard, for as long as that dashboard keeps data.
- Send labels only, never the raw user agent or IP, to match the privacy rule in `funnel-events.ts`.
- **Unconfirmed:** whether Web Analytics' bot filter also drops server-side events. Test it with one curl using a GPTBot user agent before relying on it.
- **Unverified claims:** these counts are claimed user agents. The GEO Lab found 72% of bot-claimed llms.txt requests were spoofed. Cross-check weekly against the Firewall's verified-bot view (4.3). For a strict check, compare the IP against the published lists:
  - OpenAI: `openai.com/gptbot.json`, `searchbot.json`, `chatgpt-user.json` ([OpenAI](https://developers.openai.com/api/docs/bots))
  - Anthropic: `claude.com/crawling/bots.json` ([Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler))
  - Perplexity publishes its own ([Perplexity docs](https://docs.perplexity.ai/guides/bots))
  - Googlebot and bingbot: reverse DNS.
  - Note that we cannot see the client IP in Web Analytics, so the strict check needs runtime logs within their retention window.

The paid alternative is a **Log Drain** to a log store. With Priority projects, drained logs include `botName`, `botCategory` and `botStatus` ([Vercel](https://vercel.com/docs/vercel-firewall/firewall-observability)). That is not needed at our traffic level.

### 4.6 Google Search Console and Bing Webmaster Tools

- **Search Console Crawl Stats** (Settings, then Crawl stats):
  - Breaks down Googlebot requests by response, file type, purpose and Googlebot type ([Google help](https://support.google.com/webmasters/answer/9679690), Primary).
  - Only for root-level properties.
  - If we serve `.md` twins, any Googlebot fetches of them would show up here, since markdown is not one of the named file types.
- **Google-Extended and Applebot-Extended** are robots.txt control tokens, not crawlers. They never appear in logs. Gemini grounding uses Googlebot's fetches ([Google](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers); Vercel's directory describes Google-Extended the same way).
- **Bing Webmaster Tools:**
  - The crawl information report shows bingbot activity.
  - The AI Performance report shows Copilot citations by page (see the 29 Nov research).
  - Bing's AI report is the only first-party place that shows AI citations of our pages.

### 4.7 Weekly bot check (15 minutes)

1. Vercel Firewall, Traffic, last 24 hours: group by User Agent and record counts for the named AI bots. Then filter Request Path to `/blog/` and to `.md`.
2. Vercel Web Analytics, Events: the `agent_md` event (if built), broken down by `bot` and `path`.
3. Search Console Crawl Stats: total requests, and any "other file type" increase.
4. Bing Webmaster Tools AI Performance: cited pages.
5. Log the numbers in the baseline sheet already used for AI referrals.

---

## 5. Recommendation for bajwaa.dev

### 5.1 What to build, and what not to

**Build, as a 30-day test:**
1. A markdown twin at `/blog/<slug>.md` for each **indexable** post. There are 39 of the 41 posts.
   - The two `noindex: true` posts (`ai-call-recording-laws-australia`, `privacy-act-automated-decisions-small-business`) return 404 until they are signed off, so twins never leak unapproved pages.
   - Body: the post's existing markdown file, with a short header block giving title, canonical URL, `date`, `updated`, the `answer` line if present, and one line of attribution with the contact page URL.
   - Response headers: `Content-Type: text/markdown; charset=utf-8`, `Link: <https://bajwaa.dev/blog/<slug>>; rel="canonical"`, and `Vary: Accept`.
2. `<link rel="alternate" type="text/markdown" href="/blog/<slug>.md">` on each indexable post, through Next.js `metadata.alternates.types`. This is the only discovery path the logs show crawlers following.
3. Server-side counting in the route handler (section 4.5).

**Do not build:**
- llms.txt or llms-full.txt (section 3)
- twins for service, city or pricing pages (they are React, not markdown, and converting them adds upkeep for no shown benefit)
- a markdown sitemap
- NLWeb, MCP, `/.well-known` catalogs or AGENTS.md for the website
- user-agent based serving of markdown to crawlers

**Optional, only if the team wants coding agents covered:** `Accept: text/markdown` negotiation on `/blog/:slug` (section 5.4). It helps developers using Claude Code or Cursor, not owners of 5 to 50 person businesses, and the crawler evidence for it is near zero.

### 5.2 Implementation sketch (Next.js 16 App Router)

**Route handler.** File: `src/app/agent-md/blog/[slug]/route.ts`. It is internal and reached only through the rewrite.

```ts
import { getPostBySlug } from "@/lib/api";
import { track } from "@vercel/analytics/server";

export const dynamic = "force-dynamic"; // needed to read the user agent; see 5.3

const BOTS: [RegExp, string][] = [
  [/OAI-SearchBot/i, "oai-searchbot"], [/GPTBot/i, "gptbot"], [/ChatGPT-User/i, "chatgpt-user"],
  [/Claude-SearchBot/i, "claude-searchbot"], [/Claude-User/i, "claude-user"], [/ClaudeBot/i, "claudebot"],
  [/claude-code/i, "claude-code"], [/PerplexityBot/i, "perplexitybot"], [/Perplexity-User/i, "perplexity-user"],
  [/Googlebot/i, "googlebot"], [/bingbot/i, "bingbot"], [/Applebot/i, "applebot"],
];

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || post.noindex) return new Response("Not found", { status: 404 });

  const url = `https://bajwaa.dev/blog/${post.slug}`;
  const head = [
    `# ${post.title}`, "",
    `Source: ${url}`,
    `Published: ${post.date.slice(0, 10)}${post.updated ? `, updated ${post.updated.slice(0, 10)}` : ""}`,
    post.answer ? `\n${post.answer}` : "",
    "", "---", "",
  ].join("\n");
  const body = `${head}${post.content}\n\n---\nBajwaa.dev, AI implementation for Australian businesses: https://bajwaa.dev/contact\n`;

  const ua = request.headers.get("user-agent") ?? "";
  const bot = BOTS.find(([re]) => re.test(ua))?.[1] ?? (/bot|crawl|spider|agent/i.test(ua) ? "other-agent" : "browser");
  const via = (request.headers.get("accept") ?? "").includes("text/markdown") ? "accept" : "md-url";
  try { await track("agent_md", { bot, via, path: `/blog/${post.slug}` }); } catch { /* never block the response */ }

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${url}>; rel="canonical"`,
      Vary: "Accept",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
```

**Rewrite in `next.config.ts`.**
- It must be `beforeFiles` so it beats `/blog/[slug]`, which today accepts `.md` (section 4.1).
- The regex parameter keeps it to valid slugs.
- Test locally that Next's path matcher accepts the escaped dot.

```ts
async rewrites() {
  return {
    beforeFiles: [
      { source: "/blog/:slug([a-z0-9-]+)\\.md", destination: "/agent-md/blog/:slug" },
      // Optional negotiation, section 5.4:
      // { source: "/blog/:slug([a-z0-9-]+)", has: [{ type: "header", key: "accept", value: "(.*)text/markdown(.*)" }], destination: "/agent-md/blog/:slug" },
    ],
  };
},
```

**Alternate link in `generateMetadata`** (`src/app/blog/[slug]/page.tsx`), for indexable posts only:

```ts
alternates: {
  canonical: `https://bajwaa.dev/blog/${post.slug}`,
  languages: { /* unchanged */ },
  ...(post.noindex ? {} : { types: { "text/markdown": `https://bajwaa.dev/blog/${post.slug}.md` } }),
},
```

The same thing could be sent as an HTTP header, `Link: </blog/<slug>.md>; rel="alternate"; type="text/markdown"`, through `headers()` in `next.config.ts`. The `<link>` tag alone is what the log studies show crawlers following, so the HTTP header is optional.

**Tidy-ups:**
- `getPostBySlug` should stop stripping `.md`, so that `/blog/<slug>.md` can never fall through to the HTML page if the rewrite is ever removed.
- Optionally add `Disallow: /agent-md/` to `robots.ts`. The internal path is never linked, so this is belt and braces. Robots rules apply to the URL requested, so `/blog/<slug>.md` stays crawlable.
- A content check in `scripts/check-copy.mjs` already covers the markdown sources, so twins inherit the same copy rules.

### 5.3 Risks and how the sketch handles them

| Risk | Detail | Handling |
|---|---|---|
| Duplicate content | Each post now exists at two URLs. Google's guide says "Reduce duplicate content". | `Link: rel="canonical"` header on every twin, which Vercel's docs recommend for this exact case. Twins only exist for indexable posts. Check Search Console's page indexing report for any `.md` URL listed as indexed; if one appears, add `X-Robots-Tag: noindex` to twins. Not done by default, because it is unconfirmed whether OpenAI's or Anthropic's search crawlers would then drop the twin. |
| Cloaking | Google defines cloaking as showing crawlers different content to mislead users. Twins are public URLs anyone can open and contain the same text. Negotiation serves different bytes at one URL; Google has not ruled on it. Mueller and Canel dislike pages "no user sees". | Twins carry the same body text as the HTML post, with no extra claims, keywords or links. No user-agent based switching. Googlebot gets HTML at the canonical URL. |
| Crawl load | Dries Buytaert saw about 7% more crawler traffic. Canel says Bing crawls both to compare. | Twins are limited to 39 small files. Watch the Firewall and Crawl Stats numbers weekly. |
| Cache mix-ups with `Vary: Accept` | Real case: Ghost served markdown at canonical URLs with `Vary: Accept` only on the markdown response. Cloudflare cached it and showed readers raw markdown (Ghost forum, reported 21 Aug 2026, fixed 25 Aug by stopping negotiation on permalinks). Vercel says its CDN includes `Accept` in the cache key, which lowers the risk on our stack. | The `.md` URL has its own cache key, so twins alone carry no mix-up risk. If negotiation is added (5.4), test both requests with `curl -I` after each deploy and check `content-type` and `x-vercel-cache`. |
| Overwriting Next's `Vary` | Live posts already send `vary: rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch`. Setting `Vary` on HTML pages through `next.config.ts` headers could replace those values. Not tested. | Do not set `Vary` on the HTML page in round 1. If negotiation is added, include Next's values plus `Accept`, and confirm client-side navigation still works. |
| Function cost | `force-dynamic` runs a function per twin request, so the handler can read the user agent. | At our volume this is negligible. If it ever matters, switch to static and rely on Firewall data instead. |
| Spoofed user agents | Counts are claims, not proof. | Verify weekly against the Firewall verified-bot view, as in 4.5. |
| Ahrefs' warning about agent files | Ahrefs advises treating agent files "as code": version control, no instruction-like content. | Twins come from the same reviewed markdown files in git. Never add prompts or instructions to them. |

### 5.4 Optional: `Accept: text/markdown` on the canonical URL

- **How:** uncomment the second rewrite.
- **Benefit:** coding agents (Claude Code, Cursor, OpenCode, Copilot CLI) get markdown at the normal URL.
- **Limits:**
  - It ignores q-values, which Vercel itself warns about. No browser sends `text/markdown`, so in practice only agents match.
  - Vercel's q-value-aware package lists Next.js 14 and 15 support only.
- **Recommendation:** do it only after the twin test passes, and only with the cache checks in 5.3.

### 5.5 How to measure within 30 days

**Baseline (day 0, before deploy).** Record:
- Firewall Traffic, last 24 hours, by user agent: counts for GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, Claude-User, ChatGPT-User, PerplexityBot, Perplexity-User, Googlebot and bingbot
- Search Console Crawl Stats totals
- Bing AI Performance cited pages
- AI referral counts from Web Analytics

**Day 0.**
- Deploy.
- Confirm with curl that `/blog/<slug>.md` returns `text/markdown` with the canonical Link header, and that a noindex post returns 404.
- Send one test request with a fake GPTBot user agent and check that an `agent_md` event appears.

**Weekly (section 4.7).** Record:
- `agent_md` events by `bot` and `via`
- Firewall verified-bot hits on `.md` paths
- `.md` URLs in Search Console's indexing report

**Day 30, decision rules:**
- **Keep** if verified GPTBot, OAI-SearchBot, ClaudeBot or Claude-SearchBot fetched twins of at least several different posts, no `.md` URL got indexed, and HTML crawl and referrals did not fall. Even then, record it as "agents read them", not "this improves citations". No study supports the second claim.
- **Remove** (delete the rewrite, route and alternate link) if verified AI crawlers made no twin fetches, or if `.md` URLs started showing in Google's index or search results.
- **Either way,** write the result to `site_notes` and the baseline sheet. Our own logs then replace other people's studies for this decision.

**What this cannot measure.** Whether twins change citations in ChatGPT, Claude, Perplexity or Google AI features. Citations churn daily (Ahrefs found about 25% of ChatGPT-cited pages were cited again the next day, 29 Nov research). The site is small. Thirty days is too short to separate any effect from noise. The monthly prompt panel from round 3 continues unchanged.

---

## 6. Open questions

- The Vercel plan, and whether the AI bots ruleset is Allow, Log or Deny. The Vercel connection was refused firewall access, so the owner needs to check the dashboard.
- Whether server-side `track()` events are subject to Web Analytics' bot filter. Test before relying on them.
- Whether Next's path matcher accepts `:slug([a-z0-9-]+)\\.md` as written. Test locally.
- No current Cloudflare Radar figure for the share of markdown served to AI bots. The page refused automated fetches.
