# Prompt content pipeline log

One block per run, newest last. Format:

## YYYY-MM-DD (run type)
- Prompt bank: rows added, total rows, owned / weak / none
- Published: URL, prompt
- Upgraded: URL, what changed
- Gates: pass or the one that failed
- Held for Shahzaib: item and why

## 2026-12-03 (round 4 launch, run by hand)
- Pipeline set up: BRIEF.md, prompt-bank.md, index-queue.md; writer brief gained a "Prompt posts" section; posts gained `prompt` and `answer` fields with a Short answer box and an author box.
- Prompt bank: 118 rows (57 owned, 42 weak, 19 none after the new pages). Search Console and Bing query pull in research/2026-12-03-gsc-bing-queries.md. Reddit could not be searched (search tool blocks it).
- Published (commit dae79e6, deployed 3 Dec): /blog/is-ai-worth-it-small-trades-business-australia (P076), /blog/servicem8-ai-receptionist-options (P021), /solutions/missed-call-text-back (P003), /solutions/lead-follow-up (P030, P033).
- Upgraded: cost guide (cost table by automation type), receptionist comparison (full cost of a receptionist table), /integrations/n8n (prices), /ai-operations-audit ("What the audit includes"), short answers on 35 posts.
- Gates: check:copy, lint, 19 tests, build all passed; two independent fact checks changed 22 claims in total. Sitemap 79 to 83 URLs; IndexNow 200.
- Held for Shahzaib: Vercel API says Web Analytics is not enabled for the project although the live site loads the script; check the Analytics tab. Legal posts still noindex.
- Scheduled: bajwaa-weekly-prompt-content (Mondays 11:00, first run held on the branch), bajwaa-gsc-indexing-daily (weekdays 14:30 from 7 Dec), bajwaa-seo-monthly-check (20th, from January).

## 2026-12-19 (cloud daily run, published by hand 20 Dec)
- Written by the cloud managed agent on 19 Dec; its git push failed with HTTP 403 (the GitHub token lacks Contents write), so nothing went live from the cloud.
- Published 20 Dec from the recovered page: /blog/automate-google-review-requests (P034, now owned).
- Edits before publish: Word of Mouth Pro price shown as A$1,290 (re-checked live 20 Dec: "$1290 /year inc GST", 50 SMS credits a month, ServiceM8 shown as synced); worked example now compares ServiceM8's built-in feature with Word of Mouth Pro in A$ instead of NiceJob in US$; one line added that the rules section is general information, not legal advice. Shipped indexed (tools page with a short rules summary, not a legal topic).
- Gates: check:copy, lint, build run before push.
- Held for Shahzaib: regenerate the cloud agents' GitHub token with Contents read and write on Bajwadevz/PersonalBrand, or the cloud runs keep failing at push.
