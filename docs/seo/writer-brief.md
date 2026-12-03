# Brief for blog writers

You are rewriting bajwaa.dev blog posts so each one serves an Australian small business owner (5 to 50 staff) and earns its place in Google and in AI assistant answers.

## Read before writing
1. `docs/seo/writing-style-guide.md` (the rules; all of them apply)
2. `docs/seo/launch-plan.md` sections 5 and 6 (URL map and your post's angle)
3. The research you can cite, with sources and dates:
   - `docs/seo/research/2026-11-29-au-demand-industries-hvac-model.md` (industries, software, Australian statistics, rules, programs)
   - `docs/seo/research/2026-11-29-au-search-trends-serps-competitors.md` (what Australians search, the 56-question bank, content gaps)
   - `docs/seo/research/2026-11-29-ai-search-offsite-sources.md` (AI search, for context)

## For each post
1. Read the old post. Keep what is genuinely useful (the steps, the workflow logic). Drop US framing, "operators", hype, invented scenarios, unsourced numbers.
2. Rewrite the whole body for an Australian owner, following the angle in launch-plan section 6. Name Australian software (ServiceM8, simPRO, AroFlo, Tradify, Fergus, Xero, MYOB, Cliniko, HubSpot) where it fits. AUD. Australian rules where relevant (Spam Act 2003, Privacy Act, state call-recording laws), linked to the regulator, with "get advice for your situation".
3. Structure (style guide section 6): answer first in the opening two or three sentences; one idea per H2; a worked example in AUD with arithmetic where the topic allows; a short "When this is not worth it" section; `## Questions people ask` with three to five `###` questions and short answers; `## Sources` listing every statistic's link, publisher and date; one closing sentence pointing to the most relevant page.
4. No `#` title line in the body. Start with the first paragraph.
5. Frontmatter: keep `date` exactly as it was. Add `updated: "2026-11-30"`. Set `author: "Shahzaib Bajwa"`. Rewrite `title` (sentence case, under 70 characters), `seoTitle` (47 characters or fewer, no site name), `description` (140 to 155 characters), `keywords`, `tags` (one or two of: Trades, Clinics, CRM, Integrations, Costs, Compliance, Getting started, Tools), `readingTime`.
6. Never change a file name (slug). URLs keep their search history.
7. Internal links: two to five per post, descriptive anchors, only to URLs listed in launch-plan section 5. Blog links use `/blog/<slug>` with slugs that exist in `src/content/posts/` (except merged ones, which redirect).
8. Facts: only use statistics from the research files or from a page you open yourself, with date. Vendor features and prices change, so check the vendor's current page before stating them and link it. If you cannot verify a claim, leave it out. Label US-only data as US data. Never invent a client, a quote, a result or a number.
9. Length: what the topic needs, usually 900 to 1,600 words.

## Prompt posts (round 4, from 4 December 2026)
People now ask Google's AI Mode and AI assistants full questions, about 3 times longer than a normal search (Google, 19 May 2026). Every new post, and every post upgraded from 4 December, owns one such question.

1. **Own one prompt.** Pick it from `docs/seo/pipeline/prompt-bank.md`. Write it in a situation-shaped form, the way an owner would ask it ("I run a 12-person plumbing business and miss calls on the tools, what can I automate and what does it cost?"). Check in the bank that no other page already owns it.
2. **Frontmatter adds two fields:**
   - `prompt`: the question the post owns, in plain words, under 140 characters.
   - `answer`: the short answer shown in a box at the top of the post. 2 or 3 sentences, under 70 words, a direct answer with the key figure in A$ where one exists. It must say the same thing as the opening paragraph, not something new.
3. **Sections that stand alone.** Each H2 answers a likely follow-up question on its own (cost, setup time, tools, risks, when it is not worth it), so an AI answer can quote one section without the rest. Use a question as the H2 where it reads naturally; keep sentence case.
4. **Tables for comparisons and costs.** Prices, options and on-costs go in a markdown table, with the source under it.
5. **Prices in the body, in A$.** Small businesses are rarely named in AI pricing answers; a clear price range is one of the few things that changes that. Use our fixed prices from the style guide and vendor prices only from a page opened that day, with the date.
6. **No word-count target for answers.** Write the clearest specific answer. The "40 to 60 words" rule has no evidence behind it.
7. **Dates.** `updated` is the day the post really changed. Never bump a date without a real change.

## Merges
If your batch includes a merge, fold anything useful from the old post into the surviving post, then delete the old file with `git rm`. A redirect is already set up.

## Checks before you finish
- `node scripts/check-copy.mjs <your files>` if the script exists. Otherwise: `grep -n "—\|–" <files>` must print nothing, and check the banned list in style guide section 5 by hand.
- Every internal link target exists (`ls src/content/posts/<slug>.md` or it is in the URL map).
- Do not edit any file outside your batch. Do not commit, push, run the dev server or build.

## Report back (under 250 words)
Posts done, merges done, any claim you removed because you could not verify it, links to pages in the URL map you relied on, and anything you were unsure about.
