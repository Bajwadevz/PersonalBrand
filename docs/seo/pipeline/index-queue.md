# Google indexing queue

The daily indexing task works through this list from the top. For each URL: curl must return 200; inspect it in Search Console; if it says "URL is on Google" and was crawled after the date in the Added column, mark it indexed without requesting; otherwise request indexing. Stop at "Quota exceeded". Move finished rows to Done with the date and result.

## Waiting

| URL | Added | Why |
| --- | --- | --- |

## Done

| URL | Date | Result |
| --- | --- | --- |
