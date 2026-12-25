# Prompt content pipeline: brief

Every scheduled run reads this file first. Change it here to change every future run.

## How the pipeline runs (as of 22 December 2026)
- **Cloud writer** (Claude Managed Agents, deployment in `~/Documents/BajwaDev/managed-agents`): runs Monday to Thursday at 13:20 PKT. It reads this brief, picks the work, researches, writes, fact checks and runs the gates in its own container. It cannot push to GitHub, so it leaves a git bundle (`run.bundle`) and `PUBLISH.json` (gates result, URLs, summary) in its session outputs.
- **Mac relay** (`managed-agents/deploy/relay.sh`): runs Monday to Thursday at 14:15 PKT. It downloads the newest run's bundle, rebases it onto `origin/agency-australia` and pushes `agency-australia`. Only when `PUBLISH.json` says the gates passed does it also push `main` (which deploys production) and run IndexNow for the new and changed URLs. It never force-pushes, and a run it has already handled is skipped.
- **Monday task** (on the Mac): measures first, then feeds the prompt bank. It reads Search Console (including the Generative AI report), Bing Webmaster Tools and the AEO tracker, adds new prompts with demand data, and marks pages weak when they lose citations or sit at positions 8 to 30.
- **Daily indexing task**: works through `index-queue.md`.

## What the pipeline is for
bajwaa.dev is Shahzaib Bajwa's remote AI implementation and automation service for Australian small businesses (trades, home services, clinics, builders; 5 to 50 staff). People now ask Google's AI Mode and AI assistants full questions, about 3 times longer than a normal search (Google, 19 May 2026). Each run the pipeline finds the real questions owners ask, makes sure each one has exactly one page on the site that answers it well, and gets that page indexed.

There is no Google algorithm update that rewards long queries as such. The change is in how people search. Write for the question, not for a keyword.

## Offer (zero-based rethink, 25 December 2026)
The site leads with one offer: Team AI Setup, Claude set up for a small Australian team with three workflows and staff training (`docs/journey/GLOSSARY.md`, `offer-reset/DECISION-2.md`).
- When choosing work, prefer prompts about using Claude and AI at work, AI for small business, AI training for staff, AI policy for small teams and "which AI tool" comparisons. Australian keyword data (Nov 2026) shows these growing fastest. Automation topics stay eligible but rank lower.
- A post in those areas links once to `/how-it-works` or `/community`, and never invents a result.
- Claude may be named as a tool. Never imply a partnership, never quote a Claude price without opening Anthropic's page in the run, and never say data stays in Australia.
- Do not add city or industry pages (scaled-content risk, AEO plan of 22 December).

## Files
- `docs/seo/pipeline/prompt-bank.md`: every tracked prompt, its intent, source, owner page and status. The run updates it.
- `docs/seo/pipeline/LOG.md`: one block per run, newest last.
- `docs/seo/pipeline/index-queue.md`: URLs waiting for a Google indexing request. The daily indexing task works through it.
- `docs/seo/writer-brief.md` and `docs/seo/writing-style-guide.md`: how to write. All rules apply.
- `docs/journey/GLOSSARY.md`: the one name for each step, price format and button label. `check:copy` fails on retired names.
- `docs/seo/round-3-plan.md`: earlier decisions, the round 4 backlog and its months.
- Repo: `/Users/shahzaibbajwa/Documents/BajwaDev/Personal Brand/PersonalBrand`, branch `agency-australia`. Pushing `main` deploys production on Vercel.

## Hard rules (never break)
1. Never invent a client, result, quote, number or story. Every statistic, price and vendor feature comes from a page opened in this run and is listed under `## Sources` with publisher and date. If it cannot be verified, leave it out.
2. Our prices only as fixed. Core offer (Team AI Setup): free 20-minute call, setup A$3,500 fixed with the first 30 days included, then an optional A$490 a month. Other work: AI Operations Audit A$1,000, builds from A$3,500 depending on systems, support from A$490 a month. No other prices of ours. Never promise hours saved, jobs won or revenue.
3. Remote delivery only. Never claim an office, a local team, an address, a phone number or an ABN.
4. Never mention Bayzat or Shahzaib's employer. No LinkedIn items of any kind. No Google Business Profile.
5. No fake reviews, no Reddit or forum posting, no paid placements, no llms.txt.
6. Never use the word "anonymised". Spell the name Shahzaib.
7. No em or en dashes, no spaced hyphens, none of the banned phrases in the style guide. Australian English, A$.
8. Legal and regulatory topics (privacy, call recording, Spam Act detail, tax) are published with `noindex: true` and listed in the run report for Shahzaib to sign off. The two existing legal guides stay noindex until he signs them off in writing.
9. Never change an existing slug. Never bump `updated` without a real change.
10. At most 2 new pages and 2 upgrades per run.

