---
title: "Rules, AI or agents: choosing automation for a small business"
seoTitle: "Business process automation vs AI agents"
date: "2026-11-19"
updated: "2026-11-30"
description: "When a fixed rule is enough, when AI should read the input, and when an agent is worth it. A guide for Australian small businesses, with AUD examples."
prompt: "Do I need AI agents for my admin, or will simple automation rules do the job?"
answer: "Use a fixed rule whenever the input is structured and the action is always the same. Add AI only where messy free text needs reading, and consider an agent only when the steps change depending on what the system finds, with a person approving anything that leaves the business. For most small businesses, rules cover the majority of admin."
keywords: "business process automation vs ai agents, rules based automation vs ai, ai agents small business australia, when to use ai automation"
tags: ["Getting started"]
readingTime: "8 min read"
author: "Shahzaib Bajwa"
---

Use a fixed rule whenever the input is structured and the action is always the same. Add AI only when the input is messy free text that needs reading, and keep a rule deciding what happens next. Consider an agent only when the useful steps change depending on what the system finds, and even then, keep a person approving anything that leaves the business. For most Australian small businesses, rules cover the majority of admin, AI helps at one or two steps, and agents are a narrow tool.

## Three options, in plain terms

| Option | Good for | Example | Predictability | Typical cost to run |
| --- | --- | --- | --- | --- |
| Rules-based automation | Structured input, same action each time | When an invoice in Xero is 7 days overdue, send reminder 1 | High | Automation platform fees only |
| AI-assisted workflow | Messy input, clear next step | AI reads an emailed enquiry and picks a category, then a rule routes it | Medium | Platform fees plus small AI usage fees |
| Bounded AI agent | Steps vary depending on what is found | Checks open quotes, looks up job history, drafts a tailored follow-up for approval | Lower | Platform fees plus higher AI usage, more testing |

## Rules-based automation

A rule is "when this happens, do that". It does exactly the same thing every time, which makes it cheap, fast and easy to check.

Rules work when the information arrives in a fixed shape: a form with set fields, a job status in ServiceM8 or simPRO, an invoice date in Xero, an appointment in Cliniko. Many of these are already built into your software. Xero has invoice reminders, ServiceM8 and Cliniko send booking confirmations, and HubSpot has workflows.

The quickest win is often making the input structured. If your website form asks for job type, suburb and urgency from a drop-down list, a rule can route most enquiries with no AI at all.

## AI-assisted workflows

AI helps where a person currently has to read something to decide what it is. An emailed enquiry, a technician's notes, a supplier invoice in a new layout, a voicemail transcript.

The safe pattern is: AI does one reading job, and rules do the rest.

1. AI reads the email and picks one category from a fixed list: new quote, existing job, complaint, supplier, spam, or unsure.
2. AI pulls out set details: name, phone, suburb, job type.
3. A rule routes by category. "Unsure" and "complaint" always go to a person.

Let the AI say "unsure". Forcing it to choose leads to confident mistakes. Check a sample of its choices each week.

## Bounded AI agents

An agent is given a goal and a short list of tools, and chooses which step to take next. It is useful when the path really does change. Following up an old quote might mean checking whether the customer has booked since, whether there was a complaint on the last job, or whether a technician noted a problem. A rule-based flow that covers every case gets messy.

Keep agents bounded:

- Give read access to approved systems only.
- Let it draft and recommend. A person approves edits, customer messages and anything involving money.
- Set limits on how many actions it can take per run.
- Log every step so you can see why it did what it did.

