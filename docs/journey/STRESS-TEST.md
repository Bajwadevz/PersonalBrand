# Journey stress test (5 December 2026, local production build)

Figma and Miro are not connected in this session and the Claude whiteboard service did not respond, so the journey map is below and the stress test was run in a real browser against a local production build (desktop 800px and phone 375px).

## Journey map

```mermaid
flowchart LR
  A[Search, AI answer or referral] --> B{Lands on}
  B --> H[Homepage]
  B --> P[Blog post]
  B --> T[Trade, solution or city page]
  B --> R[Pricing or how it works]
  H & P & T & R --> C[Book a free 20-minute call: /contact#book]
  T & P --> CB[Ask us to call you: call-back form]
  P & T & R --> N[Not ready: calculator or audit checklist]
  N --> C
  C --> RR[Request received: who replies, when, how to prepare]
  CB --> RR
  RR --> O[Owner replies within one business day]
  O --> Call[Free 20-minute call] --> Audit[AI Operations Audit, A$1,000] --> Build[Build, from A$3,500] --> Support[Support, optional, from A$490 a month]
```

## Personas and results

| Persona | Start | Path | Clicks to a next step | Result |
| --- | --- | --- | --- | --- |
| Tradie on a phone | `/ai-implementation-perth` | Header or hero button, then the form | 1 | Pass. Header button wrapped onto two lines at 375px; fixed with a short visible label "Book a free call" (accessible name stays the full label). |
| Clinic manager reading a guide | `/blog/ai-implementation-cost-australia` | End of post: call, call-back, then "Not ready to talk yet?" | 1 | Pass |
| Comparer | `/pricing` | Four steps with prices, then the button | 1 | Pass |
| Ready to book | `/contact#book` | Any time this week, name, email, task, consent, send | 4 fields | Pass. Confirmation names Shahzaib, the reply target and how to prepare. |
| Not ready | `/how-it-works` | "Not ready to talk yet?" added before the close (it had none) | 1 | Pass after fix |
| Agent or crawler | `/blog/<slug>.md` | Markdown twin, canonical header, noindex posts 404 | n/a | Pass |

## Checks on the homepage server HTML (GPTBot user agent)

One H1; title "AI automation agency for Australian businesses | bajwaa.dev"; meta description 152 characters; every link in the SEO checklist present with its anchor text; prices visible (A$1,000, A$3,500, A$490 a month); organisation sentence visible in the footer; every button carries a placement label.

## Found and fixed during the test

- Header button wrapping on phones (fixed).
- `/how-it-works` had no "not ready" step (added).
- Pinned stages looked overlapped in a screenshot; confirmed it was the 0.6 second crossfade, and each stage card (279px) fits its 380px box.

## Found, not fixed (owner decision)

- With no environment variables set, the lead form falls back to a hard-coded Formspree form ID (`src/lib/lead-intake.ts`), so local test submissions reach the live inbox. One test request ("Test Persona", test@example.com) was sent on 5 December during this test. Production may rely on that fallback, so it was left alone. If Vercel sets `LEAD_FORMSPREE_ID`, the fallback can be removed so local builds never send.
- Returning-visitor notice (phase 2) not built.

## Product manager review (5 December 2026)

First verdict: HOLD. Blocker: the "not ready yet" step was missing on the homepage, /about, /ai-implementation, /ai-operations-audit, /work, case studies and the city pages.

Fixed before release:
- `Closing` (the end band on every page) now carries one line: "Not ready to talk yet?" with the audit checklist and the missed-call calculator, tracked by placement. Pages that already show the full block (topic pages, blog posts, /how-it-works, /contact) turn it off.
- "About five business days" written the same way in three places; Gantt row renamed "Free call".

Re-checked on the final local build: every journey page returns 200 and shows a next step plus a not-ready step (the /blog index keeps its own call block); homepage has one H1 and every checklist link; markdown twin 200, noindex twin 404.

Left for the owner (should fix, not blockers):
- Five-second gaps: closed 6 December. Every page hero built on `PageHero` (city, industry, solution, integration, pricing, audit, /ai-implementation, /how-it-works) now shows "For Australian businesses with 5 to 50 staff, delivered remotely." plus the starting prices under the button; /contact shows the audience line (its prices sit just below).
- `src/app/privacy/page.tsx` still says "discovery form" and "discovery links" (privacy notice is the owner's to review).
- `robots.ts` gained `Disallow: /agent-md/` (internal path only; the public `.md` URLs stay crawlable).
- Home FAQ heading "Before you book." does not contain the word "questions".
