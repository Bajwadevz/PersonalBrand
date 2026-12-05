# Weekly prompt content pipeline: brief

Every scheduled run reads this file first. Change it here to change every future run.

## What the pipeline is for
bajwaa.dev is Shahzaib Bajwa's remote AI implementation and automation service for Australian small businesses (trades, home services, clinics, builders; 5 to 50 staff). People now ask Google's AI Mode and AI assistants full questions, about 3 times longer than a normal search (Google, 19 May 2026). Each week the pipeline finds the real questions owners ask, makes sure each one has exactly one page on the site that answers it well, and gets that page indexed.

There is no Google algorithm update that rewards long queries as such. The change is in how people search. Write for the question, not for a keyword.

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
2. Our prices only as fixed: free 20-minute call, AI Operations Audit A$1,000, builds from A$3,500 depending on systems, support from A$490 a month. No other prices of ours.
3. Remote delivery only. Never claim an office, a local team, an address, a phone number or an ABN.
4. Never mention Bayzat or Shahzaib's employer. No LinkedIn items of any kind. No Google Business Profile.
5. No fake reviews, no Reddit or forum posting, no paid placements, no llms.txt.
6. Never use the word "anonymised". Spell the name Shahzaib.
7. No em or en dashes, no spaced hyphens, none of the banned phrases in the style guide. Australian English, A$.
8. Legal and regulatory topics (privacy, call recording, Spam Act detail, tax) are published with `noindex: true` and listed in the run report for Shahzaib to sign off. The two existing legal guides stay noindex until he signs them off in writing.
9. Never change an existing slug. Never bump `updated` without a real change.
10. At most 2 new pages and 2 upgrades per run.

## Steps for each weekly run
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
8. **Publish:** commit on `agency-australia` (message ending with the line "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"), push it, then merge into `main` and push. Wait for the deploy (Vercel connector or curl), confirm each new and changed URL returns 200 on https://bajwaa.dev, run `npm run indexnow`, add the URLs to `index-queue.md`. If any gate failed: push `agency-australia` only and explain in the report.
9. **Log** a block in LOG.md: date, prompts added to the bank, pages published or upgraded (URL and prompt), gates, anything held for Shahzaib.
10. **Report** in under 150 words.

## How to judge a page
- Would an owner who typed the prompt get their answer in the first 3 sentences?
- Could an AI answer quote one section on its own and be correct?
- Is there a price or cost range in A$, with its source?
- Is there anything that could not be checked? Remove it.
- Does it read like a person who has built these systems, not like marketing?
