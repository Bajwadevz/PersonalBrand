---
title: "Booking jobs by SMS with n8n, Twilio and Google Calendar in Australia"
seoTitle: "SMS booking with n8n, Twilio and Calendar"
date: "2026-08-17"
updated: "2026-11-30"
description: "Step by step: an SMS booking workflow with n8n, Twilio and Google Calendar, set up for Australian mobile numbers, Twilio costs and Spam Act consent."
prompt: "How do I let customers book jobs by SMS using n8n, Twilio and Google Calendar?"
answer: "Twilio gives you an Australian mobile number that sends and receives SMS, n8n runs the logic and an AI step, and Google Calendar holds the bookable slots. The workflow asks one or two questions, offers open times, confirms the booking and logs it. At about 200 conversations a month, Twilio usage is roughly $54 a month, before n8n and AI model costs."
keywords: "n8n twilio google calendar, sms booking workflow, ai booking workflow, twilio australia sms, n8n booking automation"
tags: ["Tools", "Integrations"]
readingTime: "9 min read"
author: "Shahzaib Bajwa"
area: "bookings"
nextStep: "/ai-implementation#bookings"
---

You can build a workflow that books jobs by text message using three tools: Twilio for an Australian mobile number that sends and receives SMS, n8n to run the logic and an AI step, and Google Calendar to hold the bookable slots. A customer texts, the workflow asks one or two questions, offers open times, confirms the booking and logs it. At about 200 conversations a month, Twilio usage comes to roughly $54 a month on its published price list, before n8n and AI model costs.

If you already use ServiceM8 or simPRO, the same workflow can write the booking into your job software instead of a calendar.

## What the workflow does

A customer texts your business mobile, or replies to a missed-call text. Within seconds the workflow replies, asks what they need, checks the calendar for open slots, offers two or three, confirms the one they pick and creates the calendar event with their details. Anything urgent or unusual goes to a person.

This is the booking half of a lead response system. The intake half, which catches missed calls and web forms, is covered in [missed-call text-back for Australian trades](/blog/missed-call-text-back-systems-home-services).

## The stack

