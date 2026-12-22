# Google indexing queue

The daily indexing task works through this list from the top. For each URL: curl must return 200; inspect it in Search Console; if it says "URL is on Google" and was crawled after the date in the Added column, mark it indexed without requesting; otherwise request indexing. Stop at "Quota exceeded". Move finished rows to Done with the date and result.

## Waiting

| URL | Added | Why |
| --- | --- | --- |
| https://bajwaa.dev/blog/hipages-leads-follow-up | 2026-12-22 | cloud SEO run |
| https://bajwaa.dev/blog/automate-google-review-requests | 2026-12-20 | new post (P034) |
| https://bajwaa.dev/blog/christmas-january-call-cover-australia | 2026-12-20 | round 3 new page; no result recorded since 3 Dec (seasonal, do first) |
| https://bajwaa.dev/integrations/myob | 2026-12-20 | round 3 new page; no result recorded since 3 Dec |
| https://bajwaa.dev/blog/xero-jax-explained | 2026-12-20 | round 3 new page; no result recorded since 3 Dec |
| https://bajwaa.dev/blog/quote-follow-up-automation-tradies | 2026-12-20 | round 3 new page; no result recorded since 3 Dec |
| https://bajwaa.dev/integrations/simpro | 2026-12-20 | round 3 new page; no result recorded since 3 Dec |
| https://bajwaa.dev/integrations/cliniko | 2026-12-20 | round 3 new page; no result recorded since 3 Dec |
| https://bajwaa.dev/ai-implementation-brisbane | 2026-12-20 | round 3 new page; no result recorded since 3 Dec |
| https://bajwaa.dev/ai-implementation-adelaide | 2026-12-20 | round 3 new page; no result recorded since 3 Dec |

The cost guide and the receptionist comparison (also upgraded in round 4) are in the one-off 5 December batch.

## Done

| URL | Date | Result |
| --- | --- | --- |
| https://bajwaa.dev/blog/ai-implementation-cost-australia | 2026-12-15 | Indexing requested (carried from batch 5; last crawl 5 Dec) |
| https://bajwaa.dev/industries/builders | 2026-12-15 | Indexing requested (carried from batch 5; last crawl 3 Dec) |
| https://bajwaa.dev/integrations/servicem8 | 2026-12-15 | Indexing requested (carried from batch 5; last crawl 30 Nov) |
| https://bajwaa.dev/ai-implementation | 2026-12-15 | Indexed, not requested (carried from batch 5; last crawl 10 Dec) |
| https://bajwaa.dev/about | 2026-12-15 | Indexing requested (carried from batch 5; last crawl 29 Nov) |
| https://bajwaa.dev/blog/is-ai-worth-it-small-trades-business-australia | 2026-12-15 | Indexed, not requested (last crawl 14 Dec) |
| https://bajwaa.dev/blog/servicem8-ai-receptionist-options | 2026-12-15 | Indexed, not requested (last crawl 14 Dec) |
| https://bajwaa.dev/solutions/missed-call-text-back | 2026-12-15 | Indexed, not requested (last crawl 13 Dec) |
| https://bajwaa.dev/solutions/lead-follow-up | 2026-12-15 | Indexing requested (not on Google: Discovered, currently not indexed) |
| https://bajwaa.dev/integrations/n8n | 2026-12-15 | Indexing requested (last crawl 3 Dec 4:09 AM) |
| https://bajwaa.dev/ai-operations-audit | 2026-12-15 | Indexed, not requested (last crawl 10 Dec) |
| https://bajwaa.dev/ | 2026-12-15 | Indexed, not requested (last crawl 13 Dec) |
| https://bajwaa.dev/pricing | 2026-12-15 | Indexing requested (last crawl 5 Dec, same day as Added) |
| https://bajwaa.dev/how-it-works | 2026-12-15 | Indexed, not requested (last crawl 11 Dec) |
| https://bajwaa.dev/contact | 2026-12-15 | Indexed, not requested (last crawl 11 Dec; also on the batch 5 carry list) |
