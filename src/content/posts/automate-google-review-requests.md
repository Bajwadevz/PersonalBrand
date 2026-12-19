---
title: "How to automatically ask for a Google review after each job"
seoTitle: "Automate Google review requests after each job"
date: "2026-12-19"
updated: "2026-12-20"
description: "Automate Google review requests after each job: ServiceM8's built-in feedback automation, simPRO apps, review tools with prices, and Google's rules."
keywords: "automate google review requests, google review request sms, servicem8 google reviews, simpro google reviews, ask customers for google reviews automatically"
tags: ["Trades", "Tools"]
readingTime: "7 min read"
author: "Shahzaib Bajwa"
prompt: "I run a trade business on ServiceM8 or simPRO. How do I automatically ask every customer for a Google review after the job?"
answer: "On ServiceM8, switch on Customer Feedback automation and paste in your Google review link: it texts or emails each customer after their invoice is paid. simPRO uses marketplace apps such as Shout About Us, which send when a job is marked Completed. Ask every customer, not only happy ones, and offer nothing in return."
area: "customer-service"
nextStep: "/ai-implementation#customer-service"
---

If you use ServiceM8, switch on its Customer Feedback automation and paste in your Google review link. It then texts or emails each customer after their invoice is paid, and the link goes straight to your Google review page. simPRO does it through marketplace apps such as Shout About Us, which send the request when a job is marked Completed. Whatever tool you use, ask every customer, not only the happy ones, and offer nothing in return, because Google's policy forbids both.

Everything below was checked on the vendors' and regulators' own pages on 19 December 2026. Features and prices change, so check the linked page before you set anything up.

## Step 1: get your Google review link

Every method below needs the link that opens the review box for your business. Google's help page on [creating a review link or QR code](https://support.google.com/business/answer/16816815?hl=en) gives the steps: go to your business listing, choose Read reviews, then Get more reviews, and copy the link. You can download a QR code there too, but Google says QR codes can only be generated on a computer browser, not on mobile devices.

## How to do it in ServiceM8

