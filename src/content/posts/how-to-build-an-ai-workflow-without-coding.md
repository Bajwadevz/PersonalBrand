---
title: "How to build an AI workflow without coding: a first office build"
seoTitle: "How to build an AI workflow without coding"
date: "2026-03-01"
updated: "2026-11-30"
description: "Build a first AI workflow without a developer: sort enquiries and draft replies with Make, Gmail and OpenAI. Steps, AUD costs and checks to add."
prompt: "Can I build an AI workflow for my office without a developer or any coding?"
answer: "Yes, in an afternoon. Make watches one Gmail inbox, an OpenAI model sorts each enquiry and drafts a reply, and the draft waits for a person to check and send. The AI part costs cents a month for a few hundred emails, and nothing reaches a customer until someone has read it."
keywords: "how to build an ai workflow without coding, no-code ai workflow, make.com gmail openai, ai email triage small business, first automation"
tags: ["Getting started", "Tools"]
readingTime: "9 min read"
author: "Shahzaib Bajwa"
area: "general"
nextStep: "/community"
---

You can build a useful AI workflow without coding in an afternoon: watch one inbox, have an AI model sort each enquiry and draft a reply, and leave the draft for a person to check and send. Using Make, Gmail and an OpenAI API key, this costs little or nothing to run at small volumes, and the AI part comes to cents a month for a few hundred emails.

It is a good first workflow because nothing goes to a customer without a person reading it, so mistakes cost nothing while you learn.

## How every no-code AI workflow is built

Every workflow on Make, Zapier or n8n has three parts:

1. **A trigger.** The event that starts it: an email lands in a folder, a form is submitted, a job is created.
2. **An AI step.** The text is sent to a model such as one of OpenAI's GPT models, with instructions on what to do with it.
3. **An action.** The result goes somewhere useful: a draft reply, a CRM update, a message to the team.

You do not need to understand the API underneath. You need to know what goes into each step and what comes out.

## What you will build

An enquiry sorter and reply drafter. Every email that arrives under a Gmail label (for example "Enquiries") is read by the AI, put into one of three categories, and given a draft reply in your Drafts folder. Someone in the office reviews each draft, edits it if needed and sends it.

**What you need:**

