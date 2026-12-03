---
title: "n8n vs Make vs Zapier for Australian small businesses"
seoTitle: "n8n vs Make vs Zapier in Australia"
date: "2026-11-21"
updated: "2026-11-30"
description: "n8n, Make and Zapier compared for Australian small businesses: pricing in AUD, where your data is hosted, Xero and MYOB connectors, and which one fits."
prompt: "Should my Australian small business use n8n, Make or Zapier for automation?"
answer: "Zapier is the easiest to start with, Make handles more complex logic for less money at volume, and n8n is the only one of the three you can host in Australia. A typical 500-run-a-month workflow costs roughly A$30 to A$75 a month on Zapier and about A$33 a month on n8n's cloud plan, before AI usage."
keywords: "n8n vs make vs zapier, zapier vs make australia, n8n australia, make.com pricing aud, best automation tool small business"
tags: ["Tools", "Integrations"]
readingTime: "9 min read"
author: "Shahzaib Bajwa"
---

For most Australian small businesses, Zapier is the easiest to start with, Make handles more complex logic for less money at volume, and n8n is the only one of the three you can host in Australia. A typical 500-run-a-month workflow costs roughly A$30 to A$75 a month on Zapier, and about A$33 a month on n8n's cloud plan, before AI usage. None of them offers an Australian cloud region on standard plans.

We checked pricing and hosting against each vendor's official pages in November 2026. Vendor prices are in US dollars (Zapier) or euros (n8n) and exclude GST. AUD figures use the rates on 20 November 2026 (US$0.66 and about €0.60 per Australian dollar). Prices change often, so check the live pages before you budget. We have no commercial arrangement with any of the three vendors and build on all of them.

## The short version

| | Zapier | Make | n8n |
| --- | --- | --- | --- |
| Easiest for non-technical staff | Yes | With an hour of training | No |
| Billing unit | Tasks (each completed action) | Credits (most actions use one) | Workflow executions |
| Free plan | 100 tasks a month | 1,000 credits a month | Self-hosted Community Edition |
| Cloud data location | United States | US or EU, chosen once | EU (Frankfurt) |
| Can host in Australia | No | No | Yes, self-hosted |
| Xero connector | Yes | Yes, maintained by Make | Yes |
| ServiceM8 connector | Yes | Yes | Yes, maintained by ServiceM8 |
| MYOB connector | No official app found | No official app found | No native node found |

## Pricing models compared (checked November 2026)

The pricing model matters more than the headline price, because it decides how cost grows as you automate more.

