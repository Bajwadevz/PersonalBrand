# bajwaa.dev writing style guide

Everything published on bajwaa.dev follows this guide: pages, blog posts, case studies, tools, metadata. Writers and editors read it before touching copy. `npm run check:copy` enforces the mechanical rules.

## 1. Who we write for

An Australian business owner or manager with roughly 5 to 50 staff. Most are in trades and home services (air conditioning, plumbing, electrical, builders), clinics, or professional services. They read on a phone between jobs. They know their business well and know little about AI. They have been sold to before and distrust hype.

Write the way a competent tradesperson explains a job to a customer: what the problem is, what we would do, what it costs, what could go wrong.

## 2. Voice

- Plain words. "Use", never "utilise". "Help", never "empower". "Set up", never "architect".
- Specific over general. Name the software (ServiceM8, simPRO, AroFlo, Tradify, Fergus, Xero, MYOB, Cliniko, HubSpot). Give the dollar figure in AUD. Show the arithmetic.
- "We" is bajwaa.dev. "You" is the reader. Never "operators", "founders", "elite teams" or "savvy businesses".
- Honest about limits. Every substantial piece says when the thing is not worth doing, or where a cheaper built-in feature does the job.
- Calm. No urgency, no fear, no exclamation marks, no emoji.

## 3. Australian English

- Spelling: organise, optimise, prioritise, customise, analyse, colour, centre, behaviour, labour, licence (noun), license (verb), enquiry (a customer enquiry), program, judgement.
- Words: mobile (not cell), SMS or text, tradie is fine in moderation, air conditioning or air con (HVAC only where the search term matters), bookkeeper, super, GST, ute, fortnight.
- Money: `A$3,500`. Monthly amounts as `A$490 a month`. Never USD unless quoting a vendor's price list, and then say "US$".
- Dates: 30 November 2026. Times: 5pm AWST.
- Australian tools and rules first. If a post mentions Housecall Pro or Jobber, it should be because Australians use it, which they mostly do not. Default to ServiceM8, simPRO, AroFlo, Tradify, Fergus.

## 4. Punctuation rules (hard, linted)

- **No em dashes and no en dashes anywhere.** That means the characters `U+2014` and `U+2013`. Also no spaced hyphen used as a dash (`word - word`).
  - A break in thought becomes a full stop, a comma, a colon, or brackets.
  - A range becomes "to": `5 to 50 staff`, `A$3,500 to A$8,000`, `9am to 5pm`.
  - A paired name becomes plain words: `HubSpot and Xero integration`, not a dash between them.
- Hyphens inside compound words are fine: done-for-you, fixed-price, after-hours, follow-up.
- No ellipses for effect. No semicolons where two sentences would do.
- Sentence case for every heading and title. `How much does AI automation cost in Australia?` not `How Much Does AI Automation Cost In Australia?`

## 5. Patterns that read as machine-written (banned)

Words and phrases: leverage (as a verb), unlock, seamless, seamlessly, robust, game-changing, game changer, cutting-edge, revolutionise, supercharge, streamline, empower, elevate, harness, delve, landscape, realm, tapestry, testament, navigate (figurative), journey (figurative), ecosystem (figurative), holistic, synergy, utilise, architecting, in today's world, fast-paced, ever-evolving, it's worth noting, importantly, crucially, the truth is, here's the thing, let's dive in, dive deep, imagine if, picture this, whether you're X or Y, at the end of the day, in conclusion, the bottom line, ultimate guide, complete guide, 10x, next level, secret, hack.

Shapes:
- "It's not X. It's Y." and "This isn't about X, it's about Y." Say the thing directly.
- A rhetorical question as a section opener ("So what does this mean for you?").
- Three-part lists used for rhythm ("fast, simple and reliable"). List three things only when there are three things.
- A dramatic one-line paragraph after a long one.
- A colon reveal ("The result: chaos.").
- Openers that announce the article ("In this guide we will cover"). Closers that restate it ("In short", "To sum up").
- Every bullet starting with a bold phrase and a colon. Use it only for genuine definition lists.
- Stacked hedges ("can potentially help to").
- Invented scenarios with fake names ("Meet Sarah, a plumber from Perth").
- Statistics with no source, round numbers that look made up, "studies show".

If a sentence could appear on any agency's website, cut it or make it specific.

## 6. Structure of a blog post

1. **Answer first.** The opening two or three sentences answer the title's question with a specific fact, number or recommendation. No scene setting.
2. **Body.** One idea per section. H2s are plain statements or the actual question a buyer asks. Use a table when comparing options or costs.
3. **A worked example** with real numbers and the arithmetic shown, in AUD.
4. **When this is not worth doing.** A short honest section.
5. **Questions people ask.** Three to five real questions with two-to-four sentence answers. Draw from the question bank in `docs/seo/research/2026-11-29-au-search-trends-serps-competitors.md`.
6. **Sources.** A list of links with publisher and date for every statistic used.
7. **One next step.** One sentence linking to the free 20-minute call or the most relevant service page. The page template already adds a call-to-action panel, so do not write a sales pitch.

Length: as long as the topic needs, usually 900 to 1,600 words. No padding.

Do not put the title in the body as a `#` heading. The template prints the title from frontmatter. Start the body with the first paragraph.

## 7. Facts and claims

- Every statistic carries a source link and a date. Australian sources first. If the only data is from the United States, say "US data" in the sentence.
- Never invent a number, a client, a quote or a result. If you cannot source it, leave it out.
- Client results are only what the client reported. Worked examples are labelled as worked examples with their assumptions listed.
- No guarantees of savings, rankings, leads or timelines.
- bajwaa.dev delivers remotely across Australia. Never say or imply a Perth office, a local team or on-site visits.
- Prices: free 20-minute call, AI Operations Audit A$1,000, implementation from A$3,500, support from A$490 a month.
- Legal topics (privacy, call recording, spam): describe the rule, link the regulator or the legislation, and tell the reader to get advice for their situation. We are not lawyers.
- Vendor features change. Before describing what ServiceM8, simPRO, Xero, HubSpot, Cliniko, Make, n8n or Zapier can do, check the vendor's current page and link it.

## 8. Frontmatter for posts

```yaml
---
title: "Sentence case title, under 70 characters"
seoTitle: "Under 47 characters, the site adds its name"
date: "keep the original publish date"
updated: "2026-11-30"
description: "140 to 155 characters. Says what the reader gets. No hype."
keywords: "three to six real search phrases, comma separated"
tags: ["One or two of: Trades, Clinics, CRM, Integrations, Costs, Compliance, Getting started, Tools"]
readingTime: "7 min read"
author: "Shahzaib Bajwa"
---
```

## 9. Internal links

Link where it helps the reader, with descriptive anchor text. Two to five internal links per post. Only link to URLs in the list in `docs/seo/launch-plan.md` (section "URL map").

## 10. Before you hand in

- Run `npm run check:copy`. It must pass.
- Read the piece aloud. Anything you would not say to a customer across a counter gets rewritten.
- Check every number against its source.
- Check every internal link is in the URL map.