- A [Make](https://www.make.com/en/pricing) account. The free plan includes 1,000 credits a month.
- An OpenAI API account with billing set up, and an API key from platform.openai.com.
- A Google Workspace or Gmail account, with a label or filter that collects enquiries.

The steps below use Gmail. Make also has a Microsoft 365 email (Outlook) app, so an Outlook office can follow the same pattern with that app's equivalent modules, though the field names will differ.

## Step 1: decide the categories and replies first

Write this down before you open Make. For example, for a trades or service business:

- **Quote request**: someone wants a price for new work. Reply: thank them, ask for the two or three details you always need (address, photos, preferred times) and say when they will hear back.
- **Existing job or booking**: a current customer asking about a job. Reply: acknowledge it and say who will follow up.
- **Not a customer**: suppliers, sales pitches, job applications. Reply: none, just label it.

Keep it to three or four categories. If two people in the office would disagree about which category an email belongs in, the AI will struggle too.

## Step 2: set the trigger

1. In Make, create a new scenario and click the **+** in the middle of the canvas.
2. Search for **Gmail** and choose **Watch emails**.
3. Connect your Google account and approve the permissions.
4. Set it to watch only your enquiries label, not the whole inbox.
5. Set the maximum number of results per run to 2 while testing, so a mistake does not repeat across fifty emails.

## Step 3: add the AI step

1. Add a module after Gmail. Search for **OpenAI** and choose **Generate a response**.
2. Create a connection and paste your OpenAI API key.
3. Pick a model. For sorting and short drafts, a small, low-cost model such as GPT-6 Luna is enough. Our guide to [using OpenAI models in Make](/blog/how-to-use-gpt4o-in-make-com-guide) compares the options and costs.
4. In the instructions field, paste something like this, adjusted to your business:

```
You read customer emails for [business name], a [trade] business in [city].
Put each email into exactly one category: QUOTE, EXISTING_JOB or NOT_CUSTOMER.
Then write a short, friendly reply in Australian English, under 120 words.
For QUOTE, ask for the street address, a photo of the area and preferred times, and say we reply within one business day.
For EXISTING_JOB, thank them and say the office will follow up today.
For NOT_CUSTOMER, write no reply.
Never quote a price, promise a date or invent details that are not in the email.
Output only JSON with keys: category, reply.
```

5. In the input field, map the email's text content from the Gmail module.

The line about prices and dates matters. The model will happily make up an availability window if you do not tell it not to.

## Step 4: read the AI's answer

1. Add a **JSON > Parse JSON** module and map the OpenAI response text into it.
2. Add a **filter** on the link after it: continue only when the category is not NOT_CUSTOMER.

## Step 5: create the draft

1. Add **Gmail > Create a draft**.
2. Map "To" to the sender's address from the first module.
3. Set the subject to "Re: " followed by the original subject.
4. Map the content to the reply field from the parsed JSON.

Optionally add a Gmail module that applies a label matching the category, so the office can see at a glance what came in.

## Step 6: test it, then switch it on

1. Send yourself three test emails: a quote request, a question about an existing job and a supplier pitch.
2. Click **Run once** and watch each module complete.
3. Open your Drafts folder and read every draft as if you were the customer.
4. Fix the instructions until all three are right, then test with ten real past enquiries.
5. Add an error handler on the OpenAI module that emails you if a run fails, then turn the scenario on.

Keep reviewing every draft for the first month. Only then think about sending some replies automatically, and only for the simplest category.

## A worked example in AUD

Assumptions, for illustration only: 30 enquiries a week (about 130 a month). Today, reading, sorting and writing a first reply takes about 6 minutes each. With the workflow, reviewing and sending a draft takes about 2 minutes. Staff cost is about A$33 an hour, the Clerks Award Level 2 rate from 1 July 2026 plus 12% super (our calculation from Fair Work figures).

- Time saved: 130 × 4 minutes = 520 minutes, about 8.7 hours a month.
- Value of that time: 8.7 × A$33 ≈ A$287 a month.
- Make: three modules × 130 runs = 390 credits, plus credits for the trigger's checks. Depending on how often it checks, that may fit within the free 1,000 credits, or need the smallest paid plan.
- OpenAI: at about 1,500 tokens in and 300 out per email on GPT-6 Luna, 130 emails cost well under A$1 a month.

The bigger gain is often speed: the customer gets a sensible reply in minutes instead of hours later. Our post on [why slow replies lose jobs](/blog/speed-to-lead-2026-service-businesses) covers the evidence.

## Where the data goes

Make runs your scenario in the US or the EU, chosen when you create your organisation, and OpenAI's standard API processes data overseas. OpenAI says API data is not used to train its models by default. Customer names and contact details still leave Australia, so check your privacy policy covers overseas disclosure, and do not send health or other sensitive information through this workflow without advice. The OAIC's [guidance on commercially available AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) is a good checklist.

## Where to go next

Once the drafts are reliable, the same pattern extends naturally: send quote requests to your CRM or job software as a new lead, alert the owner by SMS for urgent jobs, or log every enquiry in a sheet for a weekly count. Make has apps for HubSpot, Xero and ServiceM8 among others, though each needs its own testing. Change one thing at a time and test again.

## When this is not worth building

If you get fewer than five enquiries a week, reading them yourself is faster than maintaining a workflow. If most enquiries arrive by phone, an email workflow misses the problem, and a missed-call or [AI receptionist](/solutions/ai-receptionist) setup is the better first step. And if your job software already creates leads from your website form, start from there instead of from the inbox.

## Questions people ask

### Do I need a developer to build this?

No. You need someone comfortable with spreadsheets who can spend an afternoon testing. The parts that trip people up are reading JSON output and handling errors, and both are covered by the steps above.

### Can I build the same thing in Zapier?

Yes. Zapier has Gmail and OpenAI steps and a filter step. It is a little easier to set up and costs more per run at higher volumes. Our [n8n, Make and Zapier comparison](/blog/n8n-vs-make-vs-zapier-australia) covers the trade-offs.

### Should the AI send replies on its own?

Not at first. Keep a person checking every draft until you have seen a few hundred go out without problems, and even then only automate the simplest category. A wrong promise to a customer costs more than the minutes saved.

### What if the AI puts an email in the wrong category?

That is why the draft waits for a person. Note each mistake, add an example or a clearer rule to the instructions, and re-test with the same email.

## Sources

- Make, [Pricing](https://www.make.com/en/pricing), viewed 30 November 2026
- Make, [OpenAI modules documentation](https://apps.make.com/openai-modules), viewed 30 November 2026
- OpenAI, [API pricing](https://developers.openai.com/api/docs/pricing) and [data controls](https://developers.openai.com/api/docs/guides/your-data), viewed 30 November 2026
- Fair Work Commission, [Clerks Private Sector Award 2020, clause 16 minimum rates](https://awards.fairwork.gov.au/MA000002.html), from 1 July 2026, and Fair Work Ombudsman, [Annual Wage Review 2026](https://www.fairwork.gov.au/about-us/workplace-laws/annual-wage-review/annual-wage-review-2026), 2 June 2026
- ATO, [Superannuation guarantee rate](https://www.ato.gov.au/businesses-and-organisations/small-business-newsroom/the-final-sg-rate-increase-is-coming-on-1-july), from 1 July 2025
- OAIC, [Guidance on privacy and the use of commercially available AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products)

If you would rather have a workflow like this built into your CRM or job software and documented for your team, see how our [AI implementation](/ai-implementation) works.
