---
title: "How to use GPT-4o and newer OpenAI models in Make.com"
seoTitle: "How to use GPT-4o and OpenAI models in Make"
date: "2025-03-22"
updated: "2026-12-03"
description: "Connect OpenAI to Make.com step by step: which models replaced GPT-4o, module setup, prompts, AUD running costs and where your data is processed."
prompt: "How do I use GPT-4o or a newer OpenAI model in Make.com, and what will it cost?"
answer: "Add the OpenAI app to a Make scenario, connect it with an API key and choose the Generate a response module. GPT-4o is no longer in Make's model list as of November 2026, so pick a current model. Summarising 600 emails a month costs from under A$1 to about A$5.50 a month in OpenAI fees, depending on the model."
keywords: "how to use gpt-4o in make.com, make.com openai module, connect openai to make, make openai generate a response, openai make cost"
tags: ["Tools", "Integrations"]
readingTime: "9 min read"
author: "Shahzaib Bajwa"
area: "general"
nextStep: "/community"
---

To use OpenAI in Make.com, add the OpenAI app to a scenario, connect it with an API key from your OpenAI account, choose the "Generate a response" module and pick a model. GPT-4o itself is no longer in the model list of Make's OpenAI app as of November 2026, so pick a current model instead. For a typical small business task, such as summarising 600 emails a month, the OpenAI cost ranges from under A$1 to about A$5.50 a month depending on the model.

We checked Make's OpenAI documentation and OpenAI's pricing page on 30 November 2026.

## What happened to GPT-4o in Make

