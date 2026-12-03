---
title: "Build or buy: when a small team should make its own AI tool"
seoTitle: "Build or buy an internal AI tool"
date: "2026-03-13"
updated: "2026-11-30"
description: "When a small Australian business should build its own AI tool, when to buy one, how to keep it simple and secure, and a five-year cost comparison in AUD."
prompt: "Should my small business build its own AI tool or pay for one off the shelf?"
answer: "Buy first, because an AI feature in your existing software or a mainstream product is almost always cheaper and safer for a small team. Build only when the task is specific to how you work, connects systems no product joins up and happens often enough to repay the build and upkeep. Even then, keep it to a workflow in one automation platform rather than a custom app."
keywords: "building internal ai tools, build vs buy ai tool, internal ai tools small business, custom ai tool cost australia"
tags: ["Tools", "Costs"]
readingTime: "8 min read"
author: "Shahzaib Bajwa"
---

Buy first. If an AI feature in your job software, accounting system or Microsoft 365 or Google Workspace does the job, or a mainstream product covers it for a monthly fee, that is almost always cheaper and safer for a small team than building. Build only when the task is specific to how your business works, connects systems that no product joins up, and happens often enough to repay the build and the upkeep. When you do build, keep it to a workflow in one automation platform rather than a custom app.

## What counts as an internal AI tool

An internal tool is something your staff use, not your customers. In a small business it is usually one of these:

- A weekly report that pulls figures from Xero and your job software and writes a short summary.
- A workflow that reads incoming emails and creates draft jobs in ServiceM8, simPRO or AroFlo.
- A handover summary written from technician notes.
- An assistant that answers staff questions from your procedures and price guides.
- A tool that turns a site visit's notes and photos into a draft quote for a person to finish.

Most of these need no app or screen at all. They run on a trigger and put the result where people already work: an inbox, a Teams or Slack channel, a note on the job.

## Check what you already pay for

