---
title: "How to automate sales outreach with AI and stay inside the Spam Act"
seoTitle: "Automate sales outreach with AI, legally"
date: "2025-02-05"
updated: "2026-11-30"
description: "A step-by-step AI outreach workflow for Australian B2B teams that keeps consent, sender identification and unsubscribe rules built in, with AUD costs."
keywords: "automate sales outreach with ai, ai cold email australia, spam act b2b email, ai outreach workflow, personalised outreach small business"
tags: ["Compliance", "CRM"]
readingTime: "10 min read"
author: "Shahzaib Bajwa"
---

You can automate most of the work in sales outreach with AI (finding accounts, researching them and drafting a first message) while a person approves every send. To stay legal in Australia, three rules from the Spam Act 2003 have to be built into the workflow itself: only message people with consent, identify yourself in every message, and honour unsubscribes within five working days. Build those in as steps, not as a policy document nobody reads.

This playbook is for small B2B teams, such as a business selling services to builders, facility managers or other companies. It has five steps, with a consent check before anything is written.

## The rules first

The [Spam Act 2003](https://www.legislation.gov.au/C2004A01214/latest/text) covers commercial emails and SMS, including messages to business addresses. Business.gov.au's guide to [promoting your business by email or text](https://business.gov.au/online/promoting-your-business-by-email-or-text-messages) summarises it:

- **Consent.** Express (they agreed to hear from you) or inferred (for example, an existing business relationship where they would reasonably expect your marketing). You must be able to show how you got it.
- **Identification.** Every message says who sent it and how to contact you.
- **Unsubscribe.** A clear, free opt-out in every message, actioned within five working days, that keeps working for at least 30 days after you send.

Three more points matter for outbound teams:

- **Conspicuously published addresses.** The Act has a narrow exception for an address published (for example on a company website) where your message relates to the person's role or business, unless the publication says they do not want marketing.
- **Harvested lists.** Using address-harvesting software, or lists built with it, to send commercial messages is prohibited.
- **Branded SMS** needs a registered sender ID on the SMS Sender ID Register from 1 July 2026.

The ACMA enforces this. In November 2026 it announced that [SpinTel paid a A$653,000 penalty](https://www.acma.gov.au/articles/2026-11/spintel-pays-653k-penalty-spamming-former-customers) for messages to former customers. We are not lawyers, so get advice for your situation before you start.

## The workflow in five steps

1. **Source** accounts and contacts.
2. **Check consent** and record the basis for each contact.
3. **Research and draft** with AI.
4. **Review** every draft.
5. **Send** through a tool that adds identification and unsubscribe automatically.

The orchestration runs in Make or n8n. Lists come from Apollo, Clay, LinkedIn Sales Navigator or your CRM. Sending goes through a cold email tool such as Instantly or Smartlead, or your normal email system for small volumes.

## Step 1: source accounts

Start from accounts, not email addresses. Build a list of businesses that fit your customer profile, from Sales Navigator, Apollo, Clay or your own CRM. Our [comparison of Clay, Apollo and Sales Navigator](/blog/clay-vs-apollo-vs-linkedin-sales-nav-ai-outreach) covers what each costs in AUD and how to test their data on Australian businesses.

The output is a table with company name, website, contact name, role and email, plus a blank "Consent basis" column.

## Step 2: check consent before anything else

This is the step most AI outreach guides skip. For each contact, fill in the consent basis:

- **Express:** they signed up, asked to be contacted or gave you their card and agreed.
- **Inferred, existing relationship:** a current or recent customer, or someone who enquired, where your message relates to that relationship.
- **Conspicuously published, role-related:** the address is published on their website for their role, there is no "no marketing" statement, and your message is relevant to that role.
- **None:** do not email. Use a phone call (checking the Do Not Call Register rules), a LinkedIn connection request, or leave them for an event or referral.

In Make or n8n, add a filter so only rows with an allowed consent basis continue. Store the basis and the date in your CRM, because if the ACMA asks, the burden of showing consent is on you.

## Step 3: research and draft with AI

For each contact that passes, fetch their company website text and send it to an AI model with the contact's role. Our [lead research build](/blog/ai-lead-research-system-make-openai) covers the research step in detail. Then draft the message with instructions like:

```
Write a short email (under 100 words) in Australian English from [your name] at [business].
Open with one specific, accurate point from the company's website text.
Give one clear reason we are getting in touch, relevant to the recipient's role as [role].
End with one low-pressure question.
Do not invent facts, numbers, clients or results. Do not claim we have spoken before.
Do not write a signature or unsubscribe line. The sending tool adds those.
Output only the email body.
```

Two details matter. Tell the model not to invent anything, because an invented "congratulations on your recent expansion" is worse than no personalisation. And keep the identification and unsubscribe text out of the AI's hands: put it in the sending tool's fixed footer so it can never be left out.

## Step 4: review every draft

Send drafts to a review view (a CRM queue, an Airtable view or a Gmail drafts folder) where a person reads each one, edits it and approves it. Check three things: is every fact true, does the reason to get in touch make sense for this person, and is the consent basis recorded.

For a small team, keep reviewing everything. The cost is a minute or two per message, and a wrong claim in a cold email costs more than the time saved.

## Step 5: send with the rules built in

Set up the sending tool so that every message includes:

- Your business name, your name and a way to contact you (phone or address) in a fixed footer.
- An unsubscribe link that works without logging in.
- An automatic sync of unsubscribes back to your CRM, so the person is suppressed everywhere, not only in one campaign.

Also set up SPF, DKIM and DMARC on your sending domain and start at low daily volumes. That is about deliverability rather than law, but messages that land in spam help nobody.

## A worked example in AUD

Assumptions, for illustration only: a list of 300 businesses. After the consent check, 120 contacts have a usable basis (past customers, enquiries and role-relevant published addresses). Each draft takes 2 minutes to review. AI drafting uses about 3,000 tokens in and 200 out per contact on GPT-6.1 Terra (US$1.00 and US$5.00 per million tokens). Exchange rate US$0.66 per Australian dollar (20 November 2026).

- AI cost: 120 × 3,000 = 360,000 input tokens (US$0.36) plus 120 × 200 = 24,000 output tokens (US$0.12) = US$0.48, about **A$0.73**.
- Review time: 120 × 2 minutes = **4 hours**.
- Writing the same 120 emails by hand at 10 minutes each: 20 hours. The workflow saves about 16 hours.

The consent check removed 180 contacts. That is the point: the 120 you can lawfully email are also the ones most likely to reply, because they already know you or the message fits their role.

## When automated outreach is not worth it

If you sell to a few dozen accounts a year, write each email yourself. If your best customers come from referrals and repeat work, a well-run quote follow-up and [CRM automation](/solutions/crm-automation) will return more than outbound. And if most of your list has no consent basis, the problem is the list, and no workflow fixes that.

## Questions people ask

### Can we fully automate sending?

Technically yes, but we do not recommend it for small teams. Keep a person approving each message until you have seen hundreds go out without problems, and even then keep review for new segments and high-value accounts.

### Does the Spam Act apply to emails sent to businesses?

Yes. It covers commercial messages sent to business addresses as well as personal ones. The conspicuous publication exception can help in B2B, but only where the message relates to the person's role and the publication does not say they do not want marketing.

### Can we use AI for LinkedIn messages?

Yes, for drafting. Send them yourself. LinkedIn's User Agreement restricts automated tools, and accounts that use them risk being restricted.

### How quickly must we act on an unsubscribe?

Within five working days, and the unsubscribe option must keep working for at least 30 days after you send. Sync opt-outs back to your CRM so the person is not emailed from another campaign.

## Sources

- Spam Act 2003, [Federal Register of Legislation](https://www.legislation.gov.au/C2004A01214/latest/text), current compilation viewed 30 November 2026
- business.gov.au, [Promoting your business by email or text messages](https://business.gov.au/online/promoting-your-business-by-email-or-text-messages), viewed 30 November 2026
- ACMA, [SpinTel pays A$653k penalty for spamming former customers](https://www.acma.gov.au/articles/2026-11/spintel-pays-653k-penalty-spamming-former-customers), November 2026
- OpenAI, [API pricing](https://developers.openai.com/api/docs/pricing), viewed 30 November 2026
- Federal Reserve, [AUD exchange rate (H.10, via FRED)](https://fred.stlouisfed.org/series/DEXUSAL), 20 November 2026

To see how an outbound system can sync every reply and booking to HubSpot, read our [outbound automation and CRM sync case study](/work/outbound-automation-crm-sync).
