---
title: "Missed-call text-back for Australian trades: how it works"
seoTitle: "Missed-call text-back for Australian trades"
date: "2026-08-19"
updated: "2026-12-03"
description: "How missed-call text-back works for Australian trades: the flow, SMS sender ID rules, why landlines miss out, Spam Act basics and when it pays for itself."
prompt: "How do I stop missing calls while I'm on the tools?"
answer: "Set up missed-call text-back, which sends an SMS to anyone whose call you did not answer, usually within a minute, asking what they need. It is one of the cheapest automations to run, with off-the-shelf apps at about A$39 to A$49 a month, but it only reaches callers on a mobile with their number showing, so it reduces lost calls rather than ending them."
keywords: "missed call text back, missed call text back australia, missed calls tradies, missed call sms, sms sender id register"
tags: ["Trades"]
readingTime: "8 min read"
author: "Shahzaib Bajwa"
area: "enquiries"
nextStep: "/tools/scorecard"
---

Missed-call text-back sends an SMS to anyone whose call you did not answer, usually within a minute, asking what they need. For an Australian trade business it is one of the cheapest automations to run, and it reaches only callers on a mobile with their number showing. Landlines and withheld numbers cannot get a text back, so it reduces lost calls rather than ending them.

## Why a missed call is usually a lost job

There is no published Australian measure of how callers behave when a business does not answer. The best figures are from the United States. In a CallRail survey of 1,000 US consumers (September 2025), 42% said they leave a voicemail, 21% said they immediately call another business, and 82% said they would call a competitor if a business does not answer. Invoca's US platform data (May 2024) found fewer than 3% of home services callers sent to voicemail leave a message.