ServiceM8 has this built in. Its help article on [Customer Feedback automation](https://support.servicem8.com/help-center/servicem8-add-ons/automation/customer-feedback-automation) describes how it works:

- It asks for feedback after the customer has paid their invoice, not when the job is marked done.
- It sends by email, SMS or both, and you choose how long to wait after payment.
- It skips invoices of $0 or less, and only sends if the customer has not already given feedback for that job.
- Emails go out from the staff member who sent the invoice.

To send customers to Google rather than ServiceM8's own feedback form, follow ServiceM8's [Google and Facebook reviews article](https://support.servicem8.com/help-center/servicem8-add-ons/customer-feedback/how-to-request-google-and-facebook-reviews-with-the-customer-feedback-add-on): in ServiceM8 online, go to Settings, then Feedback, and paste your Google review link. From then on, all automated feedback requests go straight to Google. ServiceM8 also says it is good practice to get the client's permission before asking for a public review, so mention it when you finish the job.

The paid-invoice trigger is a good default for a trade business. A customer still waiting on a callback or disputing a bill is not someone you want to send to Google that day.

ServiceM8's pages did not list a separate price for the feature or its SMS, so check your plan's SMS costs in your account. Our [ServiceM8 page](/integrations/servicem8) covers what else it automates on its own.

## How to do it in simPRO

We found no built-in review request in simPRO. Its marketplace has an [online reviews category](https://marketplace.simprogroup.com/t/integration-type/customer-service-and-experience/online-reviews) listing apps such as betterbunch and Shout About Us.

[Shout About Us](https://marketplace.simprogroup.com/apps/shout-about-us) connects to simPRO with a webhook and sends review requests by email, SMS or both once a job is moved to Completed. The listing shows no price, so ask the vendor. Its trigger is job completion, not payment. If you only want to ask customers who have paid, ask the vendor whether it can wait for the invoice, or plan for a custom step. Our [simPRO page](/integrations/simpro) covers what simPRO does itself.

## Tradify and other job software

We could not confirm from Tradify's own pages that it sends review requests. Ask Tradify support before you buy anything. If your job software has no built-in option, the usual routes are a review tool that connects to it, or a small workflow that watches for paid invoices in Xero or MYOB and sends the request.

## Review tools and what they cost

| Option | Works with | Sends | Trigger | Price as published | Source |
| --- | --- | --- | --- | --- | --- |
| ServiceM8 Customer Feedback | ServiceM8 | SMS, email or both, straight to Google | Invoice paid | No separate price listed | [ServiceM8 help](https://support.servicem8.com/help-center/servicem8-add-ons/automation/customer-feedback-automation) |
| Shout About Us | simPRO | SMS, email or both | Job moved to Completed | Not listed | [simPRO marketplace](https://marketplace.simprogroup.com/apps/shout-about-us) |
| Word of Mouth Pro (Australian) | Shows ServiceM8, Xero and Zapier as synced | SMS and email review requests | Completed jobs synced from your job software, as the page describes it | Pro plan A$1,290 a year inc GST, with 50 SMS credits a month | [Word of Mouth](https://www.wordofmouth.com.au/pro) |
| NiceJob | Integrations included, job software not named on the pricing page | SMS and email review requests | Completed jobs, as the page describes integrations | Starter US$95 a month, Pro US$135 a month | [NiceJob pricing](https://get.nicejob.com/pricing) |
| Zapier as the connector | Your job software and a review tool | Whatever the review tool sends | Your choice | Free for 100 tasks a month; Professional from US$19.99 a month billed annually | [Zapier pricing](https://zapier.com/pricing) |
| Custom build with us | Your job software, Xero or MYOB | SMS or email in your wording | Your rules, such as invoice paid | From A$3,500, support optional from A$490 a month | bajwaa.dev |

All prices read on 19 December 2026. NiceJob shows US dollars and does not state GST. Zapier shows US dollars by default.

## Worked example: built-in feature or a paid tool

This is a worked example, not a client result. Assumptions: you already use ServiceM8, and you are choosing between its built-in feature and Word of Mouth's Pro plan at its published price, which includes GST and 50 SMS credits a month.

- ServiceM8 Customer Feedback: no separate fee on ServiceM8's pages, so the extra cost is your SMS usage.
- Word of Mouth Pro: A$1,290 a year inc GST.

Over two years that is A$2,580 for a tool that sends review requests your job software already sends. A paid tool earns its place when it does something the built-in feature cannot, such as covering software with no review option, or reporting across several locations. If it does not, start with what you already pay for.

## The rules: who you can ask and what you can offer

Google's [user generated content policy](https://support.google.com/contributionpolicy/answer/7400114?hl=en) says businesses must not discourage negative reviews or "selectively solicit positive reviews". A set-up that asks customers how they rated the job and only sends the happy ones to Google would fall foul of that wording. The same page bans payment, discounts or free goods in return for a review, and says staff should not be asked to collect a set number of reviews.

In Australia, the ACCC's page on [online reviews](https://www.accc.gov.au/business/advertising-and-promotions/online-reviews-for-product-and-services) says suppressing or editing negative reviews can be misleading, and that incentives risk breaching the law. For marketing SMS and email, ACMA's guidance on [avoiding spam](https://www.acma.gov.au/avoid-sending-spam) covers consent, identifying your business and an unsubscribe option. ACMA does not say whether a review request is a commercial message, so name your business in every message, include a way to opt out, and get advice for your situation. This section is general information, not legal advice.

## When this is not worth it

If you finish a handful of jobs a month, a personal text from you with the review link, sent the evening the job is paid, does the same thing for nothing. Automation pays when the volume means requests get forgotten. It also will not fix a reputation problem: if customers are unhappy, more requests bring more honest reviews about it. And a paid review tool is rarely worth it if your job software already sends the request.

## Questions people ask

### How long after a job should I ask for a Google review?

Soon enough that the job is fresh, and after the customer has paid. ServiceM8 sends after payment and lets you choose how long to wait. We found no timing rule in Google's policy, so pick a delay and keep it the same for every customer.

### Can I give a customer a discount for leaving a Google review?

No. Google's policy bans payment, discounts or free goods in exchange for a review, and its help page calls it fake engagement. The ACCC also says incentives risk breaching the law.

### Can I only ask happy customers for a review?

Not under Google's policy, which bans selectively soliciting positive reviews. Ask every customer the same way, and deal with a complaint directly when one comes back.

### Does ServiceM8 send Google review requests automatically?

Yes. Customer Feedback automation sends an SMS, an email or both after the invoice is paid. Once you add your Google review link in Settings, then Feedback, the request goes straight to Google.

### Do reviews matter to Australian customers?

In a Capterra survey of 258 Australian online shoppers, run in January 2020, 98% said they read online reviews before buying. Of those who had left a review, 56% did so because the seller prompted them. It is an old and small survey, so treat it as a rough guide.

## Sources

- Google, [Create a Google link or QR code to request reviews](https://support.google.com/business/answer/16816815?hl=en), viewed 19 December 2026
- Google, [Maps user generated content policy](https://support.google.com/contributionpolicy/answer/7400114?hl=en), viewed 19 December 2026
- ServiceM8 help, [Customer Feedback Automation](https://support.servicem8.com/help-center/servicem8-add-ons/automation/customer-feedback-automation), viewed 19 December 2026
- ServiceM8 help, [How to request Google and Facebook reviews with the Customer Feedback add-on](https://support.servicem8.com/help-center/servicem8-add-ons/customer-feedback/how-to-request-google-and-facebook-reviews-with-the-customer-feedback-add-on), viewed 19 December 2026
- simPRO, [Shout About Us marketplace listing](https://marketplace.simprogroup.com/apps/shout-about-us) and [online reviews category](https://marketplace.simprogroup.com/t/integration-type/customer-service-and-experience/online-reviews), viewed 19 December 2026
- Word of Mouth, [Word of Mouth Pro](https://www.wordofmouth.com.au/pro), viewed 19 December 2026
- NiceJob, [Pricing](https://get.nicejob.com/pricing), viewed 19 December 2026
- Zapier, [Pricing](https://zapier.com/pricing), viewed 19 December 2026
- ACCC, [Online reviews for products and services](https://www.accc.gov.au/business/advertising-and-promotions/online-reviews-for-product-and-services), modified 26 November 2026, viewed 19 December 2026
- ACMA, [Avoid sending spam](https://www.acma.gov.au/avoid-sending-spam), viewed 19 December 2026
- Capterra Australia, [How important are online reviews to Australian customers](https://www.capterra.com.au/blog/1266/how-important-online-reviews-australian-customers), published 28 January 2020, updated 15 November 2022

If your job software has no review option and you want the request sent on your own rules, our [lead follow-up service](/solutions/lead-follow-up) covers the messages we set up after the first enquiry, and the free 20-minute call is the place to ask.
