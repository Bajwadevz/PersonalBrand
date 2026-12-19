---
title: "The automation stack for an Australian service business in 2026"
seoTitle: "Automation stack for service businesses"
date: "2026-08-15"
updated: "2026-11-30"
description: "The software an Australian trade or service business needs for automation: job software, Xero or MYOB, phone and SMS, one workflow tool, and where AI fits."
prompt: "What software does a small trade business in Australia need to automate its admin?"
answer: "Most trade and service businesses already own the core: job software such as ServiceM8, simPRO, AroFlo, Tradify or Fergus, Xero or MYOB, and a business phone. What is usually missing is a mobile number that sends and receives texts automatically, one workflow tool joining everything up, and a little AI inside it. Our builds start from A$3,500, with optional support at A$490 a month."
keywords: "automation stack for service businesses, tradie software stack australia, servicem8 automation, simpro automation, ai for tradies"
tags: ["Trades", "Integrations"]
readingTime: "8 min read"
author: "Shahzaib Bajwa"
area: "general"
nextStep: "/ai-implementation"
---

Most Australian trade and service businesses already own the core of an automation stack: job management software (ServiceM8, simPRO, AroFlo, Tradify or Fergus), accounting software (Xero or MYOB) and a business phone. What is usually missing is a mobile number that can send and receive texts automatically, one workflow tool joining everything up, and a small amount of AI inside that workflow. You rarely need a new CRM, and you should not buy anything until you know which job it is for.

## Think of every automation as four steps

Every automation we build follows the same pattern, whatever the software:

1. **Trigger.** Something happens: a missed call, a web form, a quote marked sent, a job marked complete.
2. **Logic.** The workflow tool checks conditions, looks up records and decides what happens next.
3. **AI (only where needed).** A language model reads free text, sorts it or drafts a reply.
4. **Action.** Something is written or sent: a job created in ServiceM8, a text to the customer, an invoice in Xero, an alert to the office.

Plenty of useful automations skip step 3 altogether. A missed-call text, a quote reminder or a review request needs rules, not AI. Keeping the four roles clear stops you paying for two tools that do the same thing.

## Layer 1: job management software is your system of record

For most trades, the job software is already the CRM. It holds the customer, the address, the quote, the job, the photos and the invoice. ServiceM8, simPRO, AroFlo, Tradify and Fergus are the common choices in Australia, and the automations should write into whichever one you use rather than into a separate database.

Check two things before planning anything:

- **Does it have an API or a Zapier or Make connector?** ServiceM8 has a developer API and an n8n node maintained by ServiceM8. simPRO has a [developer API](https://developer.simprogroup.com/apidoc/) and a Zapier app. AroFlo and Fergus have Zapier apps. Tradify syncs with Xero and MYOB, but we found no Zapier app for it, so automation options are narrower.
- **What does it already do?** ServiceM8 offers [online booking forms](https://www.servicem8.com/features-online-booking) that check staff schedules and travel time, and an AI [Phone Agent](https://www.servicem8.com/au/phone) on its Connect Plus and Unlimited phone plans. If a built-in feature covers the job, use it before building anything.

Our page on [ServiceM8 automation](/integrations/servicem8) goes into what it does natively and where it stops.

## Layer 2: accounting stays in Xero or MYOB

Invoices, payments and bills belong in Xero or MYOB. Most job software already syncs invoices across, so automation here is usually about the gaps: overdue invoice reminders, matching payments, or getting a weekly cash figure without logging in. Xero has native connectors in n8n, Make and Zapier. MYOB has fewer ready-made connectors, so expect more custom work.

## Layer 3: phone and SMS, the leakiest layer

For a trade business the phone is still where most new work arrives, and where most of it is lost when the team is on the tools. This layer needs:

- **A way to detect missed calls.** Your phone system has to tell the workflow a call was missed. Many VoIP systems can send a webhook. If yours cannot, calls can be forwarded on no answer to a number you control.
- **An Australian mobile number for texting.** Twilio sells Australian mobile numbers (+614) that can send and receive SMS. Its Australian landline-style local numbers cannot send texts, and a branded sender name (an alphanumeric sender ID) is one-way only, so customers cannot reply to it.
- **Registration if you text under a business name.** From 1 July 2026, texts sent under a business name that is not on the ACMA's SMS Sender ID Register show as "Unverified". Texts from an ordinary phone number do not need registering, according to [business.gov.au](https://business.gov.au/news/new-rules-for-businesses-sending-text-messages).

The full missed-call build, including why landlines and withheld numbers cannot get a text back, is in our guide to [missed-call text-back for Australian trades](/blog/missed-call-text-back-systems-home-services).

## Layer 4: one workflow tool, not three

The workflow tool runs the logic between your systems. The three realistic options:

| Tool | Suits | Watch out for |
| --- | --- | --- |
| Zapier | Simple two-step automations, the widest app list | Cost climbs with task volume |
| Make | Visual multi-step workflows, a non-technical owner | Usage-based pricing at high volume |
| n8n | Technical owners or an agency running it, self-hosting, AI steps | Steeper to learn, someone must maintain it |

Pick one and run everything through it. A second tool "for marketing" means two places to look when something breaks. Our [n8n, Make and Zapier comparison](/blog/n8n-vs-make-vs-zapier-australia) covers pricing and Xero and MYOB connector depth.

## Layer 5: AI goes inside the workflow, doing narrow jobs

AI is not a separate product in this stack. It sits inside the workflow and does a few specific things well:

- Reading a customer's text or web form and sorting it (breakdown, quote, servicing, existing job, spam).
- Pulling out the address, unit type or problem from free text.
- Drafting a first reply or a follow-up for a person to approve, or sending a pre-approved one.

It should not set prices, promise arrival times, handle complaints or decide anything a customer could reasonably dispute. Use one model provider for everything unless a specific task needs another. If customer details go to an overseas AI provider, the Privacy Act's rules on disclosing personal information overseas may apply, so read the [OAIC guidance on commercial AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) and get advice for your situation.

## Layer 6: reviews and reporting, once the rest works

Two small automations pay off once jobs flow through cleanly:

- **Review requests.** A text a day or two after a job is marked complete, with a link to your Google profile. Only send to customers who agreed to hear from you. Our guide to [automating Google review requests](/blog/automate-google-review-requests) has the steps for ServiceM8 and simPRO.
- **A weekly numbers summary.** Enquiries by source, how fast each got a first reply, jobs booked, quotes outstanding and invoices overdue, sent to the owner on Monday morning. No dashboard tool needed.

## Worked example: what the add-on layer costs to run

This is a worked example with assumptions stated, not a client's figures. A business already pays for ServiceM8 and Xero. It adds missed-call text-back and AI sorting for about 200 missed calls a month.

- Twilio Australian mobile number: $8.25 a month.
- Outbound texts: 200 conversations × 4 texts × $0.0515 = $41.20.
- Inbound replies: 200 × 3 texts × $0.0075 = $4.50.
- Twilio total: $8.25 + $41.20 + $4.50 = $53.95 a month.

Twilio's [SMS price list](https://www.twilio.com/en-us/sms/pricing/au) shows these figures in dollars without naming the currency, so treat them as US dollars and convert on the day. Add the workflow tool's plan and a few dollars of AI model usage at this volume. Long texts count as more than one segment, so keep messages short.

The larger cost is building and looking after it. Our builds start from A$3,500 and optional support is A$490 a month, as set out on our [pricing page](/pricing).

## When this is not worth it

- **Low call volume.** If you miss two or three calls a week and call them all back within the hour, a manual habit costs nothing.
- **Your job software already does it.** If ServiceM8's Phone Agent or online booking covers what you need, pay for that instead of a custom build.
- **Nobody owns it.** Every automation needs a named person who notices when it stops. Without one, a broken workflow can lose enquiries quietly for weeks.

## Questions people ask

### Do I need a CRM as well as ServiceM8 or simPRO?

Usually not. For most trades the job software holds customers, quotes and jobs, which is what a CRM does. HubSpot or similar earns its place when you have a sales team chasing larger commercial work with a long pipeline.

### Can AI book jobs straight into ServiceM8 or simPRO?

It can create a job or booking request through their APIs. We recommend the office confirms the time for anything beyond simple bookings, because the AI cannot see every constraint a dispatcher knows about.

### Zapier, Make or n8n: which suits an Australian small business?

Zapier for a few simple automations, Make for a non-technical owner who wants to see the logic, n8n where an agency or technical staff member will run it. The deciding factor is who maintains it after launch.

### Can n8n be self-hosted in Australia?

Yes. n8n publishes a self-hosted version, which you can run on a server in an Australian data centre. Someone then has to keep it updated and backed up.

## Sources

- business.gov.au, "New rules for businesses sending text messages", 8 May 2026: https://business.gov.au/news/new-rules-for-businesses-sending-text-messages
- Twilio, SMS pricing for Australia, viewed 30 November 2026: https://www.twilio.com/en-us/sms/pricing/au
- ServiceM8, Online booking, viewed 30 November 2026: https://www.servicem8.com/features-online-booking
- ServiceM8, ServiceM8 Phone (AU), viewed 30 November 2026: https://www.servicem8.com/au/phone
- simPRO, Developer Center, viewed 30 November 2026: https://developer.simprogroup.com/apidoc/
- OAIC, Guidance on privacy and the use of commercially available AI products: https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products

If you want to know which of these layers would pay off first in your business, start with an [AI Operations Audit](/ai-operations-audit).