Make's changelog says OpenAI retired older models on 23 October 2026 and Make removed them from its OpenAI app. Scenarios still set to a retired model stop running, and the fix is to [select a current, supported model](https://help.make.com/openai-model-transition-anthropic-claude-browser-use-toolset-and-other-app-updates-and-fixes). Make's [OpenAI module documentation](https://apps.make.com/openai-modules) now lists the GPT-6.2, GPT-6.1, GPT-6, GPT-5.6, GPT-5.5, GPT-5.4, GPT-5.2, GPT-5.1 and GPT-5 families, and does not list GPT-4o or GPT-4o mini.

If you followed an older version of this guide and your scenario has stopped, open the OpenAI module, change the Model field and run it once to check the output.

## What you need before you start

1. **An OpenAI API account.** Sign in at platform.openai.com, add billing, then go to API keys and create a key. API usage is billed separately from any ChatGPT subscription.
2. **A Make account.** The free plan includes 1,000 credits a month, enough to build and test. Create a new scenario to follow along.
3. **A trigger to test with.** A Google Sheet, a form or a Gmail label works well. If you use HubSpot, ServiceM8 or Xero, Make has apps for those too, but the steps below use a generic trigger.

## Step by step: add the OpenAI module to a scenario

1. In your scenario, click **+** to add a module.
2. Search for **OpenAI** and choose the official OpenAI app.
3. Select **Generate a response** (in the Responses and Conversations group). Make recommends it for some newer model and tool-calling combinations that the older module does not support. **Generate a completion** still exists for chat-style requests.
4. **Connection:** create a new connection to your OpenAI account and paste your API key.
5. **Model:** pick from the dropdown. The list depends on what your OpenAI account can access.
6. **Instructions and input:** put your fixed instructions in the instructions or system field, and map the changing data from earlier modules into the input field, for example `{{1.company_name}}` or the email body.

Click **Run once** and check the module output. The response text can then be mapped into the next module, such as a CRM update, a Slack message or a Gmail draft.

There is also a **Simple text prompt** module that needs no OpenAI account. It runs on Make's own AI provider and is billed in Make credits by token count instead of on your OpenAI bill. On free plans and trials it only offers GPT-5 nano.

## Choosing a model to replace GPT-4o and GPT-4o mini

Prices are OpenAI's standard rates per million tokens, in US dollars, from its [pricing page](https://developers.openai.com/api/docs/pricing).

| If you used | Consider | Input / output per 1M tokens | Good for |
| --- | --- | --- | --- |
| GPT-4o mini (US$0.15 / US$0.60) | GPT-6 Luna | US$0.10 / US$0.50 | Classifying, extracting fields, short summaries, high volume |
| GPT-4o mini | GPT-5.4 mini | US$0.75 / US$4.50 | Slightly harder extraction where the smallest model misses |
| GPT-4o (US$2.50 / US$10) | GPT-6.1 Terra | US$1.00 / US$5.00 | Drafting replies, longer summaries |
| GPT-4o | GPT-6.2 Sol | US$2.00 / US$10.00 | Complex instructions, client-facing copy |

Start with the smallest model and move up only for the steps where you see quality problems. Most scenarios need a strong model in one step at most.

## Writing prompts inside Make

- **Be specific about the job.** "You read customer enquiries for an air conditioning business and decide whether each is a quote request, a service booking or something else" beats "You are a helpful assistant."
- **Define the output.** "Output only valid JSON with keys: category, suburb, urgency, summary."
- **Limit length.** "Summary under 40 words."
- **Keep data out of the instructions.** Put the changing content (the email body, the lead details) in the input, and keep the instructions fixed. This also helps with cached input pricing, which is much cheaper on repeat instructions.

## Handling the output

- **JSON:** if you asked for JSON, add a **JSON > Parse JSON** module after OpenAI, map the response text into the JSON string field, then map the parsed fields into your next step.
- **Plain text:** use a Text parser or Set variable module to pull out the part you need.
- **Errors:** add an error handler route on the OpenAI and parser modules. Send failures to an email or Slack alert, or to a "manual review" sheet, so nothing disappears silently.

## Three starter scenarios

These use the same stack as the original guide. Swap the trigger and final step for the tools you run.

1. **Research:** new CRM lead, then fetch the company website text, then OpenAI (enrichment prompt with that text), then Parse JSON, then update the CRM record. Give the model the website text and tell it to use only that, or it will invent details. Our [Clay, Apollo and Sales Navigator comparison](/blog/clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach) covers the research step and the Spam Act rules for what you do with it.
2. **Summarise:** new document or sheet row, then OpenAI ("Summarise the following in three bullets"), then a Notion page or Slack message.
3. **Write:** new qualified lead, then OpenAI (reply draft using the enquiry details), then a Gmail draft for a person to review and send.

## What it costs in AUD: a worked example

Assumptions, for illustration only: 600 customer emails a month, each about 1,500 tokens in (instructions plus email) and 300 tokens out (category and a short summary). Exchange rate US$0.66 per Australian dollar (20 November 2026). OpenAI prices exclude GST.

**With your own OpenAI key (Generate a response module):**

- Tokens: 600 × 1,500 = 900,000 in, and 600 × 300 = 180,000 out.
- GPT-6 Luna: 0.9 × US$0.10 + 0.18 × US$0.50 = US$0.18, about **A$0.27 a month**.
- GPT-6.2 Sol: 0.9 × US$2.00 + 0.18 × US$10.00 = US$3.60, about **A$5.45 a month**.
- Make credits: most actions use one credit, so the OpenAI step adds about 600 credits a month on top of the other modules.

**With Make's built-in AI (Simple text prompt module):** Make's documentation converts tokens to credits per model.

- GPT-6 Luna (9,040 input and 1,808 output tokens per credit): 1,500 ÷ 9,040 + 300 ÷ 1,808 ≈ 0.33 credits per email, about **200 credits a month**.
- GPT-6.2 Sol (452 input and 90 output tokens per credit): 1,500 ÷ 452 + 300 ÷ 90 ≈ 6.7 credits per email, about **4,000 credits a month**.

The model choice changes the cost twentyfold, and a small model is enough for sorting and short summaries. The platform subscription and the time to maintain the scenario will usually cost more than the AI itself. Our [ROI calculator](/tools/roi-calculator) helps you check whether the time saved covers both.

## Where your data is processed

This matters if your scenarios handle customer names, phone numbers or health details.

- **Make** stores and runs your scenarios in the US or the EU, chosen when the organisation is created and [not changeable later](https://help.make.com/organizations). There is no Australian region.
- **Make's built-in AI provider** processes all OpenAI models in the US, even for EU organisations, according to Make's page on [AI providers and data zones](https://help.make.com/ai-providers-and-data-zones-in-make).
- **Your own OpenAI connection** sends data to OpenAI's standard API, outside Australia. OpenAI says API data is [not used to train its models](https://developers.openai.com/api/docs/guides/your-data) unless you opt in, and abuse monitoring logs are kept for up to 30 days.
- **Processing in Australia** is possible on OpenAI's side, with limits. Its [data residency guide](https://developers.openai.com/api/docs/guides/data-residency) lists an Australian endpoint (au.api.openai.com). In-region processing covers only GPT-6 Luna, through the Responses and Chat Completions endpoints, on standard pay-as-you-go. Your organisation must be approved through OpenAI sales, the region is set per project, and OpenAI charges a 10% uplift on residency endpoints for models released on or after 5 March 2026.

We could not confirm that Make's OpenAI app can be pointed at the Australian endpoint. Make's HTTP module can call any URL, so a request to au.api.openai.com with a project key is possible, but the data still passes through Make's US or EU servers on the way. If data must stay in Australia end to end, self-hosted n8n in an Australian region is the more realistic option. Our [n8n, Make and Zapier comparison](/blog/n8n-vs-make-vs-zapier-australia) covers that, and our [n8n consultant page](/integrations/n8n) explains self-hosting costs and who maintains the server.

The OAIC's guidance on [privacy and commercially available AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products) covers disclosing personal information overseas (APP 8). Get advice for your situation if you handle health or other sensitive information.

## When this is not worth it

If a task happens a few times a week, pasting it into ChatGPT or Copilot is cheaper than building and maintaining a scenario. If your CRM or job software already has a built-in AI feature that does the same job, such as Xero's JAX or ServiceM8's AI helpers, try that first. And if every output needs heavy editing, fix the process and the prompt before automating anything.

## Questions people ask

### Do I need coding experience to use OpenAI in Make?

No. You map fields between modules and write clear instructions. The OpenAI module makes the API call for you. Reading JSON output and adding an error route are the two skills worth learning.

### Is GPT-4o still available in Make?

Not in the OpenAI app's model list as of November 2026. Make removed older models on 23 October 2026 after OpenAI retired them. GPT-6.1 Terra or GPT-6.2 Sol cover what GPT-4o was used for, and GPT-6 Luna replaces GPT-4o mini for high-volume work at a lower price.

### Can I use Claude or another model in Make?

Yes. Make has an Anthropic Claude app, and the HTTP module can call any provider with an API. Keep the same instructions and JSON output so the rest of the scenario does not change.

### Is it safe to send customer data to OpenAI through Make?

API data is not used for training by default, but it is processed overseas by both Make and OpenAI. Send only the fields the task needs, check your privacy policy covers overseas disclosure, and get advice if the data is sensitive.

### How do I avoid rate limits and surprise bills?

Set a monthly budget limit in your OpenAI account, add a short delay inside loops, and use the smallest model that works. A 429 error in Make usually means your OpenAI account is out of credit or over its monthly budget.

## Sources

- Make Help Centre, [OpenAI model transition and other app updates](https://help.make.com/openai-model-transition-anthropic-claude-browser-use-toolset-and-other-app-updates-and-fixes), 30 October 2026
- Make, [OpenAI modules documentation](https://apps.make.com/openai-modules), viewed 30 November 2026
- Make Help Centre, [AI providers and data zones in Make](https://help.make.com/ai-providers-and-data-zones-in-make), created 31 August 2026
- Make Help Centre, [Organizations](https://help.make.com/organizations), viewed 30 November 2026
- Make, [Pricing](https://www.make.com/en/pricing), viewed 30 November 2026
- OpenAI, [API pricing](https://developers.openai.com/api/docs/pricing), viewed 30 November 2026
- OpenAI, [Data residency](https://developers.openai.com/api/docs/guides/data-residency), viewed 30 November 2026
- OpenAI, [Data controls in the OpenAI platform](https://developers.openai.com/api/docs/guides/your-data), viewed 30 November 2026
- Federal Reserve, [AUD exchange rate (H.10, via FRED)](https://fred.stlouisfed.org/series/DEXUSAL), 20 November 2026
- OAIC, [Guidance on privacy and the use of commercially available AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products)

If you would rather have a scenario like this built and documented inside your own systems, see our [business process automation](/solutions/business-process-automation) page.
