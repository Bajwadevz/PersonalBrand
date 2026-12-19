---
title: "How to move one task from manual to automated, step by step"
seoTitle: "Moving a manual task to automation"
date: "2026-03-11"
updated: "2026-11-30"
description: "A step-by-step way for a small Australian business to move one admin task from manual to automated, with four stages, a worked example and when to stop."
prompt: "How do I automate one admin task without the project stalling?"
answer: "Move one task at a time, in stages. First make the manual version faster with templates, then let the system do part of it while a person checks, then let it run on its own with a person watching for problems. Most small business tasks should stop at that third stage."
keywords: "automate manual tasks small business, workflow automation australia, how to automate admin tasks, automation for small teams"
tags: ["Getting started"]
readingTime: "8 min read"
author: "Shahzaib Bajwa"
area: "general"
nextStep: "/ai-implementation"
---

Move one task at a time, and move it in stages. First make the manual version faster with templates, then let the system do part of it while a person checks, then let it run on its own with a person watching for problems. Most small business tasks should stop at the third stage. Trying to automate five tasks at once, or jumping straight to "fully automatic", is how projects stall.

## Pick the right task first

Not every task should be automated. The good candidates have three things in common:

- **They happen often.** Daily or several times a week.
- **They are similar each time.** The steps stay the same, only the details change.
- **They need little judgement.** A competent new starter could follow a checklist.

Typical examples in a trades or clinic business: entering enquiry details into ServiceM8 or Cliniko, sending booking confirmations, chasing overdue invoices in Xero, sending a job summary to the customer after completion, building a weekly report.

Bad first candidates: pricing complex jobs, handling complaints, anything that happens a few times a month.

To find yours, spend one week writing down every repeated admin task, how often it happens and roughly how long it takes. Our guide to [auditing a workflow before you pay anyone](/blog/how-to-audit-your-workflow-for-ai-automation) has a template. Pick the one with the most hours and the least variation.

## The four stages

### Stage 1: faster manual

A person still does the work, but with less effort. Email and SMS templates in your job software, saved filters in Xero, a checklist, a prompt saved in your AI tool. This costs almost nothing and often saves more than people expect. It also forces you to write the process down, which every later stage needs.

### Stage 2: system does part, person checks

The system collects information and drafts the output. A person reviews and approves. For example, a workflow drafts a customer job summary from the technician's notes, and the office manager checks and sends it. This is where most AI tasks should start, because you see every output and learn where it goes wrong.

### Stage 3: system runs, person watches

The workflow runs end to end without anyone approving each item. A person gets an alert when something fails or looks unusual, and checks a sample each week. This suits tasks where an occasional mistake is cheap and easy to correct, such as booking confirmations or internal reports.

### Stage 4: system runs, person reviews occasionally

The workflow handles its own retries and only escalates true exceptions. Reviews happen monthly. Few small business tasks need this, and it needs careful error handling. Aim for stage 3.

Move a task up one stage only after it has run reliably at the current stage for at least two weeks.

## Step by step: moving one task

1. **Write the process down.** Trigger, information needed, steps, who does each, what done looks like, what happens when something is missing. One page.
2. **Do stage 1.** Add templates and checklists. Measure how long the task now takes.
3. **Design stage 2.** Decide what the system will do, where the AI fits (usually drafting, summarising or pulling details out of text), and where the person checks.
4. **Build in one platform.** Use your software's built-in automation if it exists. Otherwise pick one automation tool, such as Make, Zapier or n8n, and keep everything there. Our [n8n, Make and Zapier comparison](/blog/n8n-vs-make-vs-zapier-australia) covers the choice.
5. **Test with real examples.** Use last month's real jobs or enquiries, including messy ones with missing details.
6. **Run it with an owner.** Name one person who checks failures and output quality. Turn on failure alerts.
7. **Measure and decide.** After two weeks, compare time spent and error rate with the manual version. Then either move up a stage, fix what is wrong, or stop.

