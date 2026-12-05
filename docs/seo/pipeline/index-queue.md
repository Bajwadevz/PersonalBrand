# Google indexing queue

The daily indexing task works through this list from the top. For each URL: curl must return 200; inspect it in Search Console; if it says "URL is on Google" and was crawled after the date in the Added column, mark it indexed without requesting; otherwise request indexing. Stop at "Quota exceeded". Move finished rows to Done with the date and result.

## Waiting

| URL | Added | Why |
| --- | --- | --- |
| https://bajwaa.dev/blog/is-ai-worth-it-small-trades-business-australia | 2026-12-03 | Round 4 new post (panel prompt 19) |
| https://bajwaa.dev/blog/servicem8-ai-receptionist-options | 2026-12-03 | Round 4 new post (panel prompt 9) |
| https://bajwaa.dev/solutions/missed-call-text-back | 2026-12-03 | Round 4 new page (panel prompt 20) |
| https://bajwaa.dev/solutions/lead-follow-up | 2026-12-03 | Round 4 new page (panel prompt 23) |
| https://bajwaa.dev/integrations/n8n | 2026-12-03 | Round 4: price section added (panel prompt 17) |
| https://bajwaa.dev/ai-operations-audit | 2026-12-03 | Round 4: "What the audit includes" list (panel prompt 18) |
| https://bajwaa.dev/ | 2026-12-05 | Journey round: homepage rebuilt as one story |
| https://bajwaa.dev/pricing | 2026-12-05 | Journey round: step names and prices aligned |
| https://bajwaa.dev/how-it-works | 2026-12-05 | Journey round: step names, timings, not-ready step |
| https://bajwaa.dev/contact | 2026-12-05 | Journey round: one call label, new title and description |

The cost guide and the receptionist comparison (also upgraded in round 4) are in the one-off 5 December batch.

## Done

| URL | Date | Result |
| --- | --- | --- |
