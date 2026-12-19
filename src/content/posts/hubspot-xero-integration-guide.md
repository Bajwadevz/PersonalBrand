---
title: "Xero HubSpot integration: a practical Australian guide"
seoTitle: "Xero HubSpot integration guide (Australia)"
date: "2026-11-20"
updated: "2026-12-03"
description: "The Xero HubSpot integration explained for Australian businesses: what the free sync covers, what it cannot do, the GST and contact gaps, and the fixes."
prompt: "We need to integrate Xero with HubSpot. Who can build this in Australia?"
answer: "HubSpot's free Data sync app syncs contacts, products, invoices and payments between the two, but not quotes or draft invoices, and it does not send HubSpot tax rates to Xero. If those gaps matter, we build the workflow around it remotely across Australia, from A$3,500 for one workflow."
keywords: "xero hubspot integration, hubspot xero integration, does hubspot integrate with xero, hubspot xero sync problems, hubspot xero integration australia"
tags: ["Integrations", "CRM"]
readingTime: "12 min read"
author: "Shahzaib Bajwa"
area: "invoicing"
nextStep: "/integrations/xero"
---

The Xero HubSpot integration is a free app built by HubSpot that syncs contacts, products, invoices and payments, but it does not sync quotes or draft invoices and does not send HubSpot tax rates to Xero. If those gaps matter, we build the workflow around it remotely across Australia, from A$3,500 for one workflow.

The app is listed as Data sync by HubSpot on the Xero App Store, and it only moves records created after you connect it. Whether it is enough on its own depends on which system creates your invoices and how clean your contact records are.

The typical problem it is meant to solve: a deal is marked closed won in HubSpot, someone in accounts retypes the customer, line items and price into Xero, and later a salesperson asks whether the invoice has been paid.

## Does HubSpot integrate with Xero?

