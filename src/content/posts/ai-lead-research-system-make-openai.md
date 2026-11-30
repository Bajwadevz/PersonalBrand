---
title: "AI lead research with Make and OpenAI for Australian B2B teams"
seoTitle: "AI lead research with Make and OpenAI"
date: "2025-01-10"
updated: "2026-11-30"
description: "Build an AI lead research workflow in Make and OpenAI that briefs your CRM before each call, with AUD costs and the Spam Act rules for outreach."
keywords: "ai lead research automation, make.com openai crm, lead enrichment australia, b2b prospecting spam act, ai sales research workflow"
tags: ["CRM", "Compliance"]
readingTime: "10 min read"
author: "Shahzaib Bajwa"
---

An AI lead research workflow takes each new account in your CRM, reads the company's own website, and writes a short brief back into the record before anyone calls. With Make and OpenAI it costs a few dollars a month in AI usage for a couple of hundred accounts. Research is the easy part legally. The Spam Act 2003 decides what you can do with the results, so the outreach rules are in this guide too.

This is the build for B2B teams: businesses that sell to other businesses, such as commercial cleaning, equipment suppliers, IT services or trades doing commercial work. It assumes a CRM such as HubSpot, Pipedrive or Airtable that Make can watch and update.

## What the workflow does

When a new company record appears in your CRM, the scenario:

1. Picks up the record and its website address.
2. Fetches the text of the company's homepage (or "about" page).
3. Sends that text to an OpenAI model with instructions to summarise it into fixed fields.
4. Writes the brief back into the same CRM record.

The rep opens the record and sees what the company does, who it serves, where it operates and a suggested reason to get in touch. Nothing is sent to the prospect.

## Why the model must be given the source text

The original version of this guide asked the model to find "recent news" from a company name alone. Do not do that. A language model with no web access does not look anything up. It produces something plausible, and for small Australian businesses that is often wrong. Give it the company's own words to work from, tell it to use only that text, and have it answer "Unknown" when the text does not say.

## Tools you need