## What Google says not to do (Google Search Central, checked 22 December 2026)
AI Overviews and AI Mode use normal Search ranking. There is no separate "AEO" trick. Source: `~/Documents/BajwaDev/research/aeo-2026-12/01-google-sources.md`.
- No llms.txt and no AI-only markup. Google Search does not use them.
- Do not split pages into small chunks for AI. Google says there is no ideal page length.
- Do not write just for generative AI search, and do not chase long-tail variants of the same question.
- Do not bump a date unless the content really changed.
- Do not mass-produce templated pages, city pages included. That is scaled content abuse. Deepen or merge the existing city and industry pages before adding any new one.
- Do not try to manipulate AI answers. Google's spam policy covers it.
- Do not mark up content readers cannot see, and add no self-serving review markup. Structured data must match the visible page.
- Do not use `nosnippet`, a restrictive `max-snippet` or `noindex` on pages we want cited (rule 8 legal pages excepted).

## Steps for each run
1. **Read** this brief, the writer brief, the style guide, the last 4 blocks of LOG.md and the prompt bank.
2. **Refresh the prompt bank** (researcher subagent):
   - Search Console through Claude in Chrome (profile shahzebahmed1000@gmail.com; select_browser in the same message as every browser action; read only): last 28 days, queries with 6 or more words (regex `^(\S+\s+){5,}\S+$`), all countries and Australia.
   - Bing Webmaster Tools, if signed in: Search Performance and AI Performance grounding queries.
   - 6 to 10 live web searches for People Also Ask style and forum questions in the clusters with the fewest owned prompts.
   - Add new prompts with ID, intent, cluster, source, owner page (or none), status, publish month. Mark any prompt where two of our pages compete.
3. **Pick the work:**
   - 2 new pages: prompts with status "none", Decide or Do intent first, then this month's or next month's publish month, then Search Console impressions.
   - 2 upgrades: prompts with status "weak", or owned pages with Australian impressions at positions 8 to 30, or pages whose facts are older than 90 days.
   - Skip anything that needs Shahzaib's input (his own data, a survey, a sign-off) and list it in the report.
4. **Research** (researcher subagent): open every source used, record URL, publisher and date.
5. **Write** (writer subagent per page, separate files): follow the writer brief including the "Prompt posts" section: `prompt` and `answer` frontmatter, answer first, sections that stand alone, tables for costs and comparisons, A$ prices in the body, a "When this is not worth it" section, `## Questions people ask`, `## Sources`, 2 to 5 internal links to pages that exist. New pages owning a solution, industry or integration prompt go in `src/content/pages/*.ts` following the existing entries; everything else is a post in `src/content/posts/`.
6. **Fact check** (separate subagent, did not write the page): open every source again, confirm every figure matches, remove anything that does not. Check the style guide rules.
7. **Gates** (all must pass, else stop before main):
   - `npm run check:copy`, `npm run lint`, `npx tsx --test src/lib/__tests__/*.test.ts`, `npm run build`.
   - `grep -rnP "\x{2014}|\x{2013}" src/content docs/seo/pipeline` prints nothing (em and en dashes, written as code points so this file passes its own check).
   - The fact checker found no unsupported claim left in.
   - Each new prompt is owned by exactly one page in the bank.
8. **Publish:** commit on `agency-australia` (message ending with the line "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"). In the cloud writer, write the bundle and `PUBLISH.json` and stop; the Mac relay pushes `agency-australia`, and `main` only when the gates passed. A run on the Mac pushes `agency-australia`, then merges into `main` and pushes, then waits for the deploy (Vercel connector or curl), confirms each new and changed URL returns 200 on https://bajwaa.dev, runs `npm run indexnow` and adds the URLs to `index-queue.md`. If any gate failed: push `agency-australia` only and explain in the report.
9. **Log** a block in LOG.md: date, prompts added to the bank, pages published or upgraded (URL and prompt), gates, anything held for Shahzaib.
10. **Report** in under 150 words.

## How to judge a page
- Would an owner who typed the prompt get their answer in the first 3 sentences?
- Could an AI answer quote one section on its own and be correct?
- Is there a price or cost range in A$, with its source?
- Is there anything that could not be checked? Remove it.
- Does it read like a person who has built these systems, not like marketing?