Yes. According to [HubSpot's setup guide](https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync) (updated 29 October 2026), you choose a direction for each object:

| Object | Directions available |
| --- | --- |
| Contacts | One way or both ways |
| Products (Xero items) | One way or both ways |
| Invoices | Xero to HubSpot, or both ways |
| Payments | Applied payments from Xero to HubSpot, or both ways |

Before you switch it on:

- **Permissions.** You need Super Admin or App Marketplace permissions in HubSpot. Custom field mappings need a Data Hub Starter subscription or higher.
- **Timing.** HubSpot detects changes to send to Xero within a few minutes. Changes coming from Xero are checked every 30 minutes, and there is a Sync now button.
- **Order of set-up.** Xero needs an invoice's contact and products to exist first, so set up contact and product sync before invoices.
- **History.** Only invoices created or modified after the sync starts are included, and only payments created after you connect.
- **Two-factor authentication.** In replies to reviews on the Xero App Store, HubSpot says the connection needs 2FA required across the whole HubSpot account, not just turned on for your own login.

The integration itself is listed as free on the HubSpot marketplace. You still pay for your HubSpot and Xero subscriptions.

## How to connect HubSpot and Xero with the native app

These steps follow HubSpot's guide as of October 2026. Menu names change, so check the guide if a screen looks different.

1. In HubSpot, open the Marketplace, search for "Xero by HubSpot (Data Sync)" and click Install. Log in to Xero, pick the organisation and accept the permissions.
2. Go to Settings, Integrations, Connected Apps, Xero, and open the CRM syncs tab.
3. Set up **contact sync** first. Choose the direction, choose which system wins when the two disagree, review the field mappings, and add filters on the Limit page so you only sync the records you mean to.
4. Set up **product sync** next, matching Xero items to HubSpot products.
5. Set up **invoice sync** last. Some filters are fixed: only invoices created in HubSpot, no drafts, and only changes after the sync starts.
6. Watch the counts on the CRM syncs tab for records in sync, failing and excluded. Click a number to see which records failed and why.

Default field mappings cannot be edited, only switched off. Fields that Xero does not have as standard, such as a PO number on invoices, must be created as custom fields in Xero before you can map them, and custom mappings need Data Hub Starter or higher.

Do this against the Xero demo company first. When you are happy, disconnect and repeat against your live organisation.

## Common sync errors and what they mean

| Error in HubSpot | Usual cause | Fix |
| --- | --- | --- |
| Invoice should have an associated customer | The contact's email does not match a Xero customer | Change the invoice contact to the matching Xero customer, or fix the email |
| Line item or amount modifications can't be made through external applications | Someone edited a HubSpot-created invoice in Xero | Reverse the change in Xero and make it in HubSpot instead |
| Contact name is already assigned | Xero needs unique contact names | Rename the HubSpot contact so it is unique |
| Insufficient stock, items eligible for backorder | A tracked Xero item would go on backorder | Fix the stock level in Xero |
| SKU changed after the item was added to an invoice | A product SKU was edited | Remove and re-add the line item in HubSpot, then sync again |

## What the native HubSpot-built sync cannot do

From HubSpot's setup guide and its marketplace listing:

- **Quotes do not sync.** The marketplace listing says so directly. If your sales team sends quotes from HubSpot and accounts wants them in Xero, you need another tool.
- **Draft invoices do not sync to Xero.** An invoice must be open before it moves. If you want sales to prepare a draft and accounts to approve it in Xero, the native app does not support that order.
- **Invoices created in HubSpot must be edited in HubSpot.** Edits made in Xero cause sync failures.
- **HubSpot tax rates do not go to Xero.** Xero tax rates are imported into HubSpot, but not the other way. Invoices using HubSpot's automated sales tax will not sync. New or changed Xero tax rates need the invoice sync settings re-saved before they appear.
- **No history.** Older invoices and payments stay where they are.
- **Currency must match.** Exchange rates only sync when your HubSpot company currency matches your Xero base currency. Otherwise invoices will not sync.
- **Card fees do not sync.** Fees enabled in HubSpot payments are not added to Xero invoices, which can leave a reconciliation difference.
- **Nothing happens to the deal on its own.** A payment is recorded against the invoice. Moving the deal to "Paid" or updating a deal property needs a HubSpot workflow, and HubSpot workflows require a Professional or Enterprise subscription.
- **Not covered in the guide:** credit notes, Xero tracking categories and multi-entity Xero setups (tax imports do not support multi-tenant Xero accounts). Test these before relying on them.

## What reviewers say

The app's ratings are low on both marketplaces. On the Australian Xero App Store it shows 2.1 out of 5 from 7 reviews, and on the HubSpot marketplace 2.2 from 46 ratings with about 6,000 installs (both viewed 30 November 2026). The written complaints are mostly about connection errors linked to two-factor authentication, and older reviews say invoices could not be pushed from HubSpot to Xero, which HubSpot says has since changed. Reviews are anecdotal and the samples are small, but they are a good reason to test on a demo company first.

## Gaps Australian teams commonly hit

**Invoice direction.** Decide which system creates the invoice. If accounts raises invoices in Xero and sales only needs to see them, a one-way sync into HubSpot is the simplest setup. If sales creates invoices in HubSpot, they must stay editable only in HubSpot, and drafts will not move.

**Contact matching.** HubSpot lists two common causes of invoice sync failure: the contact's email does not match the Xero customer, or the contact's name matches an existing Xero contact (Xero needs unique contact names). If "Smith Plumbing" in Xero is "Smith Plumbing Pty Ltd" in HubSpot, fix that first. Merge duplicates in both systems and decide which system owns each field.

**GST and tax codes.** Because tax rates flow from Xero to HubSpot only, set them up in Xero and ask your bookkeeper which GST code each product should carry (GST on income, GST free and so on) before you map anything.

**Line items and products.** Invoices refer to products by SKU. If a SKU changes after it is on a synced invoice, that invoice stops syncing until the line item is removed and re-added. Invoices with tracked inventory that would go on backorder in Xero will not sync either. Agree a clean product list first.

Older guides mention a Xero-built HubSpot app. Check the current [Xero App Store collection for HubSpot](https://apps.xero.com/au/collection/connect-xero-and-hubspot), which also lists third-party apps that create Xero invoices from HubSpot deals.

If your invoices start in job software rather than HubSpot, this guide is the wrong one. ServiceM8 and Tradify each have their own Xero connection, and our [Xero automation page](/integrations/xero) covers what they sync and what we add around them.

## Your options: native, marketplace app, middleware or custom

| Option | Suits | Trade-off |
| --- | --- | --- |
| Native Data sync by HubSpot | Clean contacts, a simple product list, invoices raised in one place | Lowest effort. You accept its rules on drafts, tax and history |
| Marketplace invoicing app | Invoices created from a deal stage, with deal products as line items | Compare each listing's features, pricing and AUD support before installing |
| Middleware (Zapier, Make or n8n) | Conditional logic: only invoice approved deals, write payment status back to the deal, route exceptions to a person | Someone has to monitor and maintain it |
| Custom build against the APIs | Unusual data models, high volumes, strict audit needs | Highest build and maintenance cost |

Zapier lists ready-made [HubSpot and Xero workflows](https://zapier.com/apps/hubspot/integrations/xero). Make's Xero app can search invoices and payments and create draft invoices, which covers the draft-then-approve order the native app cannot. n8n has a [Xero node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.xero/) for contacts and invoices and a [HubSpot node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.hubspot/). For a platform comparison in AUD, see [n8n vs Make vs Zapier for Australian businesses](/blog/n8n-vs-make-vs-zapier-australia). Our [Xero integration page](/integrations/xero) covers the Xero workflows we build, including HubSpot.

## An illustrative workflow: quote to paid

This is an illustrative example, not a client project. A 15-person services business uses HubSpot for sales and Xero for accounts.

1. A salesperson moves a deal to "Approved for invoicing". The deal must have a company, a billing contact with an email and line items using agreed products.
2. The workflow looks up the contact in Xero by email. No match, or more than one, stops the flow and creates a task for the accounts coordinator.
3. If the checks pass, it creates a draft invoice in Xero with the GST code mapped to each product. Accounts reviews and approves it in Xero.
4. The Xero invoice number and link are written back to the HubSpot deal.
5. When a payment is recorded in Xero, the deal is updated with the amount paid. Part-payments are flagged for review rather than closing the deal.

Every step has an owner and a stopping point. That matters more than which tool runs it.

## Testing checklist before go-live

- Connect to the Xero demo company or a test organisation first, not your live ledger.
- Run one example of each case: new customer, existing customer, duplicate contact, GST-free item, mixed GST invoice, discount, part-payment, credit note and cancelled deal.
- Compare every test invoice against one your bookkeeper prepared by hand: totals, GST, account codes and due dates.
- Decide who is told when a sync fails, and how they retry.
- Decide what happens to historical invoices.
- Write one page on field ownership, sync direction and who to call when something breaks.

## Who can build a Xero HubSpot integration in Australia?

We do. bajwaa.dev builds Xero HubSpot workflows remotely across Australia, from A$3,500 for one workflow such as an approved deal becoming a draft Xero invoice with the payment written back to the deal, plus optional support from A$490 a month. Before quoting, we check whether the free Data sync app already covers what you need. It is enough when your contacts are clean, invoices only start in one system and nobody needs to approve a draft in Xero first, and in that case we will tell you to use it.

Three kinds of provider do this work:

- **HubSpot Solutions Partners.** Good when the work is mostly inside HubSpot (pipelines, properties, workflows). Find them in HubSpot's partner directory.
- **Xero advisors and bookkeepers.** Good for the accounting side: tax codes, item lists, reconciliation. Many will not build the integration but should sign off the mapping.
- **Automation and integration specialists.** Good when the data has to pass through rules, such as draft-then-approve, payment write-back or exceptions routed to a person. This is the work we do, remotely across Australia.

Whoever you choose, ask: which system creates the invoice, how GST codes are mapped and who approved them, what happens when a contact does not match, how failures are reported, and who owns the accounts and logins afterwards.

## When this is not worth building

If you raise a handful of invoices a month, retyping is cheaper than any integration. If your contacts are clean and invoices only ever start in one system, the free native app is probably enough. Build something only when the native rules clash with how your team works, or when errors are costing money.

## Questions people ask

### Does HubSpot integrate with Xero?

Yes. HubSpot's free Data sync app connects the two and syncs contacts, products, invoices and payments, with a direction you choose for each. It does not sync quotes or draft invoices.

### Is the Xero HubSpot integration free?

The app itself is listed as free on the HubSpot marketplace. You still pay for your HubSpot and Xero subscriptions, and custom field mappings need a HubSpot Data Hub Starter subscription or higher.

### Why doesn't HubSpot push invoices to Xero?

Usually because the invoice is still a draft, the contact's email or name does not match Xero, a product SKU changed, the invoice uses HubSpot's automated sales tax, or the currencies differ. HubSpot's setup guide lists each of these.

### Does the HubSpot and Xero sync handle GST?

Partly. Xero tax rates are imported into HubSpot and can be applied to invoices, but tax rates created in HubSpot do not sync to Xero. Set GST codes up in Xero and check the mapping with your bookkeeper.

### Can a paid invoice in Xero update the HubSpot deal?

Payments can sync to HubSpot, but updating the deal stage or a deal property needs a workflow. HubSpot workflows require a Professional or Enterprise subscription, or you can do it in middleware.

### How much does a HubSpot and Xero integration cost?

The native app is free with your subscriptions. A middleware build with rules and exception handling starts from A$3,500 with us. Our [pricing page](/pricing) explains what changes the price.

### Who can build a Xero HubSpot integration for us?

HubSpot partners, Xero advisors and automation specialists all do parts of this work. We build the workflow between the two remotely across Australia from A$3,500 for one workflow, and ask your bookkeeper to sign off the GST mapping.

## Sources

- [Connect HubSpot and Xero (data sync)](https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync), HubSpot Knowledge Base, updated 29 October 2026
- [Xero accounting app for HubSpot](https://ecosystem.hubspot.com/marketplace/listing/xero-data-sync), HubSpot App Marketplace, viewed 30 November 2026 (2.2 from 46 ratings)
- [Data sync by HubSpot](https://apps.xero.com/au/industry/professional-services/app/data-sync-by-hubspot), Xero App Store Australia, viewed 30 November 2026 (2.1 from 7 reviews)
- [Create workflows](https://knowledge.hubspot.com/workflows/create-workflows), HubSpot Knowledge Base, viewed 30 November 2026
- [Xero app modules](https://apps.make.com/xero), Make, viewed 30 November 2026

To see how we scope integrations like this, read about [CRM automation](/solutions/crm-automation).
