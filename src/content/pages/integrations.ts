import type { TopicPage } from "@/lib/topic-pages";

export const integrationsPages: TopicPage[] = [
  {
    kind: "integration",
    slug: "servicem8",
    path: "/integrations/servicem8",
    name: "ServiceM8",
    summary: "What ServiceM8's own AI does, where it stops, and the add-on workflows worth building around it.",
    title: "ServiceM8 AI: what is built in and what to add",
    description:
      "What ServiceM8's own AI does (Phone Agent, Office Agent, MCP), where it stops, three add-on workflows we build, and when the built-in tools are enough.",
    kicker: "ServiceM8 integration",
    h1: "ServiceM8 AI: what is built in and what to add",
    lead:
      "ServiceM8 now answers calls, chases quotes and connects to ChatGPT and Claude on its own. Here is what each feature does, where it stops, and when an add-on is worth paying for.",
    answer: [
      "ServiceM8 has three AI features of its own: the Phone Agent, which answers calls, takes messages and transfers urgent ones; the Office Agent, an admin assistant included in a standard version on paid plans; and an MCP connection that lets ChatGPT or Claude read and update your ServiceM8 account. Its Automation add-on already sends quote follow-ups, payment follow-ups and booking reminders.",
      "Turn those on first. An add-on build is worth it only when you need something they do not do, such as turning a call into a sorted job with urgency and photos, or acting on an accepted quote in Xero and other tools. Our builds start at A$3,500.",
    ],
    sections: [
      {
        type: "cards",
        heading: "What ServiceM8 has built in",
        intro: "Checked against ServiceM8's own pages on 30 November 2026. Vendor features change, so check the linked page before you decide.",
        items: [
          {
            title: "Phone Agent",
            copy:
              "Included with ServiceM8 Phone on the Connect Plus and Unlimited plans, listed at $49 and $199 a month on [ServiceM8's Australian phone page](https://www.servicem8.com/au/phone). It runs in business hours, after hours or as voicemail. It answers common questions, filters spam, takes messages into the ServiceM8 Inbox, texts a booking link or submits an online booking, and transfers urgent calls. Every call is logged with a summary, transcript and recording ([ServiceM8 help](https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-phone-agent/introducing-the-servicem8-phone-agent)).",
          },
          {
            title: "Office Agent",
            copy:
              "An assistant inside ServiceM8 for routine admin, such as chasing quotes, drafting replies and flagging overdue tasks. You approve or decline what it suggests. It started in early access in September 2025 ([ServiceM8 update](https://www.servicem8.com/updates/servicem8-office-agent)). ServiceM8's [pricing page](https://www.servicem8.com/au/pricing-comparison) now lists Office Agent Standard on paid plans from Starter and Office Agent Pro at $49 a month.",
          },
          {
            title: "MCP connection for ChatGPT and Claude",
            copy:
              "Lets an assistant search clients and jobs, read diary entries and notes, create jobs from templates, schedule jobs, change status and send job emails and SMS. Write actions change live data, so ServiceM8 warns you to check what you allow ([ServiceM8 help](https://support.servicem8.com/help-center/tips-trick-more/more/how-to-connect-servicem8-to-chatgpt-with-mcp.md)).",
          },
          {
            title: "Automation add-on",
            copy:
              "Pre-built messages for booking confirmations, booking reminders, customer feedback, payment follow-up and quote follow-up by email or SMS. Quote follow-ups stop once the client responds or the job leaves Quote status, and stale quotes can be marked unsuccessful automatically ([ServiceM8 help](https://support.servicem8.com/help-center/servicem8-add-ons/automation/automation-overview.md)).",
          },
          {
            title: "Recurring Jobs and Reminders",
            copy:
              "An add-on that creates repeat jobs on a schedule from the Dispatch Board, with a simpler version on the job card ([ServiceM8 help](https://support.servicem8.com/help-center/servicem8-add-ons/recurring-jobs-reminders/how-do-i-use-the-simple-recurring-jobs-feature.md)).",
          },
          {
            title: "Xero integration",
            copy:
              "Clients and items sync both ways, invoices are raised in Xero from the job, and payments sync in both directions. Australian accounts can send shift times to Xero as timesheets ([ServiceM8 Xero page](https://www.servicem8.com/au/xero)).",
          },
        ],
      },
      {
        type: "table",
        heading: "Ways to connect ServiceM8 to your other tools",
        intro: "Every route below is published by ServiceM8 or by the connector's maker. Which one we use depends on what the workflow needs to do.",
        columns: ["Route", "What it can do", "Good for"],
        rows: [
          [
            "Zapier",
            "Triggers on new job, job completed, job queued, new client and new form response. Actions: create client, create job ([Zapier](https://zapier.com/apps/servicem8/integrations)).",
            "Simple one-way hand-offs, such as a web form creating a job",
          ],
          [
            "Make",
            "Verified app maintained by Make, with templates for creating clients and jobs from other tools ([Make](https://www.make.com/en/integrations/servicem8)).",
            "Multi-step workflows with branching and several apps",
          ],
          [
            "n8n",
            "Verified node built and maintained by ServiceM8: get clients, create and update jobs, create from template, add notes, send to queue, send email and SMS, inbox messages, search ([n8n](https://n8n.io/integrations/servicem8/)).",
            "Workflows with AI steps, or where you want to self-host",
          ],
          [
            "ServiceM8 API",
            "REST API, webhooks and OAuth for public add-ons, or an API key for private apps ([ServiceM8 developer docs](https://developer.servicem8.com/docs)).",
            "Events the connectors do not offer, such as reacting the moment a job changes status",
          ],
          [
            "MCP (ChatGPT, Claude)",
            "A person asks the assistant to look things up or make changes in ServiceM8.",
            "Office staff who want to ask questions of job data in plain English",
          ],
        ],
      },
      {
        type: "list",
        heading: "Where the built-in features stop",
        items: [
          "The Phone Agent takes messages and submits online bookings. ServiceM8's help article does not say it creates a job with a category, urgency and service area, so someone still sorts the Inbox.",
          "The Phone Agent covers ServiceM8 Phone calls. Enquiries from your website form, email or Facebook need their own path into ServiceM8.",
          "Quote follow-ups stop when the quote is accepted. What happens next, such as a deposit invoice, a supplier order or a booking message, is still manual unless you build it.",
          "Zapier's ServiceM8 app has five triggers and two actions. Anything past creating a client or a job needs Make, n8n or the API.",
          "The MCP connection works when a person asks an assistant to do something. It is not a workflow that runs on its own when a job changes.",
          "The Office Agent works on what is already in ServiceM8. It does not reach your website forms, Xero or other tools.",
        ],
      },
      {
        type: "workflows",
        heading: "Three add-on workflows we build",
        intro: "Each one starts from a built-in feature and fills the gap after it. Builds start at A$3,500 for one workflow, with support from A$490 a month if you want us to look after it.",
        items: [
          {
            title: "Missed call or message to a sorted job enquiry",
            copy:
              "Phone Agent messages, website forms and emails land in one place. An AI step reads each one, picks the job type, checks the suburb is in your service area, marks urgent jobs, creates the job in ServiceM8 from the right template and texts the caller asking for photos. Urgent jobs go straight to the on-call mobile.",
            flow: ["Call, form or email", "AI reads and sorts", "Service area check", "Job created from template", "SMS for photos", "Urgent ones to on-call"],
          },
          {
            title: "Accepted quote to Xero and follow-up",
            copy:
              "When a quote is accepted in ServiceM8, a webhook starts the workflow. It raises the deposit invoice in Xero, sends the client a confirmation with what happens next, adds a materials task for the office, and flags the job if the deposit is unpaid after three days.",
            flow: ["Quote accepted", "Deposit invoice in Xero", "Client confirmation", "Materials task", "Unpaid deposit flag"],
          },
          {
            title: "Service reminders that read the reply",
            copy:
              "For air con and other servicing work that does not fit a fixed schedule. The workflow finds completed jobs due for a service, sends an SMS with a booking link, reads the reply, and puts the job in the right queue to book. Replies it cannot understand go to a person.",
            flow: ["Completed job due for service", "Reminder SMS", "Reply read", "Job queued to book", "Unclear replies to a person"],
          },
        ],
      },
      {
        type: "prose",
        heading: "When the built-in features are enough",
        paragraphs: [
          "If most of your enquiries come by phone and you already use ServiceM8 Phone, try the Phone Agent before you pay anyone. ServiceM8 offers a one-month free trial on its phone plans, and a month of real calls will show you what it misses.",
          "If your problem is quotes going cold, turn on Quote Follow Up in the Automation add-on. If it is regular maintenance on a fixed cycle, the Recurring Jobs and Reminders add-on does the job. If you only want invoices and payments in Xero, the native integration covers it.",
          "Pay for an add-on when you can name the gap: enquiries from several places, a step after the quote is accepted, or a decision the built-in tools cannot make. If you are not sure, our [AI Operations Audit](/ai-operations-audit) maps your current setup for A$1,000, and it may end with the advice to change a few settings rather than build anything.",
        ],
      },
      {
        type: "links",
        heading: "Related guides",
        links: [
          { href: "/solutions/ai-receptionist", label: "AI receptionist and missed-call response", note: "Set up for ServiceM8 and your phone system" },
          { href: "/blog/missed-call-text-back-systems-home-services", label: "Missed-call text-back for Australian trades", note: "The cheapest first step" },
          { href: "/blog/ai-call-recording-laws-australia", label: "Is it legal to record calls with an AI receptionist?", note: "Read this before turning on call recording in WA" },
          { href: "/blog/n8n-vs-make-vs-zapier-australia", label: "n8n, Make or Zapier for an Australian business" },
        ],
      },
    ],
    faq: [
      [
        "Does ServiceM8 have built-in AI?",
        "Yes. The Phone Agent answers calls on ServiceM8 Phone, the Office Agent handles routine admin such as chasing quotes, and the MCP connection lets ChatGPT or Claude read and update your account. Features change, so check ServiceM8's updates page for the current list.",
      ],
      [
        "Can the Phone Agent book jobs straight into my schedule?",
        "ServiceM8 says it can text a booking link or submit an online booking for the caller, and it saves messages to the Inbox. Its help article does not say it schedules jobs on your diary directly. If you need calls to become sorted jobs, that is the gap our first workflow fills.",
      ],
      [
        "Should I use Zapier, Make or n8n with ServiceM8?",
        "Zapier is fine for creating a job or client from another app. For anything with several steps or an AI decision, Make or n8n go further, and ServiceM8 maintains its own verified n8n node. Our [comparison of n8n, Make and Zapier](/blog/n8n-vs-make-vs-zapier-australia) covers the costs.",
      ],
      [
        "Is it legal for the Phone Agent to record calls in Western Australia?",
        "ServiceM8 logs a recording of every Phone Agent call. In WA, recording a private conversation you are part of generally needs the consent of every principal party, so tell callers at the start of the call. Our [call recording guide](/blog/ai-call-recording-laws-australia) covers each state; get advice for your situation.",
      ],
      [
        "What does an add-on workflow cost?",
        "Our builds start at A$3,500 for one workflow, plus the running cost of the tools, which is often under A$100 a month for one workflow. Support is optional from A$490 a month. See [pricing](/pricing) for what each covers.",
      ],
    ],
    sources: [
      { label: "ServiceM8 Phone plans (Australia)", url: "https://www.servicem8.com/au/phone", date: "Viewed 30 November 2026" },
      { label: "ServiceM8 help: Introducing the ServiceM8 Phone Agent", url: "https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-phone-agent/introducing-the-servicem8-phone-agent", date: "Viewed 30 November 2026" },
      { label: "ServiceM8 pricing comparison (Australia)", url: "https://www.servicem8.com/au/pricing-comparison", date: "Viewed 30 November 2026" },
      { label: "ServiceM8 update: Office Agent", url: "https://www.servicem8.com/updates/servicem8-office-agent", date: "September 2025, viewed 30 November 2026" },
      { label: "ServiceM8 help: Connect ServiceM8 to ChatGPT or Claude", url: "https://support.servicem8.com/help-center/tips-trick-more/more/how-to-connect-servicem8-to-chatgpt-with-mcp.md", date: "Viewed 30 November 2026" },
      { label: "ServiceM8 help: Automation overview", url: "https://support.servicem8.com/help-center/servicem8-add-ons/automation/automation-overview.md", date: "Viewed 30 November 2026" },
      { label: "ServiceM8 help: Quote Follow Up automation", url: "https://support.servicem8.com/help-center/servicem8-add-ons/automation/quote-follow-up-automation.md", date: "Viewed 30 November 2026" },
      { label: "ServiceM8 help: Simple recurring jobs", url: "https://support.servicem8.com/help-center/servicem8-add-ons/recurring-jobs-reminders/how-do-i-use-the-simple-recurring-jobs-feature.md", date: "Viewed 30 November 2026" },
      { label: "ServiceM8 and Xero integration", url: "https://www.servicem8.com/au/xero", date: "Viewed 30 November 2026" },
      { label: "ServiceM8 developer documentation", url: "https://developer.servicem8.com/docs", date: "Viewed 30 November 2026" },
      { label: "Zapier: ServiceM8 integrations", url: "https://zapier.com/apps/servicem8/integrations", date: "Viewed 30 November 2026" },
      { label: "Make: ServiceM8 integration", url: "https://www.make.com/en/integrations/servicem8", date: "Viewed 30 November 2026" },
      { label: "n8n: ServiceM8 integration", url: "https://n8n.io/integrations/servicem8/", date: "Viewed 30 November 2026" },
    ],
    related: [
      { href: "/solutions/ai-receptionist", label: "AI receptionist and missed-call response" },
      { href: "/industries/air-conditioning", label: "AI for air conditioning businesses" },
      { href: "/blog/ai-receptionist-cost-australia", label: "AI receptionist costs in Australia" },
      { href: "/pricing", label: "Pricing" },
    ],
    checked: "30 November 2026",
  },
  {
    kind: "integration",
    slug: "xero",
    path: "/integrations/xero",
    name: "Xero",
    summary: "What Xero already automates, what ServiceM8 and HubSpot sync to it, and the workflows we build when invoices still get retyped or chased by hand.",
    title: "Xero automation and integrations in Australia",
    description:
      "Xero automation for Australian small businesses: what Xero does itself, ServiceM8 and HubSpot to Xero, invoice chasing, and who builds the rest.",
    kicker: "Xero integration",
    h1: "Xero automation for Australian small businesses",
    lead:
      "Xero already sends invoice reminders and turns quotes into invoices, and ServiceM8 and HubSpot each have their own Xero connection. Here is what each one covers, where it stops, and what we build in the gap.",
    answer: [
      "Who can connect ServiceM8 or HubSpot to Xero in Australia? We do, remotely, from A$3,500 for one workflow. Before we build anything we check what the built-in connections already cover, because for many businesses they are enough.",
      "Xero sends invoice reminders before and after the due date, adds a Pay now button and turns an accepted Xero quote into an invoice. ServiceM8 syncs clients, items and payments with Xero both ways and raises invoices in Xero from the job. HubSpot's free Data sync app moves contacts, products, invoices and payments, but it will not send draft invoices and HubSpot tax rates do not go to Xero. A build is worth it when you need the step after these: an accepted quote that creates a deposit invoice, a closed deal that becomes an approved invoice, or overdue invoices handled differently for different customers.",
    ],
    sections: [
      {
        type: "cards",
        heading: "What Xero and the common connections already do",
        intro: "Checked against each vendor's own page on 1 December 2026. Vendor features change, so check the linked page before you decide.",
        items: [
          {
            title: "Invoice reminders and Pay now",
            copy:
              "Xero's [invoicing page](https://www.xero.com/au/accounting-software/send-invoices/) says reminders are sent before and after the due date, a Pay now button lets customers pay online, and repeating invoices can be set up for regular customers.",
          },
          {
            title: "Quote to invoice inside Xero",
            copy:
              "When a customer accepts a quote in Xero, Create invoice carries the quote's details across. This only helps if your quotes start in Xero. Most trades quote from their job software instead.",
          },
          {
            title: "JAX, Xero's AI companion",
            copy:
              "Xero's [JAX page](https://www.xero.com/au/ai-in-accounting/jax/) says it can create invoices and quotes and match high-confidence bank transactions on the Grow plan. JAX chat is free for subscribers for now, and Xero reserves the right to change its pricing. It works on data in Xero, not in your job software or CRM.",
          },
          {
            title: "ServiceM8 to Xero",
            copy:
              "Clients and items sync both ways, invoices are raised in Xero from the job, payments sync in both directions, tax rates and income accounts come from Xero, and Australian accounts can send shift times to Xero as timesheets ([ServiceM8](https://www.servicem8.com/au/xero)). More on what ServiceM8 does itself is on our [ServiceM8 page](/integrations/servicem8).",
          },
          {
            title: "HubSpot to Xero",
            copy:
              "HubSpot's Data sync app moves contacts and products one way or both ways, invoices from Xero to HubSpot or both ways, and applied payments. Only open invoices sync to Xero, and only those created or changed after the sync starts ([HubSpot](https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync), updated 29 October 2026). Our [Xero HubSpot integration guide](/blog/hubspot-xero-integration-guide) covers set-up and the common errors.",
          },
          {
            title: "Tradify to Xero",
            copy:
              "Tradify's [Xero App Store listing](https://apps.xero.com/au/app/tradify) shows invoices and items shared both ways, payments sent from Tradify to Xero, and contacts, accounts and tax rates brought in from Xero.",
          },
        ],
      },
      {
        type: "list",
        heading: "Where the built-in connections stop",
        items: [
          "ServiceM8's Xero page covers clients, items, invoices, payments and timesheets. It does not mention quotes, bills or purchase orders, so an accepted quote does not create anything in Xero on its own.",
          "HubSpot's sync will not send a draft invoice to Xero. If your bookkeeper approves invoices in Xero before they go out, the native app does not support that order.",
          "HubSpot tax rates do not sync to Xero, and invoices using HubSpot's automated sales tax will not sync. GST codes have to be set up in Xero first.",
          "Neither sync moves history. HubSpot only syncs invoices created or changed after the sync starts, and payments created after you connect.",
          "Xero's reminders follow the schedule you set. If you want different handling for different customers, such as a call task for an account that has paid late before, or reminders paused while a job is in dispute, that is a workflow built around them.",
          "Xero's own AI works on what is in Xero. It cannot see whether the job was finished in ServiceM8 or the deal was approved in HubSpot.",
        ],
      },
      {
        type: "workflows",
        heading: "Four Xero workflows we build",
        intro: "Each one starts where a built-in feature stops. A build starts at A$3,500 for one workflow across one or two systems, with support from A$490 a month if you want us to look after it.",
        items: [
          {
            title: "Approved quote to job to invoice",
            copy:
              "When a quote is accepted in ServiceM8 or simPRO, the workflow creates the deposit invoice in Xero as a draft for your bookkeeper to approve, sends the customer a confirmation with what happens next and adds a materials task for the office. The job is booked once the deposit is paid, and the job software's own Xero connection raises the final invoice when the job is complete.",
            flow: ["Quote accepted", "Draft deposit invoice in Xero", "Bookkeeper approves", "Customer told next steps", "Booked once paid"],
          },
          {
            title: "HubSpot deal to approved Xero invoice",
            copy:
              "A deal moved to an approved stage is checked for a billing contact whose email matches one Xero contact, and line items from your agreed product list. If the checks pass, a draft invoice is created in Xero with the GST code for each product. Accounts approves it in Xero, and the invoice number and payment status are written back to the deal. Anything that fails a check goes to a person.",
            flow: ["Deal approved", "Contact and items checked", "Draft invoice in Xero", "Accounts approves", "Paid status on the deal"],
          },
          {
            title: "Invoice chasing that knows the customer",
            copy:
              "Xero's own reminders send the emails. The workflow adds what you decide on top: an SMS on the due date for customers who agreed to receive one, a call task for the office when an invoice is 14 days overdue, and a pause when someone marks the job as disputed. Replies go to a person.",
            flow: ["Invoice due", "Xero reminder sent", "SMS if agreed", "Call task at 14 days", "Paused if disputed"],
          },
          {
            title: "Payments back to the deal and a daily summary",
            copy:
              "ServiceM8 already syncs payments both ways, so this is for HubSpot and other tools that do not. When a payment is recorded in Xero, the deal is updated, part-payments are flagged for review rather than closing anything, and the owner's morning summary lists what came in and what is still owed.",
            flow: ["Payment in Xero", "Deal updated", "Part-payment flagged", "Morning summary"],
          },
        ],
      },
      {
        type: "table",
        heading: "Ways to connect Xero to your other tools",
        intro: "Every route below is published by Xero, the connecting software's maker or the automation platform. Which one we use depends on what the workflow has to decide.",
        columns: ["Route", "What it can do with Xero", "Good for"],
        rows: [
          [
            "Native app in your job software or CRM",
            "ServiceM8, Tradify and HubSpot each publish their own Xero connection, linked above",
            "Invoices and payments, when the native rules match how you already work",
          ],
          [
            "Zapier",
            "18 Xero triggers, including overdue sales invoice, new quote and new payment, and 25 actions, including create sales invoice and create new quote draft ([Zapier](https://zapier.com/apps/xero/integrations))",
            "Short hand-offs, such as posting a new overdue invoice to the office chat",
          ],
          [
            "Make",
            "A verified Xero app, supported and maintained by Make ([Make](https://www.make.com/en/integrations/xero))",
            "Workflows with branches and checks before an invoice is created",
          ],
          [
            "n8n",
            "A Xero node to create, get and update contacts and invoices, with an HTTP step for the rest of the Xero API ([n8n docs](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.xero/))",
            "Workflows with AI steps, or data kept on a server you choose. See our [n8n page](/integrations/n8n)",
          ],
        ],
      },
      {
        type: "table",
        heading: "Worked example, not client figures: what retyping invoices costs",
        intro: "Every input is yours to change. Count the invoices you or your bookkeeper retype from the job software or CRM into Xero each month, and time a few of them.",
        columns: ["", "Example: 120 invoices a month", "Example: 400 invoices a month"],
        rows: [
          ["Minutes to retype and check each invoice", "6", "6"],
          ["Hours a month", "12", "40"],
          ["Cost of that time at A$33 an hour", "A$396", "A$1,320"],
          ["Platform running cost, if you maintain it yourself", "A$100", "A$100"],
          ["Saving a month", "A$296", "A$1,220"],
          ["Time to pay back a A$3,500 build", "About 12 months", "About 3 months"],
          ["With support at A$490 a month added", "Does not pay back on time saved", "About 5 months"],
        ],
        note: "Worked example, not client figures. A$33 an hour is the Clerks Award Level 2, Year 1 rate of A$1,119.10 a week from 1 July 2026 over 38 hours, plus 12% super, before payroll tax and leave. A$100 a month is the top of a typical platform cost for one workflow. Time saved is only part of the case: fewer keying errors and deposits invoiced the day a quote is accepted matter too, but we have not put a number on them.",
      },
      {
        type: "prose",
        heading: "Why getting invoices out quickly matters",
        paragraphs: [
          "Xero's own small business data puts the average time to be paid in Australia at 22.9 days in the June 2026 quarter, with invoices paid 6.0 days late on average. Xero notes part of that quarter's improvement is seasonal. You cannot control when customers pay, but you can control how soon the invoice goes out and how steadily it is followed up.",
          "In a survey commissioned by OpenAI of more than 1,000 Australian small and medium business owners, published 6 September 2026, 62% said quoting, invoicing or scheduling took up more of their week than the work itself. That is self-reported, so treat it as a sign of how common the problem is rather than a measure of yours.",
        ],
      },
      {
        type: "prose",
        heading: "When this is not worth building",
        paragraphs: [
          "If you raise a handful of invoices a week, retyping is cheaper than any integration. If your job software already invoices into Xero and payments sync back, as ServiceM8 and Tradify do, turn on Xero's reminders and Pay now button before paying anyone. If you use HubSpot, your contacts are clean and invoices only ever start in one system, the free Data sync app is probably enough.",
          "If you run MYOB rather than Xero, expect a longer build. In our November 2026 check we found no official MYOB app on Zapier or Make and no native n8n node, so MYOB connections usually go through its API.",
          "If you are not sure which case you are in, our [AI Operations Audit](/ai-operations-audit) maps your current set-up for A$1,000 and may end with the advice to change a few settings rather than build anything. See [pricing](/pricing) for what each stage includes.",
        ],
      },
      {
        type: "links",
        heading: "Related guides",
        links: [
          { href: "/blog/hubspot-xero-integration-guide", label: "Xero HubSpot integration guide", note: "Set-up, limits and common sync errors" },
          { href: "/integrations/servicem8", label: "ServiceM8 AI and automation", note: "What ServiceM8 does itself and what to add" },
          { href: "/integrations/n8n", label: "n8n consultant for Australian businesses", note: "Self-hosted or cloud, and when Make or Zapier suits better" },
          { href: "/pricing", label: "Pricing", note: "Audit, build and support in AUD" },
        ],
      },
    ],
    faq: [
      [
        "Does ServiceM8 integrate with Xero?",
        "Yes. ServiceM8's own integration syncs clients, items and payments both ways, raises invoices in Xero from the job and imports tax rates and income accounts from Xero. Its Xero page does not mention quotes, so an accepted quote does not create anything in Xero unless you build that step.",
      ],
      [
        "Does HubSpot integrate with Xero?",
        "Yes. HubSpot's free Data sync app syncs contacts, products, invoices and payments, with a direction you choose for each. Draft invoices do not sync to Xero and HubSpot tax rates do not go to Xero. Our [Xero HubSpot integration guide](/blog/hubspot-xero-integration-guide) covers the rest.",
      ],
      [
        "Who can connect ServiceM8 or HubSpot to Xero in Australia?",
        "Xero advisors and bookkeepers set up the accounting side, HubSpot partners work inside HubSpot, and automation specialists build the workflow between them. We do the last of these remotely across Australia, from A$3,500 for one workflow, and we ask your bookkeeper to sign off the GST mapping.",
      ],
      [
        "Can Xero chase overdue invoices automatically?",
        "Yes. Xero sends reminders before and after the due date, and a Pay now button lets customers pay online. You can turn reminders off for one invoice. If you want SMS, call tasks or different handling for different customers, that is a workflow built around Xero's reminders.",
      ],
      [
        "What does a Xero integration cost?",
        "The native connections in ServiceM8, Tradify and HubSpot cost nothing extra on top of your subscriptions. A workflow we build starts at A$3,500, plus a platform cost that is often under A$100 a month for one workflow. Support is optional from A$490 a month.",
      ],
    ],
    sources: [
      { label: "Xero: send invoices online (Australia)", url: "https://www.xero.com/au/accounting-software/send-invoices/", date: "Viewed 1 December 2026" },
      { label: "Xero: JAX, AI in accounting (Australia)", url: "https://www.xero.com/au/ai-in-accounting/jax/", date: "Viewed 1 December 2026" },
      { label: "Xero Small Business Insights: late payments in Australia", url: "https://www.xero.com/au/guides/xsbi-late-payments-australia/", date: "June 2026 quarter, viewed 1 December 2026" },
      { label: "ServiceM8 and Xero integration (Australia)", url: "https://www.servicem8.com/au/xero", date: "Viewed 1 December 2026" },
      { label: "HubSpot Knowledge Base: connect HubSpot and Xero (data sync)", url: "https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync", date: "Updated 29 October 2026, viewed 1 December 2026" },
      { label: "Xero App Store Australia: Tradify", url: "https://apps.xero.com/au/app/tradify", date: "Viewed 1 December 2026" },
      { label: "Zapier: Xero integrations", url: "https://zapier.com/apps/xero/integrations", date: "Viewed 1 December 2026" },
      { label: "Make: Xero integration", url: "https://www.make.com/en/integrations/xero", date: "Viewed 1 December 2026" },
      { label: "n8n docs: Xero node", url: "https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.xero/", date: "Viewed 1 December 2026" },
      { label: "Fair Work Commission: Clerks Private Sector Award 2020, minimum rates", url: "https://awards.fairwork.gov.au/MA000002.html", date: "From 1 July 2026, viewed 1 December 2026" },
      { label: "ATO: superannuation guarantee rate of 12%", url: "https://www.ato.gov.au/businesses-and-organisations/small-business-newsroom/the-final-sg-rate-increase-is-coming-on-1-july", date: "From 1 July 2025" },
      { label: "Dynamic Business: CommBank and OpenAI are betting AI can fix the tradie admin problem (OpenAI-commissioned survey of more than 1,000 Australian SMB owners)", url: "https://dynamicbusiness.com/news/commbank-and-openai-are-betting-ai-can-fix-the-tradie-admin-problem", date: "6 September 2026" },
    ],
    related: [
      { href: "/blog/hubspot-xero-integration-guide", label: "Xero HubSpot integration guide" },
      { href: "/integrations/servicem8", label: "ServiceM8 AI and automation" },
      { href: "/integrations/n8n", label: "n8n consultant" },
      { href: "/ai-operations-audit", label: "AI Operations Audit" },
      { href: "/pricing", label: "Pricing" },
    ],
    checked: "1 December 2026",
  },
  {
    kind: "integration",
    slug: "n8n",
    path: "/integrations/n8n",
    name: "n8n",
    summary: "What n8n is, self-hosted or cloud at current prices, when Make or Zapier suits you better, and what an n8n build costs with us.",
    title: "n8n consultant for Australian businesses",
    description:
      "n8n consultant for Australian businesses: what n8n is, self-hosted or cloud, current pricing, when Make or Zapier suits better, and build costs in AUD.",
    kicker: "n8n integration",
    h1: "n8n consultant for Australian small businesses",
    lead:
      "n8n is a workflow automation tool you can run on n8n's cloud or on your own server, including one in Australia. We set it up, build the workflows and look after them, and we tell you when Make or Zapier would suit you better.",
    answer: [
      "n8n connects your software and runs workflows with AI steps, much like Make or Zapier. Two things set it apart. Its cloud plans charge per workflow run rather than per step, and its free Community Edition can be self-hosted on a server you choose, including an Australian cloud region. n8n Cloud starts at €20 a month billed annually for 2,500 runs, and its hosted data is stored in Frankfurt, Germany.",
      "We build n8n workflows for Australian small businesses remotely, from A$3,500 for one workflow, with support from A$490 a month if you want us to keep it running. If your workflows are short and your own staff will change them, Make or Zapier is usually the better choice, and we will say so.",
    ],
    sections: [
      {
        type: "prose",
        heading: "What n8n is",
        paragraphs: [
          "A workflow in n8n starts with a trigger, such as a new form entry, a webhook from your job software or a time of day, and runs a chain of steps: look something up, ask an AI model to sort it, create a record, send a message. Steps can branch, loop and retry, and a code step handles anything the visual steps cannot.",
          "n8n has ready-made nodes for much of the software Australian small businesses run. ServiceM8 built and maintains its own [n8n node](https://n8n.io/integrations/servicem8/), verified by n8n, which can create jobs from templates, add notes, send jobs to a queue and send email and SMS. The [Xero node](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.xero/) creates and updates contacts and invoices, with an HTTP step for the rest of the Xero API. For software without a node, the HTTP step calls its API directly.",
        ],
      },
      {
        type: "table",
        heading: "n8n Cloud or self-hosted",
        intro: "Prices and features from n8n's own pages, checked 1 December 2026. Vendor prices change, so check the live page before you budget.",
        columns: ["", "n8n Cloud", "Self-hosted Community Edition"],
        rows: [
          ["Price", "Starter €20 a month billed annually for 2,500 workflow runs. Pro €50 a month billed annually for 10,000", "No licence fee. You pay for the server and the time to maintain it"],
          ["How usage is counted", "Per workflow run, with unlimited steps in each run", "Not counted. Limited by the size of your server"],
          ["Where data is stored", "In the EU, on servers in Frankfurt, Germany", "Wherever you run it, including an Australian cloud region"],
          ["Updates, backups and security", "Handled by n8n", "Yours, or whoever your agreement names"],
          ["Features", "Depend on the plan", "Almost the full feature set. Not included: SSO, environments, Git version control, external secrets, log streaming, and sharing workflows and credentials, among others"],
          ["Suits", "Most small businesses starting out", "Businesses with a reason to keep data in Australia and someone to look after a server"],
        ],
        note: "n8n's Business plan, €667 a month billed annually, is listed as self-hosted. €20 a month is about A$33 at the exchange rate in our [n8n, Make and Zapier comparison](/blog/n8n-vs-make-vs-zapier-australia).",
      },
      {
        type: "table",
        heading: "When Make or Zapier is the better choice",
        intro: "n8n is not the right tool for every business. The platform matters less than a clear process, so we pick the one your team can live with.",
        columns: ["Choose", "When", "Starting price"],
        rows: [
          ["Zapier", "Short, step-by-step workflows that office staff will build and change themselves, or an app only Zapier connects to", "Free for 100 tasks a month. Pro from US$19.99 a month billed annually for 750 tasks"],
          ["Make", "Workflows with branches and filters that a trained staff member can follow on a visual map, at lower cost than Zapier at volume", "Free for 1,000 credits a month. Paid plans priced by the credit volume you choose"],
          ["n8n", "Long workflows with several AI steps or custom code, data kept on a server you choose, and someone to maintain it", "Cloud from €20 a month billed annually. Self-hosted is free plus server costs"],
        ],
        note: "Zapier counts each completed action as a task and Make counts most actions as one credit, so long workflows cost more there than on n8n's per-run pricing. Short ones often cost less.",
      },
      {
        type: "workflows",
        heading: "What we build on n8n",
        intro: "Three examples of the kind of work that suits n8n. Each is scoped and priced before we start.",
        items: [
          {
            title: "Enquiries sorted into ServiceM8",
            copy:
              "Website forms, emails and missed-call messages land in one workflow. An AI step reads each one, picks the job type and urgency and checks the suburb is in your service area. ServiceM8's own node creates the job from the right template and texts the customer asking for photos. See our [ServiceM8 page](/integrations/servicem8) for what ServiceM8 already does itself.",
            flow: ["Form, email or message", "AI sorts type and urgency", "Service area check", "Job from template", "SMS for photos"],
          },
          {
            title: "Job software to Xero, with checks",
            copy:
              "An accepted quote or a completed job starts the workflow. It checks the customer matches one Xero contact, creates a draft invoice with the right GST code and leaves it for your bookkeeper to approve. Anything that fails a check goes to a person. See [Xero automation](/integrations/xero).",
            flow: ["Quote accepted or job done", "Contact matched", "Draft invoice in Xero", "Bookkeeper approves"],
          },
          {
            title: "Booking by SMS",
            copy:
              "A customer texts to book, an AI step reads the reply, the workflow offers times from your calendar and confirms the booking. Our guide to [SMS booking with n8n and Twilio](/blog/ai-booking-workflow-n8n-twilio-google-calendar) walks through it with Australian numbers and Spam Act consent.",
            flow: ["Customer texts", "AI reads the request", "Times offered", "Booking confirmed"],
          },
        ],
      },
      {
        type: "list",
        heading: "What an n8n build costs with us",
        intro: "Our prices are the same whichever platform we build on.",
        items: [
          "A free 20-minute call to check whether n8n is the right tool for what you want to automate.",
          "Implementation from A$3,500 for one workflow across one or two systems, with a written scope and a fixed quote. More systems, approval steps and AI decisions raise the price.",
          "If you self-host, setting up the server is part of the build quote. The server is billed to your business by the cloud provider you choose, and your agreement says who applies n8n and server updates.",
          "Support from A$490 a month: monitoring, replaying failed runs and fixes when a connected tool changes.",
          "Running costs billed to you directly: n8n Cloud or your server, plus AI model usage.",
          "Everything runs in accounts your business owns, so you can take the workflows elsewhere.",
        ],
      },
      {
        type: "prose",
        heading: "When n8n is not worth it",
        paragraphs: [
          "If a workflow runs a handful of times a month, any platform's subscription and upkeep will usually cost more than the time it saves. If your software already has a native integration that does the job, such as ServiceM8 or Tradify invoicing into Xero, use it and skip the automation platform.",
          "Do not self-host n8n to save €20 a month unless someone will patch and back up the server. A self-hosted server that nobody looks after is a security risk holding your customers' details. And if your office manager wants to build and change workflows without help, Zapier or Make will be easier for them than n8n.",
        ],
      },
      {
        type: "links",
        heading: "Related guides",
        links: [
          { href: "/blog/n8n-vs-make-vs-zapier-australia", label: "n8n vs Make vs Zapier for Australian businesses", note: "Pricing in AUD, hosting and connectors" },
          { href: "/integrations/xero", label: "Xero automation", note: "ServiceM8 and HubSpot to Xero, and invoice chasing" },
          { href: "/integrations/servicem8", label: "ServiceM8 AI and automation", note: "Built-in features and add-on workflows" },
          { href: "/pricing", label: "Pricing", note: "Audit, build and support in AUD" },
        ],
      },
    ],
    faq: [
      [
        "What is n8n used for?",
        "Connecting business software and running workflows between it: new enquiries into job software, invoices into Xero, SMS replies, daily summaries. It suits workflows with several AI steps or custom logic, and businesses that want to choose where the data is stored.",
      ],
      [
        "Can n8n be hosted in Australia?",
        "Yes, if you self-host. The Community Edition runs on any server you choose, including an Australian cloud region, and you are then responsible for updates, backups and security. n8n Cloud stores data in Frankfurt, Germany.",
      ],
      [
        "How much does n8n cost in Australia?",
        "n8n Cloud Starter is €20 a month billed annually for 2,500 workflow runs, about A$33, and Pro is €50 a month for 10,000. The self-hosted Community Edition has no licence fee, but you pay for the server. A build with us starts at A$3,500.",
      ],
      [
        "Is n8n better than Make or Zapier?",
        "For long workflows with AI steps, or when data must stay on a server you choose, often yes. For short workflows that office staff will maintain themselves, Zapier or Make is usually easier. Our [comparison of the three](/blog/n8n-vs-make-vs-zapier-australia) prices a sample workflow on each.",
      ],
      [
        "Who looks after the workflows once they are built?",
        "You choose. We hand over documentation and train the person who will own it, or we monitor and fix it under support from A$490 a month. If you self-host, the agreement names who applies n8n and server updates, because someone has to.",
      ],
    ],
    sources: [
      { label: "n8n: pricing", url: "https://n8n.io/pricing/", date: "Viewed 1 December 2026" },
      { label: "n8n docs: Community Edition features", url: "https://docs.n8n.io/hosting/community-edition-features/", date: "Viewed 1 December 2026" },
      { label: "n8n: ServiceM8 integration", url: "https://n8n.io/integrations/servicem8/", date: "Viewed 1 December 2026" },
      { label: "n8n docs: Xero node", url: "https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.xero/", date: "Viewed 1 December 2026" },
      { label: "Zapier: pricing", url: "https://zapier.com/pricing", date: "Viewed 1 December 2026" },
      { label: "Make: pricing", url: "https://www.make.com/en/pricing", date: "Viewed 1 December 2026" },
    ],
    related: [
      { href: "/blog/n8n-vs-make-vs-zapier-australia", label: "n8n vs Make vs Zapier" },
      { href: "/integrations/xero", label: "Xero automation" },
      { href: "/integrations/servicem8", label: "ServiceM8 AI and automation" },
      { href: "/pricing", label: "Pricing" },
    ],
    checked: "1 December 2026",
  },
];