| Tool | Role |
| --- | --- |
| [Make](https://www.make.com/en/pricing) | Runs the scenario: trigger, fetch, AI step, CRM update |
| OpenAI API | Turns the website text into a structured brief |
| Your CRM | HubSpot, Pipedrive, Airtable or any system Make can watch and update |

Add four custom fields to your company records first: Research summary, Services, Locations and Suggested opener.

## Step by step in Make

### 1. Trigger on a new company

Add your CRM's watch module (for example HubSpot's watch for new records, or Airtable's Watch records on your Accounts table). If your CRM has no Make app, use a webhook. Map at least the record ID and the website domain.

Add a filter so only records with a website continue.

### 2. Fetch the website text

Add **HTTP > Make a request** with the method GET and the URL set to the company's website. Then add **Text parser > HTML to text** to strip the page down to readable text. Cut it to the first few thousand characters with a text function so you are not paying to send menus and footers.

### 3. Send it to OpenAI

Add **OpenAI > Generate a response** (or call OpenAI's API from an HTTP module if you prefer). Choose a mid-sized model; GPT-6.1 Terra is a reasonable starting point for summarising web pages. Use instructions like:

```
You research Australian businesses for a B2B sales team.
Use only the website text provided. Do not use outside knowledge. Do not guess.
Return JSON with these keys:
- summary: one sentence on what the company does
- services: up to five services, comma separated
- locations: cities, states or regions it says it serves, or "Unknown"
- customers: who it says it serves, or "Unknown"
- opener: one sentence a salesperson could use to start a relevant conversation, based only on the text
If the text does not answer a field, use "Unknown". Output only JSON.
```

Map the website text into the input field.

### 4. Parse and write back

Add **JSON > Parse JSON**, then your CRM's update module for the same record ID. Map each field. Add an error route on the HTTP and OpenAI modules that tags the record "Research failed" so a person can look at it, because some websites block automated requests.

Run it on ten companies you know well and check every brief against what you know. Tighten the instructions until the briefs are dull and accurate. Dull and accurate is the goal.

## What it costs in AUD: a worked example

Assumptions, for illustration only: 200 new accounts a month. Each request sends about 4,000 tokens of website text and instructions and gets about 400 tokens back. GPT-6.1 Terra at US$1.00 per million input tokens and US$5.00 per million output tokens. Exchange rate US$0.66 per Australian dollar (20 November 2026).

- Input: 200 × 4,000 = 800,000 tokens × US$1.00 per million = US$0.80.
- Output: 200 × 400 = 80,000 tokens × US$5.00 per million = US$0.40.
- **OpenAI total: US$1.20, about A$1.80 a month.**
- Make: about five modules × 200 runs = 1,000 credits, plus the trigger's checks, so a paid plan.

If the brief saves a rep 10 minutes per account, that is 200 × 10 = 2,000 minutes, about 33 hours a month. The AI cost is a rounding error. The real costs are the Make plan, building it and someone checking the briefs.

For a larger version of this pattern, see our [AI lead research pipeline case study](/work/ai-lead-research-pipeline), built for a US mid-market sales team with a person approving every brief.

## The Spam Act: what you can do with the research

Researching a company is not regulated by the Spam Act. Sending it a commercial email or SMS is. The [Spam Act 2003](https://www.legislation.gov.au/C2004A01214/latest/text) sets three rules for commercial electronic messages, and business.gov.au summarises them in its guide to [promoting your business by email or text](https://business.gov.au/online/promoting-your-business-by-email-or-text-messages):

- **Consent.** You need express consent (they agreed to hear from you) or inferred consent (for example, an existing business relationship where they would reasonably expect your marketing). Keep a record of who consented, when and how.
- **Identify yourself.** Each message must say clearly who sent it and how to contact you.
- **Unsubscribe.** Every message needs a simple, free way to opt out, and you must act on it within five working days.

Points that matter for B2B teams:

- **Published business addresses.** The Act has a narrow exception where an address is conspicuously published, for example on a company website, and your message relates to the person's role or the business. It does not apply if the publication says the owner does not want marketing. Read the exception carefully before relying on it.
- **Harvested lists.** The Act prohibits using address-harvesting software, and using lists built with it, to send commercial messages. A tool that scrapes every email address off websites puts you in that territory.
- **Penalties are real.** In November 2026 the ACMA announced that [SpinTel paid a A$653,000 penalty](https://www.acma.gov.au/articles/2026-11/spintel-pays-653k-penalty-spamming-former-customers) for messages sent to former customers.
- **Branded SMS.** From 1 July 2026, branded SMS sender IDs need to be on the SMS Sender ID Register, or telcos may mark them "Unverified".

Phone calls are covered separately, by the Do Not Call Register Act and the telemarketing industry standard.

## The Privacy Act

If your business is covered by the Privacy Act (generally turnover over A$3 million, plus some smaller businesses such as health providers), the [Australian Privacy Principles](https://www.oaic.gov.au/privacy/australian-privacy-principles) apply to personal information in your CRM, including information about individual contacts you collect from websites. APP 7 sets rules for direct marketing, including a simple way to opt out. Keep the research focused on the company rather than profiling individuals. Our checklist on [automated decisions and the Privacy Act](/blog/privacy-act-automated-decisions-small-business) covers the transparency rules that start on 10 December 2026, which can apply if you use AI to score or rank leads.

We are not lawyers. Get advice for your situation before you start any outbound programme.

## When this is not worth building

If you add fewer than 20 new accounts a month, a rep with a chat assistant can do the same research by hand. If your best leads come from referrals and inbound enquiries, spend the effort on replying faster instead. And if your sales team will not open the CRM before calling, the brief will sit unread.

## Questions people ask

### Can AI find recent news about a company?

Only if you give it a source. A model with no web access will invent news. Either fetch the company's website or a news source in the workflow, or use a tool with a web search step, and tell the model to use only what it is given.

### Is it legal to email businesses whose address is on their website?

Sometimes. The Spam Act's conspicuous publication exception can apply when the message relates to the person's role or the business, and the publication does not say they do not want marketing. Every message still needs to identify you and include an unsubscribe. Get advice before relying on it.

### Can I use Claude instead of OpenAI?

Yes. Make has an Anthropic Claude app, and the rest of the scenario does not change if you keep the same instructions and JSON output.

### Do I need HubSpot for this?

No. Any CRM or database that Make can watch and update works, including Pipedrive and Airtable. If yours has no Make app, a webhook and an API call do the same job.

## Sources

- Spam Act 2003, [Federal Register of Legislation](https://www.legislation.gov.au/C2004A01214/latest/text), current compilation viewed 30 November 2026
- business.gov.au, [Promoting your business by email or text messages](https://business.gov.au/online/promoting-your-business-by-email-or-text-messages), viewed 30 November 2026
- ACMA, [SpinTel pays A$653k penalty for spamming former customers](https://www.acma.gov.au/articles/2026-11/spintel-pays-653k-penalty-spamming-former-customers), November 2026
- OAIC, [Australian Privacy Principles](https://www.oaic.gov.au/privacy/australian-privacy-principles)
- Make, [Pricing](https://www.make.com/en/pricing) and [OpenAI modules](https://apps.make.com/openai-modules), viewed 30 November 2026
- OpenAI, [API pricing](https://developers.openai.com/api/docs/pricing), viewed 30 November 2026
- Federal Reserve, [AUD exchange rate (H.10, via FRED)](https://fred.stlouisfed.org/series/DEXUSAL), 20 November 2026

If you want research like this built into your CRM, see our [CRM automation](/solutions/crm-automation) page.