**Zapier** bills by tasks. Its [pricing page](https://zapier.com/pricing) counts a task when Zapier completes an action for you. Triggers and failed actions are not counted.

- Free: 100 tasks a month.
- Pro: US$19.99 a month billed annually (US$29.99 monthly) for 750 tasks, or US$49 a month billed annually for 2,000 tasks.
- Team: from US$69 a month billed annually for 2,000 tasks.
- AI by Zapier steps draw on the same task pool, charged by model tier. Zapier Agents are billed separately in "activities".

Zapier lets you pay in one of 19 local currencies, converted on the payment date, so the AUD amount can move between bills.

**Make** bills by credits. Its [pricing page](https://www.make.com/en/pricing) says most actions use one credit, and some features that use Make's built-in AI provider use more.

- Free: 1,000 credits a month.
- Core, Pro, Teams and Enterprise: the price depends on the credit volume you pick and whether you pay annually, so price your expected usage on the live page.
- Make lists a start-up offer for organisations with fewer than 20 employees. Check the eligibility terms before relying on it.

**n8n** bills its cloud plans by workflow executions. Its [pricing page](https://n8n.io/pricing/) prices by monthly executions regardless of how many steps each one has, so a 20-step workflow costs the same as a 2-step one.

- Starter: €20 a month billed annually for 2,500 executions.
- Pro: €50 a month billed annually for 10,000 executions.
- Business: €667 a month billed annually, listed as self-hosted.
- Community Edition: the [free edition](https://docs.n8n.io/hosting/community-edition-features/) you can self-host without a licence key. You still pay for the server and the time to maintain it.

Per-step billing (Zapier tasks, Make credits) rewards short workflows. Per-execution billing (n8n) rewards long ones. Once you add AI steps, also budget for the AI provider's usage, which is billed separately unless you use a platform's built-in AI credits.

## A worked example in AUD

Assumptions, for illustration only: one workflow runs 500 times a month. Each run has a trigger and four actions: create the customer in your CRM, ask an AI model to summarise the enquiry, update the record, and post a message to the team.

- **Zapier:** 4 actions × 500 runs = 2,000 tasks. That fits the Pro 2,000-task tier at US$49 a month billed annually, about A$74 a month. If you can trim it to 750 tasks, the entry Pro tier is US$19.99, about A$30.
- **Make:** 4 actions × 500 runs = 2,000 credits, plus credits for the trigger's checks, depending on how often it polls. That is above the free 1,000 credits, so you need a paid plan. Price 3,000 to 5,000 credits on the live page.
- **n8n Cloud:** 500 executions fits Starter's 2,500 at €20 a month billed annually, about A$33 a month, with room for four more workflows of the same size.

Add the AI model's usage to every option. For a summary step on 500 enquiries, that is usually cents to a few dollars a month on a small model. Our guide to [using OpenAI models in Make](/blog/how-to-use-gpt4o-in-make-com-guide) shows that arithmetic.

## Where your data is hosted

For many Australian businesses, where data is processed matters as much as cost, especially when workflows touch customer details.

- **Zapier.** Its [data privacy page](https://zapier.com/legal/data-privacy) says it hosts data on AWS servers in the United States and does not support EU-only storage. No Australian option is listed.
- **Make.** Each organisation picks a US or EU data centre when it is created, and that [cannot be changed later](https://help.make.com/organizations). Make's page on [AI providers and data zones](https://help.make.com/ai-providers-and-data-zones-in-make) says all OpenAI models in Make's own AI provider process in the US, even for EU organisations.
- **n8n Cloud.** Hosted plans store data in the EU, on servers in Frankfurt, Germany.
- **Self-hosted n8n.** Data stays wherever you run it, which can be an Australian cloud region. You become responsible for updates, backups, security and uptime.

Hosting is only one part of privacy. Your CRM, email and AI provider also store and process data. The OAIC's [guidance on privacy and commercially available AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) covers sending personal information overseas (APP 8) and is a useful checklist before you connect an AI step to customer data. Our checklist on [automated decisions and the Privacy Act](/blog/privacy-act-automated-decisions-small-business) covers the rules that start on 10 December 2026. If your obligations are contractual or regulated, get advice for your situation.

## Connectors for Australian software

Check that each platform has a maintained connector for the systems you already run before comparing anything else.

- **Xero** is supported on all three. Make's [Xero app](https://www.make.com/en/integrations/xero) is marked verified and maintained by Make.
- **ServiceM8** has apps on [Zapier](https://zapier.com/apps/servicem8/integrations) and [Make](https://www.make.com/en/integrations/servicem8), and an [n8n node](https://n8n.io/integrations/servicem8/) built and maintained by ServiceM8 and verified by n8n.
- **simPRO** has a Zapier app and a community app on Make.
- **MYOB.** We could not find an official MYOB app on Zapier or Make, or a native n8n node, in November 2026. MYOB connections usually go through its API with a generic HTTP step, or through a paid third-party connector. Budget extra build time if MYOB is your accounting system.
- **Tradify** syncs with Xero and MYOB itself, but we found no Zapier app.

## AI features on each platform

All three can call OpenAI and Anthropic models. The difference is how much control you get.

- **Zapier** offers AI by Zapier steps and a separate Agents product. Good for one AI step in a short Zap. Parsing structured output and branching on it is harder.
- **Make** has official OpenAI and Anthropic Claude apps, an HTTP module for any other provider, and routers and iterators for handling AI output. This is where most of our small business builds sit.
- **n8n** has native OpenAI and Anthropic nodes, AI agent nodes and a code node for JavaScript or Python when a visual step is not enough.

## When each tool fits

**Choose Zapier when** workflows are short and linear ("new form entry, create contact, notify the team"), volume is modest, non-technical staff will build and maintain them, or you need an app only Zapier connects to.

**Choose Make when** workflows need branching, filtering, loops or reshaping data (such as splitting invoice line items), you want a visual map a trained staff member can follow, or you want EU hosting from a cloud service.

**Choose n8n when** workflows are long with many AI calls or custom code, data must stay on infrastructure you choose (including in Australia), and someone in the team or a support partner can maintain a server. Our [n8n page](/integrations/n8n) explains what we build and support on n8n.

## A decision list for your business

1. **Which apps must connect?** Confirm a maintained connector exists for your CRM, accounting system and job software.
2. **Where must the data live?** If you need Australian hosting, evaluate self-hosted n8n. If the US or EU is acceptable, all three remain open.
3. **Who will maintain it?** Favour the tool the person making changes finds easiest after an hour of trying it.
4. **How many steps and runs?** Multiply monthly runs by steps for each workflow, then price it on each model.
5. **What happens when it fails?** Check how each tool alerts you, retries and shows run history. Someone needs to see failures.
6. **What do you already pay for?** A tool your team already knows is often worth more than a cheaper one they would need to learn.

## Why the tool matters less than the process

Most failed automations fail because the process was unclear, not because of the platform. Nobody decided what happens with a duplicate contact, nobody owned the exceptions, and nobody wrote down which system holds the true record. Our post on [why AI automations fail](/blog/why-ai-automations-fail) covers this in detail. A clear process can be moved between tools. A messy one breaks in all of them.

## When this is not worth it

If your job software or accounting system already has a native integration that does what you need, such as ServiceM8 or Tradify syncing invoices to Xero, use it and skip the automation platform. If a workflow runs a handful of times a month, the subscription and upkeep will usually cost more than the time saved. And do not self-host n8n to save A$33 a month unless someone will patch and back up the server.

## Questions people ask

### Zapier, Make or n8n: which suits an Australian small business?

Zapier if non-technical staff will build simple workflows themselves. Make if you need branching or higher volume at lower cost. n8n if data must stay in Australia or workflows are long and technical, and you have someone to maintain it.

### Can n8n be self-hosted in Australia?

Yes. The Community Edition can run on any server, including an Australian region of AWS, Azure or Google Cloud, or a local provider. You are then responsible for security updates, backups and uptime.

### Can I move from Zapier to Make later?

Yes, but there is no import. You rebuild each workflow by hand in Make, test it alongside the old one, then switch off the Zap. Most triggers and actions have equivalents, so a short workflow takes an hour or two.

### Which is cheapest at high volume?

Usually self-hosted n8n (server cost only), then n8n Cloud or Make, then Zapier. The order depends on how many steps each workflow has, so price your actual workflows rather than relying on a general rule.

### Does Make or Zapier work with MYOB?

We found no official MYOB app on either in November 2026. You can still connect MYOB through its API using an HTTP or webhook step, or a third-party connector, but it takes more setup than Xero.

## Sources

- Zapier, [Pricing](https://zapier.com/pricing), viewed 30 November 2026
- Zapier, [Data privacy](https://zapier.com/legal/data-privacy), viewed 30 November 2026
- Make, [Pricing](https://www.make.com/en/pricing), viewed 30 November 2026
- Make Help Centre, [Organizations](https://help.make.com/organizations), viewed 30 November 2026
- Make Help Centre, [AI providers and data zones in Make](https://help.make.com/ai-providers-and-data-zones-in-make), created 31 August 2026
- Make, [Xero integration](https://www.make.com/en/integrations/xero), viewed 30 November 2026
- n8n, [Pricing](https://n8n.io/pricing/), viewed 30 November 2026
- n8n, [ServiceM8 integration](https://n8n.io/integrations/servicem8/), viewed 30 November 2026
- Federal Reserve, [AUD and EUR exchange rates (H.10, via FRED)](https://fred.stlouisfed.org/series/DEXUSAL), 20 November 2026
- OAIC, [Guidance on privacy and the use of commercially available AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products)

If you want a second opinion on which platform suits your systems, our [AI Operations Audit](/ai-operations-audit) maps up to two workflows and recommends one.