The National AI Centre recommends designing AI use with clear roles and human checks. See its [guidance on preparing your business](https://www.ai.gov.au/planning-ai/prepare-your-business) and the six practices in the [Guidance for AI Adoption](https://www.industry.gov.au/publications/guidance-for-ai-adoption), released October 2025. Our plain-English guide to [what agentic AI is](/blog/what-is-agentic-ai-operators-explained) covers the privacy rules that apply.

## How to choose: four questions

1. **Is the input structured?** If yes, start with a rule. If it is free text, AI may help with the reading step.
2. **Is the next action always the same for a given category?** If yes, use a rule after the AI step.
3. **Does the useful next step depend on what the system finds?** Only then consider an agent.
4. **What does a mistake cost?** The higher the cost, the more a person should approve, whichever option you pick.

## Worked example: a shared inbox

Assumed numbers for illustration, not a client result.

A plumbing business gets 200 emails a week into a shared inbox. Someone spends about 1 minute on each, reading and forwarding: 200 minutes, about 3.3 hours a week.

**Option 1, rules only.** The website form gets a required job type field. Say that makes 120 of the 200 messages structured enough to route by rule. The other 80 still take a minute each: 80 minutes, saving 120 minutes, 2 hours a week.

**Option 2, rules plus AI.** AI classifies the remaining 80. Say 60 are routed correctly and 20 go to a person as "unsure". Add 15 minutes a week of sample checks. Time left: 20 + 15 = 35 minutes. Saving against today: 200 minus 35 = 165 minutes, 2.75 hours a week.

**Option 3, an agent.** An agent that also looks up job history and drafts replies might save more time on the replies, but needs more testing, higher usage fees and a person approving each draft.

At about A$33 an hour (Clerks Award Level 2 for 2026 plus 12 percent super, see sources):

- Option 1 saves 2 × A$33 = A$66 a week, A$3,168 over 48 weeks, for the cost of changing a form.
- Option 2 saves 2.75 × A$33 = A$90.75 a week, A$4,356 over 48 weeks. The extra A$1,188 a year over option 1 has to cover the AI step's build and running costs.

In this example, the form change does most of the work. AI is worth adding only if its build and running cost is well under A$1,188 a year, or if the faster routing wins more jobs.

## Measure before and after

Before go-live, test against a set of real past examples, including incomplete requests, conflicting details and outdated job numbers. Track:

- How often an item reaches the right person.
- How many need review, and how long reviews take.
- Who checks failed runs, and what they do to recover.

Compare those with the manual process and the running costs. Our [implementation cost guide](/blog/ai-implementation-cost-australia) shows how exceptions and integrations change the price.

## When AI or agents are not worth it

- **A form change or built-in feature solves it.** Try that first.
- **Volume is low.** A few items a day are cheaper to handle by hand.
- **You cannot define the categories.** If the team cannot agree what goes where, AI will not either.
- **Mistakes are expensive and hard to spot.** Keep a person deciding.

## Questions people ask

### Is business process automation the same as AI?

No. Most business process automation is rules: when this happens, do that. AI is one step you can add where something needs reading or summarising.

### Are AI agents ready for small businesses?

Narrow ones are, especially those built into software you already use and that ask for approval before acting. Agents that act on their own across several systems need careful testing and still make mistakes.

### Which is cheaper to run?

Rules are cheapest, with only automation platform fees. AI steps add usage fees per item, usually small for classification. Agents use more AI calls per task and need more testing and monitoring.

### Do the 10 December 2026 privacy changes affect automated workflows?

If the Privacy Act applies to your business and a computer program makes, or does something substantially and directly related to making, decisions that could significantly affect people, your privacy policy needs to say so from 10 December 2026. Routing an email is unlikely to meet that bar. Our [automated decisions checklist](/blog/privacy-act-automated-decisions-small-business) covers it. Get advice for your situation.

## Sources

- National AI Centre, Prepare your business, viewed 30 November 2026: https://www.ai.gov.au/planning-ai/prepare-your-business
- Department of Industry, Science and Resources, Guidance for AI Adoption, October 2025: https://www.industry.gov.au/publications/guidance-for-ai-adoption
- OAIC, APP 1.7 to 1.9 transparency obligation fact sheet, 2026: https://www.oaic.gov.au/__data/assets/pdf_file/0021/269013/APP-1.7-1.9-Transparency-Obligation-Fact-Sheet.PDF
- Fair Work Commission, Clerks Private Sector Award 2020, clause 16 minimum rates from 1 July 2026: https://awards.fairwork.gov.au/MA000002.html
- Fair Work Ombudsman, Annual Wage Review 2026, 2 June 2026: https://www.fairwork.gov.au/about-us/workplace-laws/annual-wage-review/annual-wage-review-2026
- ATO, superannuation guarantee rate of 12 percent from 1 July 2025: https://www.ato.gov.au/businesses-and-organisations/small-business-newsroom/the-final-sg-rate-increase-is-coming-on-1-july

The [business process automation service](/solutions/business-process-automation) page explains how we scope these decisions.
