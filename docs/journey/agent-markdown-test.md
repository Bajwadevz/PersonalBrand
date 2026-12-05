# Markdown twins for AI agents: 30 day test

- **Start:** 5 December 2026 (day 0 is the deploy that ships this change)
- **Day 30 decision:** 4 January 2027
- **Research:** `docs/journey/research/2026-12-05-agent-markdown-and-bot-analytics.md`, sections 4.5, 4.7 and 5

## What was shipped

1. **Markdown twin per indexable post** at `/blog/<slug>.md`.
   - Handler: `src/app/agent-md/blog/[slug]/route.ts`, reached only through a `beforeFiles` rewrite in `next.config.ts` (`/blog/:slug([a-z0-9-]+)\.md` to `/agent-md/blog/:slug`).
   - Posts with `noindex: true` return 404, so unapproved posts never leak. Today that is `ai-call-recording-laws-australia` and `privacy-act-automated-decisions-small-business`.
   - Body: title, source URL, published and updated dates, the `answer` line if present, then the post's own markdown and one attribution line pointing to `https://bajwaa.dev/contact`. Same text as the HTML post. No prompts, instructions, extra claims or extra links.
   - Headers: `Content-Type: text/markdown; charset=utf-8`, `Link: <https://bajwaa.dev/blog/<slug>>; rel="canonical"`, `Vary: Accept`, `Cache-Control: public, max-age=0, must-revalidate`.
2. **Alternate link** `<link rel="alternate" type="text/markdown" href=".../blog/<slug>.md">` on each indexable post, through `alternates.types` in `src/app/blog/[slug]/page.tsx`.
3. **Server-side counting.** Each twin request sends a Vercel Web Analytics custom event `agent_md` with three labels: `bot` (for example `gptbot`, `oai-searchbot`, `claudebot`, `claude-searchbot`, `claude-user`, `chatgpt-user`, `perplexitybot`, `other-agent`, `browser`), `via` (`md-url` or `accept`) and `path`. The label map is `src/lib/agent-bots.ts`, tested in `src/lib/__tests__/agent-bots.test.ts`. The raw user agent and IP are never put in event data. Counting is wrapped so it can never block the response.
4. **Tidy-ups.**
   - `getPostBySlug` no longer strips `.md`, so `/blog/<slug>.md` returns 404 instead of the HTML page if the rewrite is ever removed.
   - `robots.ts` adds `Disallow: /agent-md/` (the internal path). `/blog/<slug>.md` stays crawlable.

**Not built, on purpose:** llms.txt or llms-full.txt, twins for service, city or pricing pages, a markdown sitemap, `Accept: text/markdown` negotiation on the canonical URL, user-agent based serving of markdown, and any `Vary` header on HTML pages.

## Owner checks before or on day 0

1. **Firewall AI bots ruleset.** Vercel dashboard, project, Firewall, managed rulesets: confirm "AI bots" is **not** set to Deny. Allow is fine. Log is better, because it records each AI bot hit without blocking it.
2. **Are server-side events filtered as bots?** The `track()` call forwards the request headers to Vercel, as the library does by default, and Web Analytics drops traffic it judges to be automated. After deploy, run one request with a fake GPTBot user agent and check whether an `agent_md` event with `bot = gptbot` appears in Web Analytics, Events, within a few minutes:

   ```sh
   curl -s -o /dev/null -w "%{http_code} %{content_type}\n" \
     -A "Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)" \
     https://bajwaa.dev/blog/ai-implementation-cost-australia.md
   ```

   If no event appears, the `agent_md` counts will only show human and unknown clients. Then rely on the Firewall Traffic view (step 1 of the weekly check) for bot counts, and note it in the baseline sheet.
3. **Day 0 curl checks on production:**
   - `/blog/<slug>.md` returns 200, `text/markdown`, and the canonical `Link` header.
   - `/blog/ai-call-recording-laws-australia.md` returns 404.
   - `/blog/<slug>` still returns the HTML page, with its usual `vary` header unchanged.

## Baseline (day 0, before deploy)

Record in the baseline sheet used for AI referrals:
- Firewall Traffic, last 24 hours, by user agent: GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, Claude-User, ChatGPT-User, PerplexityBot, Perplexity-User, Googlebot and bingbot
- Search Console Crawl Stats totals
- Bing AI Performance cited pages
- AI referral counts from Web Analytics

## Weekly check (15 minutes)

Weeks ending 12, 19 and 26 December 2026, and 2 January 2027.

1. Vercel Firewall, Traffic, last 24 hours: group by User Agent and record counts for the named AI bots. Then filter Request Path to `/blog/` and to `.md`.
2. Vercel Web Analytics, Events: the `agent_md` event, broken down by `bot`, `via` and `path`.
3. Search Console Crawl Stats: total requests, and any "other file type" increase. Also check the page indexing report for any `.md` URL listed as indexed.
4. Bing Webmaster Tools AI Performance: cited pages.
5. Log the numbers in the baseline sheet already used for AI referrals.

Counts in `agent_md` are claimed user agents, not proof. Cross-check them against the Firewall verified-bot view each week.

## Day 30 rules (4 January 2027)

- **Keep** if verified GPTBot, OAI-SearchBot, ClaudeBot or Claude-SearchBot fetched twins of at least several different posts, no `.md` URL got indexed, and HTML crawl and referrals did not fall. Even then, record it as "agents read them", not "this improves citations". No study supports the second claim.
- **Remove** if verified AI crawlers made no twin fetches, or if `.md` URLs started showing in Google's index or search results. Removal means deleting the rewrite in `next.config.ts`, the route in `src/app/agent-md/`, the `alternates.types` line in the blog page, the `/agent-md/` robots line and `src/lib/agent-bots.ts` with its test.
- **If a `.md` URL gets indexed before day 30,** add `X-Robots-Tag: noindex` to the twin response and note the date.
- **Either way,** write the result to `site_notes` and the baseline sheet.

**What this cannot measure:** whether twins change citations in ChatGPT, Claude, Perplexity or Google AI features. Thirty days on a small site is too short to separate any effect from noise. The monthly prompt panel continues unchanged.