## Worked example: job summaries for an air conditioning business

Assumed numbers for illustration, not a client result.

An air conditioning business with ServiceM8 and Xero completes 40 service jobs a week. After each job, the office manager writes a short summary for the customer from the technician's notes and photos, then sends it with the invoice. Each takes 6 minutes.

- **Manual:** 40 × 6 = 240 minutes, 4 hours a week.
- **Stage 1 (templates for common jobs):** 4 minutes each. 40 × 4 = 160 minutes, about 2.7 hours.
- **Stage 2 (AI drafts from notes, office manager checks):** 1.5 minutes each. 40 × 1.5 = 60 minutes, 1 hour.
- **Stage 3 (routine services send automatically, unusual jobs go to a person):** Say 30 routine jobs need no touch and 10 need 1.5 minutes. 10 × 1.5 = 15 minutes, plus 15 minutes of weekly sample checks, 30 minutes total.

At about A$33 an hour (Clerks Award Level 2 for 2026 plus 12 percent super, see sources):

- Manual to stage 1: saves 80 minutes, about A$44 a week, for almost no cost.
- Manual to stage 2: saves 3 hours, A$99 a week, A$4,752 a year over 48 weeks.
- Stage 2 to stage 3: saves a further 0.5 hours, about A$16.50 a week, A$792 a year.

Stage 2 is where most of the value is. Stage 3 adds a little more time saving, plus the risk of a wrong summary reaching a customer unchecked. Whether that is worth it depends on how consistent the routine jobs are.

## Tool choices that keep things simple

- **Use built-in features first.** ServiceM8, simPRO, Tradify, Cliniko and Xero all have their own automations for reminders and messages. They are cheaper and supported by the vendor.
- **One automation platform.** Spreading workflows across Zapier, Make and a few scripts makes them hard to find and fix.
- **The business owns the accounts.** Automation and AI accounts should be in the business's name, not a contractor's.
- **Two people can fix it.** Document each workflow so it does not depend on one person.

## When this is not worth it

- **The task takes under an hour a week in total.** Stage 1 templates are enough.
- **The process keeps changing.** Settle it first.
- **Mistakes are costly and hard to spot.** Stay at stage 2 permanently, with a person approving each item.
- **Nobody has time to own it.** Wait until someone does.

## Questions people ask

### How long does it take to automate one task?

Stage 1 takes a few hours. A stage 2 workflow connecting two systems usually takes days to a couple of weeks to build and test, depending on the software involved. Allow two weeks of running before deciding whether to move up a stage.

### Which task should a small business automate first?

The repeated task with the most total hours and the least variation. For many service businesses that is enquiry handling, quote follow-up or invoice reminders. Our list of [AI use cases for Australian small businesses](/blog/ai-use-cases-small-business-australia) has more examples.

### Do I need AI, or just automation?

Many tasks need only rules: when this happens, send that. AI helps when the input is messy free text that needs reading. Our guide to [choosing between rules, AI and agents](/blog/business-process-automation-vs-ai-agents) goes through the decision.

### What if the automation makes a mistake?

At stage 2 a person catches it before it goes anywhere. At stage 3 the owner's weekly sample check and failure alerts should catch patterns. Keep a simple way to pause the workflow.

## Sources

- Fair Work Commission, Clerks Private Sector Award 2020, clause 16 minimum rates from 1 July 2026: https://awards.fairwork.gov.au/MA000002.html
- Fair Work Ombudsman, Annual Wage Review 2026 (4.75 percent increase), 2 June 2026: https://www.fairwork.gov.au/about-us/workplace-laws/annual-wage-review/annual-wage-review-2026
- ATO, superannuation guarantee rate of 12 percent from 1 July 2025: https://www.ato.gov.au/businesses-and-organisations/small-business-newsroom/the-final-sg-rate-increase-is-coming-on-1-july

If you would like help moving your first task from stage 1 to stage 2, see how our [business process automation](/solutions/business-process-automation) work is scoped.