Before building anything, look at what is built in. Many vendors have added AI features over the last two years. ServiceM8, for example, has a Phone Agent and an Office Agent, with Office Agent Standard listed on its paid plans when we checked in November 2026 (see its [pricing page](https://www.servicem8.com/au/pricing-comparison)). Microsoft 365 and Google Workspace both sell AI assistants that work across email and documents. Your accounting and practice software may have features you have not switched on.

Built-in features are maintained by the vendor, already connected to your data, and covered by a contract you have already reviewed. Their weakness is that they do what the vendor decided, not exactly what your business does.

## Build or buy: how to decide

| Question | Points to buy | Points to build |
| --- | --- | --- |
| Is the task common across many businesses? | Yes: invoice reminders, booking confirmations, call answering | No: it follows your own process or pricing rules |
| Does a product connect your systems? | Yes | No, or only partly |
| How often does it run? | Occasionally | Daily or many times a week |
| Who will maintain it? | Nobody in-house | A named owner, plus support if needed |
| What happens if it stops? | Little | You would notice within a day |

If most answers point to buy, buy. If most point to build, and there is an owner, a small build makes sense.

## How to build without creating a second job

**One automation platform.** Use Make, Zapier or n8n as the place where triggers, steps and AI calls live. Spreading logic across several tools and scripts makes it hard to find and fix. Our [comparison of n8n, Make and Zapier](/blog/n8n-vs-make-vs-zapier-australia) covers cost and data location.

**Keep data where it already lives.** Read from and write to Xero, your job software and your CRM. Avoid new databases unless there is a clear reason.

**One place for prompts and model choice.** If several workflows call an AI model, keep the instructions in one place so you can change model or wording once.

**No screen unless people need one.** Add a simple form or page only when staff must start, approve or inspect something that cannot be done from email, chat or the job record.

**Copy the pattern.** Give each new tool the same structure as the first: the same alerting, the same one-page note, the same owner arrangement.

## Security and privacy basics

Internal does not mean unregulated. We are not lawyers, so get advice for your situation, but cover at least these:

- **Business accounts.** Automation and AI accounts belong to the business, with named admins. No shared logins, no contractor-owned accounts.
- **Keys and passwords.** Stored in the platform's credential store, never pasted into chat or documents. Change them when someone with access leaves.
- **Least data.** Send the AI only the fields it needs. Do not log full customer records in plain text.
- **Public AI tools.** The OAIC recommends, as best practice, not entering personal information into publicly available generative AI tools. Use business agreements with terms you have checked.
- **Where data goes.** Ask where your AI and automation providers process and store data. If the Privacy Act applies to you, Australian Privacy Principle 8 covers sending personal information overseas. Health businesses are generally covered whatever their turnover; see the [OAIC's small business page](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business).
- **Automated decisions.** From 10 December 2026, businesses covered by the Privacy Act must describe in their privacy policy any computer program that makes, or does something substantially and directly related to making, decisions that could significantly affect people. Our [automated decisions checklist](/blog/privacy-act-automated-decisions-small-business) explains it.

## Worked example: five-year cost of build versus buy

Assumed numbers for illustration, not a quote or client result.

A business wants staff questions answered from its procedures. Two options:

**Buy.** An AI assistant add-on for 10 staff at an assumed A$45 per user a month (check current vendor prices; they change often).

- 10 × A$45 = A$450 a month
- A$450 × 12 = A$5,400 a year
- Over 5 years: A$27,000, with vendor updates included

**Build.** A custom assistant over the procedures folder, with an implementation of A$3,500 and AI usage of an assumed A$40 a month, maintained in-house by the operations manager for 1 hour a month at about A$33 an hour (Clerks Award Level 2 for 2026 plus 12 percent super, see sources).

- Running: A$40 + A$33 = A$73 a month, A$876 a year
- Over 5 years: A$3,500 + (5 × A$876) = A$3,500 + A$4,380 = A$7,880

Add our A$490 a month support instead of in-house upkeep and the build costs A$3,500 + (5 × 12 × (A$490 + A$40)) = A$3,500 + A$31,800 = A$35,300 over five years, more than buying.

So building wins here only if someone in-house can look after it. If the team already pays for Microsoft 365 or Google Workspace with an AI assistant included in their plan, buying may cost nothing extra at all, and that beats both.

## When building is not worth it

- **A product or built-in feature does 80 percent of it.** Accept the 80 percent.
- **Nobody will own it.** An unowned internal tool becomes a risk.
- **The process is still changing.** Settle it before you build around it.
- **It would need a custom app.** For a team of 5 to 50, that usually means ongoing developer costs that outweigh the benefit.

## Questions people ask

### How much does it cost to build an internal AI tool in Australia?

A focused workflow in an automation platform usually costs a few thousand dollars to build, plus monthly platform and AI usage fees. Custom apps cost much more. Our [AI implementation cost guide](/blog/ai-implementation-cost-australia) sets out typical ranges.

### Should we use a no-code platform or custom code?

Start with a no-code or low-code platform such as Make, Zapier or n8n. Add code only for a step the platform cannot do. Custom code needs a developer to maintain it.

### Who should own an internal tool?

The person who benefits from it day to day, usually the one who did the task by hand. They check alerts and a sample of output each week, with support for bigger changes.

### Is it safe to connect AI to our Xero or job software?

It can be, with business accounts, the minimum permissions needed, and a person approving anything that changes financial records or goes to customers. Check each provider's data location and terms.

## Sources

- ServiceM8, pricing comparison (Australia), viewed 30 November 2026: https://www.servicem8.com/au/pricing-comparison
- OAIC, Guidance on privacy and the use of commercially available AI products, 21 October 2024: https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products
- OAIC, Small business and the Privacy Act, viewed 30 November 2026: https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business
- OAIC, APP 1.7 to 1.9 transparency obligation fact sheet, 2026: https://www.oaic.gov.au/__data/assets/pdf_file/0021/269013/APP-1.7-1.9-Transparency-Obligation-Fact-Sheet.PDF
- Fair Work Commission, Clerks Private Sector Award 2020, clause 16 minimum rates from 1 July 2026: https://awards.fairwork.gov.au/MA000002.html
- Fair Work Ombudsman, Annual Wage Review 2026, 2 June 2026: https://www.fairwork.gov.au/about-us/workplace-laws/annual-wage-review/annual-wage-review-2026
- ATO, superannuation guarantee rate of 12 percent from 1 July 2025: https://www.ato.gov.au/businesses-and-organisations/small-business-newsroom/the-final-sg-rate-increase-is-coming-on-1-july

Our [pricing page](/pricing) shows what an audit, a build and ongoing support cost.
