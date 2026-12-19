---
title: "What Xero JAX does, and what it cannot see"
seoTitle: "Xero JAX explained: what it does and misses"
date: "2026-12-03"
updated: "2026-12-03"
description: "Xero JAX explained for Australian businesses: what it does today, which plan you need, invoice reminders, XeroForce, and what still needs connecting."
prompt: "What can Xero JAX actually do for my business, and what does it miss?"
answer: "JAX is Xero's AI companion. It answers questions about your figures, creates invoices and quotes when asked, and on the Grow plan (A$78 a month) and above matches high-confidence bank transactions, with the chat costing nothing extra for now. It only works on what is already in Xero, so a trigger such as a finished ServiceM8 job still needs a connection."
keywords: "xero jax, jax xero, xero ai agent, xero jax overdue invoices, how to automate invoices in xero, does xero automatically send invoices"
tags: ["Integrations"]
readingTime: "7 min read"
author: "Shahzaib Bajwa"
area: "invoicing"
nextStep: "/integrations/xero"
---

JAX is Xero's AI companion. According to [Xero's JAX page](https://www.xero.com/au/ai-in-accounting/jax/), it answers questions about your figures, creates invoices and quotes when you ask, and on the Grow plan and above matches high-confidence bank transactions, and the chat costs Xero subscribers nothing extra for now. It works only on what is already in Xero, so the trigger for an invoice, such as a job finished in ServiceM8 or a deal won in HubSpot, still needs a connection.

Everything below was checked on Xero's own pages on 3 December 2026. Xero is changing JAX quickly, so check the linked page before you rely on any one feature.

## What JAX does today

| Task | Can JAX do it? | Plan | Source |
| --- | --- | --- | --- |
| Answer questions about your income, profit and trends, with charts and tables | Yes | All plans, in chat | [Xero JAX page](https://www.xero.com/au/ai-in-accounting/jax/) |
| Answer general business questions, such as a state minimum wage rate | Yes | All plans | Xero JAX page |
| Create an invoice or quote when you ask | Yes | All plans | Xero JAX page |
| Draft an invoice from a WhatsApp or SMS message | Yes | Not stated | [Xero invoicing page](https://www.xero.com/au/accounting-software/send-invoices/) |
| Categorise and match high-confidence bank transactions | Yes | Grow and above. Auto-reconcile is listed from Comprehensive | Xero JAX page |
| Chase overdue invoices | Not listed on the JAX page. Xero's own invoice reminders do this | All plans | Xero invoicing page |
| See jobs, quotes or deals in your other software | No. It works on data in Xero | | Xero JAX page |

Xero's Australian JAX page listed Grow at A$78 a month, Comprehensive at A$107 and Ultimate 10 at A$143 when we checked, with an introductory discount for the first three months. Xero says it reserves the right to change the terms of using JAX, including its pricing.

On data, Xero says JAX chat follows the same access rules as the rest of Xero, so people see only what their Xero user role allows. Xero says the data entered is processed by its AI providers and not retained to train models. JAX chat runs only when someone opens it and asks a question.

## XeroForce, the month-end agent and Xero Ultra

Three announcements from 2026 come up when people search for a Xero AI agent.

- **XeroForce** is Xero's natural language builder for custom AI agents. Xero's [media release of 20 August 2026](https://www.xero.com/au/media-releases/new-ai-innovations-xerocon-denver/), from Xerocon in Denver, said it was in early access with general availability later in the year.
- **The month-end agent** is a pre-built XeroForce template for accounting practices. It covers document reconciliation review and manual journals for prepayments and amortisation across each client, and keeps a record of its actions for the practice to review and accept. It is aimed at your accountant more than at you.
- **Xero Ultra** launched in Australia on 7 July 2026 at A$500 a month including GST, for medium-sized businesses. Xero's [launch release](https://www.xero.com/au/media-releases/xero-targets-medium-businesses-with-ultra/) says it includes JAX and Syft Advanced reporting.

Xero's [Xerocon London post](https://blog.xero.com/us/product-updates/xerocon-london-2026-agentic-era-small-business-finance/) of 8 July 2026 also listed smart document capture, where JAX reads source documents and pulls the data into Xero, as available, and Payment Follow Ups, which will look at each customer's payment history, as coming soon. The post did not say which countries get each feature first.

## Invoice reminders: Xero's own, JAX, or an add-on

Does Xero automatically send invoices and chase them? Partly. Xero can send repeating invoices on a schedule for regular customers, and its [invoicing page](https://www.xero.com/au/accounting-software/send-invoices/) says reminders go out before and after the due date at times you pick, with a Pay now button on the invoice. That is the first thing to turn on.

| Option | What it does | Cost |
| --- | --- | --- |
| Xero's invoice reminders | Emails before and after the due date on the schedule you set | Included in Xero |
| JAX | Answers questions about your figures and can coach you through a conversation about payment terms. The JAX page does not list chasing invoices | Chat free for now |
| An app such as [Chaser](https://apps.xero.com/au/app/chaser) | Reminders by email, SMS and post, escalation to a senior contact, and a payment portal | Free trial on the listing. Check the vendor for price |
| A workflow built around Xero | Different handling by customer, such as a call task for an account that has paid late before, or reminders paused while a job is disputed | From A$3,500 with us |

Most small businesses only need the first row. Our [Xero automation page](/integrations/xero) covers the last one.

## What still needs connecting

JAX works on what is in Xero. It does not see the work that happens before an invoice exists.

- **ServiceM8.** ServiceM8's own [Xero integration](https://www.servicem8.com/au/xero) raises invoices in Xero from the job and syncs payments, so once an invoice is in Xero, JAX can see it. A quote accepted in ServiceM8 creates nothing in Xero, so a deposit invoice still needs a workflow. Our [ServiceM8 page](/integrations/servicem8) covers what ServiceM8 adds itself.
- **simPRO.** Its Xero sync moves invoices, payments and contacts both ways. Jobs, schedules and quotes stay in simPRO.
- **HubSpot.** A won deal does not become an invoice on its own. Our [Xero HubSpot integration guide](/blog/hubspot-xero-integration-guide) covers what the free sync does and where it stops.

If you run MYOB instead, its own AI covers similar ground in a different way. Our [MYOB page](/integrations/myob) compares the two.

## A worked example: is chasing worth automating?

This is a worked example with stated assumptions, not a client result.

A 12-person plumbing business sends 30 overdue reminders a month by hand, and each takes about 5 minutes to find, write and send.

- Time: 30 × 5 minutes = 150 minutes, or 2.5 hours a month.
- Cost of that time at A$32.98 an hour: 2.5 × A$32.98 = about A$82 a month. A$32.98 is the Clerks Award Level 2, Year 1 rate of A$29.45 an hour from 1 July 2026, plus 12% super.
- Xero's built-in reminders cost nothing extra, so turning them on saves most of that A$82 straight away.
- A A$3,500 build to replace the same task would take more than three years to pay back on time alone.

So the build is not worth it for reminders. It becomes worth it when the step is something Xero cannot do, such as creating the deposit invoice the moment a quote is accepted in your job software.

## When this is not worth paying anyone for

If your job software already invoices into Xero, payments sync back and Xero's reminders are on, you may not need anything else. Try JAX chat for a month on the questions you ask your bookkeeper. If you raise a handful of invoices a week, keep doing it by hand. Pay for a build only when you can name a step Xero and your job software do not cover. Our [AI Operations Audit](/ai-operations-audit) maps that for A$1,000, and it may end with the advice to change a few settings.

## Questions people ask

### Is JAX free?

JAX chat costs Xero subscribers nothing extra for now, according to Xero's JAX page, and Xero says it may change the terms, including pricing. Some JAX features depend on the plan, such as matching bank transactions on Grow and above.

### Can JAX chase overdue invoices?

Xero's JAX page does not list chasing invoices. Xero's own reminders send emails before and after the due date, and Xero listed Payment Follow Ups, based on each customer's payment history, as coming soon in July 2026. For texts or call tasks, use an app or a workflow.

### Does JAX work with ServiceM8?

Only with what ServiceM8 has already sent to Xero, such as invoices and payments. JAX cannot see jobs, quotes or the schedule in ServiceM8. A step such as a deposit invoice when a quote is accepted needs a connection.

### Can I connect ChatGPT or Claude to Xero?

Xero's July 2026 product post listed a Claude integration and Microsoft 365 Copilot as available. We did not find ChatGPT in that post. Check what each assistant can change in Xero before connecting it, and what Xero user role it uses.

### Is XeroForce available in Australia?

Xero's August 2026 release said XeroForce was in early access with general availability later in the year, and the month-end agent is aimed at accounting practices. Ask your accountant whether they use it.

## Sources

- Xero, [JAX: AI in accounting (Australia)](https://www.xero.com/au/ai-in-accounting/jax/), viewed 3 December 2026
- Xero, [Send invoices online (Australia)](https://www.xero.com/au/accounting-software/send-invoices/), viewed 3 December 2026
- Xero, [New AI innovations at Xerocon Denver](https://www.xero.com/au/media-releases/new-ai-innovations-xerocon-denver/), media release, 20 August 2026
- Xero, [Xero targets Australia's medium-sized businesses with launch of Ultra](https://www.xero.com/au/media-releases/xero-targets-medium-businesses-with-ultra/), media release, 7 July 2026
- Xero blog, [Xerocon London 2026 product updates](https://blog.xero.com/us/product-updates/xerocon-london-2026-agentic-era-small-business-finance/), 8 July 2026, viewed 3 December 2026
- Xero App Store, [Chaser](https://apps.xero.com/au/app/chaser), viewed 3 December 2026
- ServiceM8, [Xero integration (Australia)](https://www.servicem8.com/au/xero), viewed 1 December 2026
- Xero App Store, [Simpro](https://apps.xero.com/au/app/simpro), viewed 3 December 2026
- Fair Work Commission, [Clerks Private Sector Award 2020 minimum rates](https://awards.fairwork.gov.au/MA000002.html), from 1 July 2026
- ATO, [Superannuation guarantee rate of 12%](https://www.ato.gov.au/businesses-and-organisations/small-business-newsroom/the-final-sg-rate-increase-is-coming-on-1-july), from 1 July 2025

If you want to see which Xero steps are worth connecting in your business, start with our [Xero automation page](/integrations/xero).