Australian businesses report the same pain. In an OpenAI-commissioned survey of more than 1,000 Australian small business owners, 45% of construction respondents said they had lost potential work through slow response times ([Dynamic Business](https://dynamicbusiness.com/news/commbank-and-openai-are-betting-ai-can-fix-the-tradie-admin-problem), 6 September 2026).

The causes are ordinary. The owner is in a roof space, the office is on another call, or it is 6:30pm. A text-back gives the caller something to reply to before they ring the next number on the list.

## How the flow works

1. **A call goes unanswered.** Your phone system reports the missed call to a workflow tool (n8n, Make or Zapier), either by webhook or by forwarding unanswered calls to a number the workflow controls.
2. **The workflow checks the number.** Australian mobiles start with 04 (or +614). Anything else, including a landline, a 13 or 1300 number or a withheld number, gets no text and goes to a callback list.
3. **A text goes out straight away.** No AI is needed for this first message, only speed.
4. **The caller replies in their own words.** "Aircon's blowing warm air, two-storey in Joondalup" is typical.
5. **AI sorts the reply.** It reads the message and decides: urgent breakdown, routine job, quote request, existing customer or not a job. If it needs one more detail, it asks one question.
6. **Urgent jobs go to a person immediately.** No cooling for an elderly customer, a burst pipe, a gas smell or no power triggers a text or call to whoever is on call.
7. **Routine jobs become booking requests.** The details are written into ServiceM8, simPRO or your job software, and the office confirms the time.
8. **Everything is logged.** Each missed call, reply and outcome is recorded so you can count what the system recovers.

This is the pattern behind our [air conditioning enquiry response build](/work/hvac-enquiry-response-system), where missed calls, web forms and messages all land in one queue and the office confirms bookings.

## Landlines and withheld numbers cannot receive a text back

An SMS needs a mobile number to land on. Twilio, for example, rejects a text to an Australian landline with an error and does not deliver it. A withheld or private number gives the system nothing to send to.

Plan for this rather than ignoring it:

- Send landline and 13 or 1300 callers straight to a callback list with the time they rang.
- Change your voicemail greeting to say you will text back mobile callers within a minute, and ask everyone else to leave a number.
- Count these calls separately, so you know how much of the gap text-back cannot close. Commercial customers ringing from office landlines are the usual group missed.

## The SMS Sender ID Register, from 1 July 2026

A text can show a business name (an alphanumeric sender ID) or a phone number. Since 1 July 2026, businesses that send texts under a business name must register that name on the ACMA's SMS Sender ID Register, and texts from an unregistered sender ID are labelled "Unverified". You register through your telco or SMS provider, once for each sender ID you use. If you have an ABN, the sender ID must match your registered business name, company name, trademark or domain name. If you send only from a phone number, you do not need to do anything ([business.gov.au](https://business.gov.au/news/new-rules-for-businesses-sending-text-messages), 8 May 2026).

For text-back, send from an Australian mobile number. A business name is one-way, so customers cannot reply to it, which defeats the purpose. A mobile number also avoids the register altogether. If a text-back app sends under your business name by default, ask the vendor whether it has registered it, or switch it to a number.

## The Spam Act and your text-back

The [Spam Act 2003](https://www.legislation.gov.au/C2004A01214/latest/text) regulates commercial electronic messages, which need consent, must identify the sender and must offer a way to unsubscribe. A reply to the call someone just made is different from a promotional text, but the line is not always obvious. Name your business in every message, keep follow-ups about the job they called about, and do not add the number to marketing lists without consent. [business.gov.au](https://business.gov.au/online/promoting-your-business-by-email-or-text-messages) explains consent and unsubscribe rules in plain English. We are not lawyers, so get advice for your situation.

## What the first text should say

Short, from a person-sounding business, with one question:

"Hi, it's [business name] here, sorry we missed your call. What do you need a hand with, and is it urgent? Reply here and we'll sort it."

Avoid survey language and long lists of questions. Two or three exchanges is the limit before a person takes over. If your trade has a standard emergency list, build the sorting around detecting those words.

## What text-back costs in Australia

Prices from the vendors' own pages, checked on 3 December 2026. They change, so check before you sign up.

| Product | Type | Price | What is included |
| --- | --- | --- | --- |
| BizEdge | Text-back only | A$39, A$49 or A$69 a month plus GST | 50, 100 or 200 missed calls. Month to month |
| ServiceM8 Phone, Connect Plus | Phone system with an AI Phone Agent | $49 a month (currency and GST not stated) | 500 call minutes, then 8c a minute. After hours, the Phone Agent can text callers a booking form link or take a message |
| TalxIQ Basic | AI receptionist | A$49 a month including GST | 200 minutes, then 25c a minute |
| Custom set-up with bajwaa.dev | Text-back or answering connected to your job software | Build from A$3,500, optional support from A$490 a month, plus SMS and AI usage | Replies sorted by AI and written into ServiceM8, simPRO or your job software |

## When text-back is enough and when you need an AI receptionist

Text-back is enough when most of your callers ring from mobiles, can wait a few minutes for a reply, and describe the job well in a text. Many sole traders and small crews fit that, and an off-the-shelf app is the cheaper fix.

You need an [AI receptionist](/solutions/ai-receptionist) that answers the call when many callers ring from landlines or withhold their number, when urgent jobs need sorting from routine ones while the caller is still on the line, or when callers expect to talk rather than text. Our pages for [plumbing businesses](/industries/plumbing) and [electricians](/industries/electricians) show how that works when the person who answers the phone is also on the tools.

For cover over the Christmas and January break, see our [Christmas and January call cover guide](/blog/christmas-january-call-cover-australia), which compares text-back with an answering service and an AI receptionist.

## Hand over to a person early

Escalate straight away, not after a delay, when the reply mentions anything on your emergency list, asks about price, or has gone three messages without a clear answer. The AI sorts and routes. It does not quote, promise a time or argue. If you also want calls answered live, an AI receptionist is the next step up, and it reaches landline callers too.

## Worked example: when it pays for itself

This is a worked example using the assumptions in our missed-call model, not client figures. An air conditioning business misses 10 calls a week.

- 40% are new jobs it could still win: 4 calls.
- 40% of those book: 1.6 jobs a week.
- Average job A$900: 1.6 × A$900 = A$1,440 a week.
- Over 48 weeks: A$69,120 in jobs.
- At 30% gross margin: A$20,736 a year, or about A$1,728 a month, against running costs of about A$523 a month for a custom build with our support and usage. An off-the-shelf text-back app costs about A$39 to A$49 a month, but sends the text without sorting the replies.

Now the low case: 5 missed calls a week, 30% winnable, 30% booking and A$400 jobs. That is 5 × 0.3 × 0.3 = 0.45 jobs a week, A$180 a week, A$8,640 a year, and A$2,592 a year in gross profit. That does not cover A$523 a month, though it would cover an off-the-shelf app. Run your own numbers in the [missed-call calculator](/tools/missed-call-calculator).

## When this is not worth it

- **You miss only a few calls a week** and call them all back within the hour.
- **Most of your callers ring from landlines**, such as commercial and strata work. Live answering suits you better. Our [virtual receptionist vs AI receptionist comparison](/blog/virtual-receptionist-vs-ai-receptionist-australia) prices the options.
- **Your phone system already does it.** Check before building. ServiceM8 Phone, for example, lets staff text a booking form to a caller, and its AI Phone Agent can answer calls on higher plans.
- **Nobody will act on the replies.** A text-back that leads to a slow human reply just moves the delay.

## Questions people ask

### Can it text back missed calls from landlines?

No. A landline cannot receive an SMS in a useful way, and withheld numbers give nothing to send to. Put those calls on a callback list and say in your voicemail greeting that you will ring back.

### Do I need to register for the SMS Sender ID Register?

Only if you send texts under a business name instead of a phone number. For text-back you should send from a mobile number so customers can reply, and texts from an ordinary number do not need registering.

### Does it need AI?

The first text does not. AI helps once replies arrive, by sorting urgent from routine and pulling out the address and job type. Many businesses start with rules only and add AI later.

### How fast should the text go out?

Within a minute or two of the missed call, while the caller is still deciding who to ring next. After that it reads like a callback rather than a response.

### Will it work with ServiceM8 or simPRO?

Yes. The workflow can create a booking request or job through their APIs, with the customer's own words in the notes.

## Sources

- CallRail, "Missed calls cost businesses more than ever", 25 September 2025 (US data, n=1,000): https://www.callrail.com/blog/missed-calls-cost-businesses-more-than-ever
- Invoca, "How much do missed sales calls cost home services businesses", 23 May 2024 (US data): https://invoca.com/blog/how-much-missed-sales-calls-cost-home-services-businesses
- Dynamic Business, OpenAI-commissioned survey of Australian SMBs, 6 September 2026: https://dynamicbusiness.com/news/commbank-and-openai-are-betting-ai-can-fix-the-tradie-admin-problem
- business.gov.au, "New rules for businesses sending text messages", 8 May 2026: https://business.gov.au/news/new-rules-for-businesses-sending-text-messages
- business.gov.au, Promoting your business by email or text messages, viewed 30 November 2026: https://business.gov.au/online/promoting-your-business-by-email-or-text-messages
- Spam Act 2003, Federal Register of Legislation: https://www.legislation.gov.au/C2004A01214/latest/text
- ServiceM8, ServiceM8 Phone (AU), viewed 3 December 2026: https://www.servicem8.com/au/phone
- ServiceM8 help centre, introducing the ServiceM8 Phone Agent, viewed 3 December 2026: https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-phone-agent/introducing-the-servicem8-phone-agent
- BizEdge, pricing (AUD plus GST), viewed 3 December 2026: https://bizedge.com.au
- TalxIQ, pricing (AUD including GST), viewed 3 December 2026: https://talxiq.com.au/pricing

To see the same flow working for an air conditioning business, read the [enquiry response case study](/work/hvac-enquiry-response-system).