- **Twilio** sends and receives the texts through an Australian mobile number.
- **n8n** receives each message by webhook, keeps track of the conversation, calls an AI model, checks the calendar and sends replies. You can use n8n Cloud or run the self-hosted version on an Australian server. See [n8n's pricing page](https://n8n.io/pricing/) for current plans.
- **Google Calendar** holds your bookable time, and most owners already know how to use it.

Make or Zapier can do the same job. Our [comparison of n8n, Make and Zapier](/blog/n8n-vs-make-vs-zapier-australia) covers the differences. If you would rather have it set up and looked after for you, see our [n8n set-up and support page](/integrations/n8n).

## Australian setup: the number

- **Buy an Australian mobile number, not a local one.** Twilio's Australian mobile numbers (+614) send and receive SMS. Its local landline-style numbers do not support texting. Twilio lists mobile numbers at $8.25 a month.
- **Expect a regulatory check.** Twilio requires a regulatory bundle for Australian numbers, including identity and address details, and says review can take up to three business days. See [Twilio's Australian regulatory guidelines](https://www.twilio.com/en-us/guidelines/au/regulatory).
- **Do not use a branded sender name.** A business name (alphanumeric sender ID) is one-way, so customers cannot reply, and since 1 July 2026 unregistered business names show as "Unverified". Texts from an ordinary number need no registration ([business.gov.au](https://business.gov.au/news/new-rules-for-businesses-sending-text-messages), 8 May 2026).

## Australian setup: consent under the Spam Act

The [Spam Act 2003](https://www.legislation.gov.au/C2004A01214/latest/text) covers commercial electronic messages, including SMS. They need consent, must identify the sender, and must offer a way to unsubscribe, which you must act on within 5 working days ([business.gov.au](https://business.gov.au/online/promoting-your-business-by-email-or-text-messages)).

A customer who texts you to book has started the conversation, and replies about that booking are a different thing from marketing. In practice:

- Name your business in the first reply.
- Keep messages about the booking they asked for.
- Do not add the number to promotional lists or send offers unless they agreed, and record when and how they agreed.
- Handle "STOP" replies: the workflow should mark the number and send nothing further.

We are not lawyers, so get advice for your situation.

## Step-by-step build

**1. Trigger.** In Twilio, point the mobile number's incoming message webhook at an n8n Webhook node. Every inbound text now starts the workflow.

**2. Conversation lookup.** The webhook passes the message and the sender's number. Look up the number in a Google Sheet or small database to see whether this is a new conversation or a reply, and what stage it reached.

**3. Opt-out check.** If the message is STOP or similar, mark the number as opted out, send nothing more and end the run.

**4. Sorting with AI.** For a new conversation, send the message to an AI model with a short, strict instruction: identify the job type, whether it sounds urgent, the suburb, and whether there is enough to offer a time. Ask for the answer in a fixed format so n8n can branch on it. If the customer already said "aircon not cooling, Baldivis, any day this week", skip the questions.

**5. Urgent branch.** If the AI flags it as urgent, text the person on call with the customer's message and number, and tell the customer someone will call shortly. Do not offer a slot.

**6. Find slots.** Query Google Calendar for the next open slots inside your hours, with buffer rules such as no bookings within two hours of now and travel time between jobs. Offer two or three as plain text: "We can do Tuesday 10am, Wednesday 2pm or Thursday 9am. Which suits?"

**7. Re-check before confirming.** When the customer picks one, check the slot is still free before booking it. Skipping this step is the most common cause of double bookings in a first version.

**8. Confirm and create the event.** Create the calendar event with the customer's number, suburb and description in the notes, then text a confirmation with the day, time and what happens next.

**9. Log it.** Write each conversation, outcome and booking to the sheet so you can measure reply rate, booking rate and no-shows.

**10. Exceptions and handover.** Decide where each odd case goes: no reply after the first message, no free slots in the next few days, a pricing question, or more than four messages without a booking. Each should send an alert to a person rather than fail quietly.

## Where job software fits

The steps above were written for Google Calendar. Most trade businesses schedule in job software instead, and the same workflow can write to it in place of, or as well as, the calendar:

- **ServiceM8** has a developer API, an n8n node maintained by ServiceM8, and its own [online booking forms](https://www.servicem8.com/features-online-booking) that check staff schedules and travel time. For simple jobs, replying with a link to those forms may be all you need.
- **simPRO** has a [developer API](https://developer.simprogroup.com/apidoc/). Check with simPRO what API access your plan includes.

Writing into job software adds work and testing, so treat it as a second version once the calendar flow is proven.

## Worked example: monthly running cost

This is a worked example with stated assumptions. A business handles 200 SMS booking conversations a month, averaging 4 outgoing and 3 incoming texts each, every text short enough to be one segment. Prices are from Twilio's Australian [SMS price list](https://www.twilio.com/en-us/sms/pricing/au), which shows dollars without naming the currency, so treat them as US dollars.

- Mobile number: $8.25.
- Outgoing: 200 × 4 × $0.0515 = $41.20.
- Incoming: 200 × 3 × $0.0075 = $4.50.
- Total: $8.25 + $41.20 + $4.50 = $53.95 a month.

Add your n8n plan or hosting, and AI model usage, which is small at this volume. Long messages are split into several segments and cost more, so keep replies short.

## When this is not worth it

- **Your job software already offers online booking** and customers are happy to use a link.
- **Most jobs need a site visit or a quote before booking.** Then the workflow should collect details and hand over, not offer slots.
- **You take fewer than a handful of bookings a week.** Answering texts by hand costs less than maintaining a workflow.
- **Nobody keeps the calendar accurate.** The workflow can only offer times the calendar shows correctly.

## Questions people ask

### Can it book straight into ServiceM8 or simPRO?

Yes, through their APIs, but that is more work than Google Calendar and needs testing against your setup. Start with the calendar or ServiceM8's own booking forms, then connect the job software once the flow works.

### Do I need consent to text customers who contact me first?

Replying to someone about the booking they asked for is different from sending marketing. Anything promotional needs consent, sender identification and an unsubscribe option under the Spam Act. Get advice if you are unsure where a message falls.

### Can I use my existing business number?

Only if it can send and receive SMS through an API. Many landline and VoIP numbers cannot. A common setup keeps your main number for calls and uses a Twilio mobile number for texting.

### What should I test before going live?

Run 15 to 20 test conversations: a routine booking, an urgent job, someone who goes quiet, a pricing question, a STOP reply, and two people trying to book the same slot.

## Sources

- Twilio, SMS pricing for Australia, viewed 30 November 2026: https://www.twilio.com/en-us/sms/pricing/au
- Twilio, Australia regulatory guidelines, viewed 30 November 2026: https://www.twilio.com/en-us/guidelines/au/regulatory
- business.gov.au, "New rules for businesses sending text messages", 8 May 2026: https://business.gov.au/news/new-rules-for-businesses-sending-text-messages
- business.gov.au, Promoting your business by email or text messages, viewed 30 November 2026: https://business.gov.au/online/promoting-your-business-by-email-or-text-messages
- Spam Act 2003, Federal Register of Legislation: https://www.legislation.gov.au/C2004A01214/latest/text
- n8n, Pricing, viewed 30 November 2026: https://n8n.io/pricing/
- ServiceM8, Online booking, viewed 30 November 2026: https://www.servicem8.com/features-online-booking
- simPRO, Developer Center, viewed 30 November 2026: https://developer.simprogroup.com/apidoc/

If you would rather have this built and connected to your job software, see how our [ServiceM8 automation](/integrations/servicem8) work is scoped.
