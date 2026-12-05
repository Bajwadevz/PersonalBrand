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
        heading: "ServiceM8 Phone Agent or a connected AI receptionist?",
        intro: "Searches for a ServiceM8 AI receptionist usually mean one of these two. The Phone Agent column is from ServiceM8's [phone page](https://www.servicem8.com/au/phone) and [Phone Agent help article](https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-phone-agent/introducing-the-servicem8-phone-agent), checked 3 December 2026.",
        columns: ["", "ServiceM8 Phone Agent", "A connected AI receptionist we build"],
        rows: [
          [
            "Plan you need",
            "ServiceM8 Phone on the Connect Plus or Unlimited plan. The Connect plan does not list the Phone Agent",
            "Your current ServiceM8 account, connected through ServiceM8's API, plus a voice platform and phone number billed to your business. We check API access on your plan first",
          ],
          [
            "Price",
            "Connect Plus $49 a month with 500 minutes and 8c a minute after that. Unlimited $199 a month. One-month free trial",
            "Build from A$3,500, plus call minutes and platform fees paid to each vendor. See [pricing](/pricing) for the running costs",
          ],
          [
            "What lands in ServiceM8",
            "Messages saved to the Inbox, an online booking submitted for the caller or a booking link texted. Every call is logged with a summary, transcript and recording. The help article does not say it creates jobs",
            "A job created from the right template with the job type, urgency and suburb checked, and a text asking the caller for photos",
          ],
          [
            "Website and email enquiries",
            "Not covered in the help article. It answers ServiceM8 Phone calls",
            "The same workflow can take website forms and emails, so every enquiry lands in one place",
          ],
          [
            "After hours",
            "An After Hours mode answers common questions, offers a booking form, takes messages and flags urgent issues that qualify for after-hours service. ServiceM8 Phone can also divert after-hours calls to the team member on call",
            "Your own rules, such as urgent jobs to the on-call mobile and everything else booked for the next working day",
          ],
          [
            "Suits",
            "Most businesses already on ServiceM8 Phone. Try it for a month first",
            "Businesses with enquiries from several places, or decisions the Phone Agent cannot make",
          ],
        ],
        note: "ServiceM8 shows these prices on its Australian site without naming the currency. Customers who joined ServiceM8 Phone before 19 September 2025 get the After Hours mode at no extra cost, according to the help article. Planning for the break? Our [Christmas and January call cover guide](/blog/christmas-january-call-cover-australia) compares the options.",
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
          { href: "/blog/christmas-january-call-cover-australia", label: "Christmas and January call cover", note: "Roster, answering service, Phone Agent or AI receptionist over the break" },
          { href: "/blog/quote-follow-up-automation-tradies", label: "Quote follow-up for tradies", note: "Templates, and what ServiceM8's Quote Follow Up already sends" },
          { href: "/blog/ai-call-recording-laws-australia", label: "Is it legal to record calls with an AI receptionist?", note: "Read this before turning on call recording in WA" },
          { href: "/blog/n8n-vs-make-vs-zapier-australia", label: "n8n, Make or Zapier for an Australian business" },
        ],
      },
    ],
    faq: [
      [
        "Does ServiceM8 have an AI receptionist?",
        "Yes. The Phone Agent answers calls on ServiceM8 Phone's Connect Plus and Unlimited plans, in business hours, after hours or as voicemail. It takes messages, submits online bookings and transfers urgent calls. If you need calls, forms and emails turned into sorted jobs, a connected AI receptionist is the alternative, and the table above compares the two.",
      ],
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
      { label: "ServiceM8 Phone plans (Australia)", url: "https://www.servicem8.com/au/phone", date: "Viewed 3 December 2026" },
      { label: "ServiceM8 help: Introducing the ServiceM8 Phone Agent", url: "https://support.servicem8.com/help-center/servicem8-add-ons/servicem8-phone-agent/introducing-the-servicem8-phone-agent", date: "Viewed 3 December 2026" },
      { label: "ServiceM8 pricing comparison (Australia)", url: "https://www.servicem8.com/au/pricing-comparison", date: "Viewed 30 November 2026" },
      { label: "ServiceM8 update: Office Agent", url: "https://www.servicem8.com/updates/servicem8-office-agent", date: "September 2025, viewed 30 November 2026" },
      { label: "ServiceM8 help: Connect ServiceM8 to ChatGPT or Claude", url: "https://support.servicem8.com/help-center/tips-trick-more/more/how-to-connect-servicem8-to-chatgpt-with-mcp.md", date: "Viewed 30 November 2026" },
      { label: "ServiceM8 help: Automation overview", url: "https://support.servicem8.com/help-center/servicem8-add-ons/automation/automation-overview.md", date: "Viewed 30 November 2026" },
      { label: "ServiceM8 help: Quote Follow Up automation", url: "https://support.servicem8.com/help-center/servicem8-add-ons/automation/quote-follow-up-automation.md", date: "Viewed 3 December 2026" },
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
    checked: "3 December 2026",
  },
  {
    kind: "integration",
    slug: "xero",
    path: "/integrations/xero",
    name: "Xero",
    summary: "What Xero already automates, what ServiceM8 and Tradify sync to it, and the workflows we build when invoices still get retyped or chased by hand.",
    title: "Xero automation and integrations in Australia",
    description:
      "Xero automation for Australian small businesses: what Xero does itself, ServiceM8 and Tradify to Xero, invoice chasing, and who builds the workflows.",
    kicker: "Xero integration",
    h1: "Xero automation for Australian small businesses",
    lead:
      "Xero already sends invoice reminders and turns quotes into invoices, and ServiceM8 and Tradify each have their own Xero connection. Here is what each one covers, where it stops, and what we build in the gap.",
    answer: [
      "Who can connect ServiceM8 or Tradify to Xero in Australia? We do, remotely, from A$3,500 for one workflow. Before we build anything we check what the built-in connections already cover, because for many businesses they are enough.",
      "Xero sends invoice reminders before and after the due date, adds a Pay now button and turns an accepted Xero quote into an invoice. ServiceM8 syncs clients, items and payments with Xero both ways and raises invoices in Xero from the job. Tradify shares invoices and items with Xero both ways and sends payments to Xero. A build is worth it when you need the step after these: an accepted quote that creates a deposit invoice, a finished job that becomes an approved invoice, or overdue invoices handled differently for different customers. If your CRM is HubSpot, our [Xero HubSpot integration guide](/blog/hubspot-xero-integration-guide) covers that connection.",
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
              "Xero's [JAX page](https://www.xero.com/au/ai-in-accounting/jax/) says it creates invoices and quotes and, on the Grow plan, matches high-confidence bank transactions, with chat free for subscribers for now. Our guide to [what Xero JAX does](/blog/xero-jax-explained) covers what it cannot see and what still needs connecting.",
          },
          {
            title: "ServiceM8 to Xero",
            copy:
              "Clients and items sync both ways, invoices are raised in Xero from the job, payments sync in both directions, tax rates and income accounts come from Xero, and Australian accounts can send shift times to Xero as timesheets ([ServiceM8](https://www.servicem8.com/au/xero)). More on what ServiceM8 does itself is on our [ServiceM8 page](/integrations/servicem8).",
          },
          {
            title: "HubSpot to Xero",
            copy:
              "HubSpot's free [Data sync app](https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync) syncs contacts, products, invoices and payments with Xero. Its limits and set-up are in our [Xero HubSpot integration guide](/blog/hubspot-xero-integration-guide).",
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
          "Tradify's listing shows payments going from Tradify to Xero. It does not list payments coming back, so check how your team will see what has been paid.",
          "HubSpot's sync has its own rules on draft invoices, GST and history. Our [Xero HubSpot integration guide](/blog/hubspot-xero-integration-guide) sets them out.",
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
          "If you run MYOB rather than Xero, expect a longer build. In our November 2026 check we found no official MYOB app on Zapier or Make and no native n8n node, so MYOB connections usually go through its API. Our [MYOB page](/integrations/myob) covers what MYOB's own AI already does.",
          "If you are not sure which case you are in, our [AI Operations Audit](/ai-operations-audit) maps your current set-up for A$1,000 and may end with the advice to change a few settings rather than build anything. See [pricing](/pricing) for what each stage includes.",
        ],
      },
      {
        type: "links",
        heading: "Related guides",
        links: [
          { href: "/blog/hubspot-xero-integration-guide", label: "Xero HubSpot integration guide", note: "Set-up, limits and common sync errors" },
          { href: "/integrations/servicem8", label: "ServiceM8 AI and automation", note: "What ServiceM8 does itself and what to add" },
          { href: "/blog/xero-jax-explained", label: "What Xero JAX does, and what it cannot see", note: "Xero's AI, its plans and the gaps around it" },
          { href: "/integrations/myob", label: "MYOB AI and automation", note: "If you run MYOB instead of Xero" },
          { href: "/blog/ai-stack-selection-guide", label: "Choosing AI tools around Xero, MYOB and job software", note: "Connector checks before you buy another tool" },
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
        "Does Tradify integrate with Xero?",
        "Yes. Tradify's Xero App Store listing shows invoices and items shared both ways, payments sent from Tradify to Xero, and contacts, accounts and tax rates brought in from Xero. Our [comparison of ServiceM8, Tradify, simPRO and AroFlo](/blog/servicem8-vs-tradify-vs-simpro-vs-aroflo) covers how each one syncs.",
      ],
      [
        "Who can connect ServiceM8 or Tradify to Xero in Australia?",
        "Xero advisors and bookkeepers set up the accounting side, and automation specialists build the workflow between your job software and Xero. We do the second remotely across Australia, from A$3,500 for one workflow, and we ask your bookkeeper to sign off the GST mapping.",
      ],
      [
        "Can Xero chase overdue invoices automatically?",
        "Yes. Xero sends reminders before and after the due date, and a Pay now button lets customers pay online. You can turn reminders off for one invoice. If you want SMS, call tasks or different handling for different customers, that is a workflow built around Xero's reminders.",
      ],
      [
        "What does a Xero integration cost?",
        "The native connections in ServiceM8 and Tradify cost nothing extra on top of your subscriptions. A workflow we build starts at A$3,500, plus a platform cost that is often under A$100 a month for one workflow. Support is optional from A$490 a month.",
      ],
    ],
    sources: [
      { label: "Xero: send invoices online (Australia)", url: "https://www.xero.com/au/accounting-software/send-invoices/", date: "Viewed 3 December 2026" },
      { label: "Xero: JAX, AI in accounting (Australia)", url: "https://www.xero.com/au/ai-in-accounting/jax/", date: "Viewed 3 December 2026" },
      { label: "Xero Small Business Insights: late payments in Australia", url: "https://www.xero.com/au/guides/xsbi-late-payments-australia/", date: "June 2026 quarter, viewed 1 December 2026" },
      { label: "ServiceM8 and Xero integration (Australia)", url: "https://www.servicem8.com/au/xero", date: "Viewed 1 December 2026" },
      { label: "HubSpot Knowledge Base: connect HubSpot and Xero (data sync)", url: "https://knowledge.hubspot.com/integrations/connect-hubspot-and-xero-data-sync", date: "Updated 29 October 2026, viewed 1 December 2026" },
      { label: "Xero App Store Australia: Tradify", url: "https://apps.xero.com/au/app/tradify", date: "Viewed 3 December 2026" },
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
      { href: "/integrations/myob", label: "MYOB AI and automation" },
      { href: "/integrations/n8n", label: "n8n consultant" },
      { href: "/ai-operations-audit", label: "AI Operations Audit" },
      { href: "/pricing", label: "Pricing" },
    ],
    checked: "3 December 2026",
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
        intro: "Prices from n8n's pricing page, checked 3 December 2026, and features from its docs, checked 1 December 2026. Vendor prices change, so check the live page before you budget.",
        columns: ["", "n8n Cloud", "Self-hosted Community Edition"],
        rows: [
          ["Price", "Starter €20 a month billed annually for 2,500 workflow runs. Pro €50 a month billed annually for 10,000", "No licence fee. You pay for the server and the time to maintain it"],
          ["How usage is counted", "Per workflow run, with unlimited steps in each run", "Not counted. Limited by the size of your server"],
          ["Where data is stored", "In the EU, on servers in Frankfurt, Germany", "Wherever you run it, including an Australian cloud region"],
          ["Updates, backups and security", "Handled by n8n", "Yours, or whoever your agreement names"],
          ["Features", "Depend on the plan", "Almost the full feature set. Not included: SSO, environments, Git version control, external secrets, log streaming, and sharing workflows and credentials, among others"],
          ["Suits", "Most small businesses starting out", "Businesses with a reason to keep data in Australia and someone to look after a server"],
        ],
        note: "n8n's Business plan, €667 a month billed annually, is listed as self-hosted. €20 a month is about A$33 at the Reserve Bank's rate for 3 December 2026.",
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
        type: "table",
        heading: "What n8n costs in A$: our prices and n8n's plans",
        intro: "Our prices are fixed and the same whichever platform we build on. n8n publishes its plan prices in euros (€), billed annually. We converted them at the Reserve Bank's rate for 3 December 2026, when A$1 bought €0.6121. n8n bills you directly, at the rate on the day.",
        columns: ["Item", "Published price", "About in A$", "What it covers"],
        rows: [
          ["Free 20-minute call with us", "Free", "Free", "Whether n8n is the right tool for what you want to automate"],
          ["AI Operations Audit with us", "A$1,000 fixed price", "A$1,000", "Up to two workflows and three systems mapped, with a costed first build. Most clients start with the audit. If you can already show us the workflow and name the systems, we quote the build directly."],
          ["n8n build with us", "From A$3,500", "From A$3,500", "One workflow across one or two systems, with a written scope and a fixed quote. More systems, approval steps and AI decisions raise the price. Self-hosted server set-up is part of the quote"],
          ["Support with us", "Optional, from A$490 a month", "From A$490 a month", "Monitoring, replaying failed runs and fixes when a connected tool changes"],
          ["n8n Cloud Starter", "€20 a month, billed annually", "About A$33 a month", "2,500 workflow executions a month, hosted by n8n"],
          ["n8n Cloud Pro", "€50 a month, billed annually", "About A$82 a month", "10,000 workflow executions a month, hosted by n8n"],
          ["n8n Business", "€667 a month, billed annually", "About A$1,090 a month", "40,000 workflow executions a month, self-hosted only. n8n's Startup plan offers 50% off Business to businesses under 20 employees that qualify"],
          ["n8n Community Edition", "No licence fee", "Server costs only", "Self-hosted on a server you choose, which your business pays for and someone must maintain"],
        ],
        note: "n8n's page offers monthly billing too, and says annual billing saves 17%. Running costs such as n8n, your server and AI model usage are billed to your business directly. Everything runs in accounts your business owns, so you can take the workflows elsewhere.",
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
          { href: "/blog/building-internal-ai-tools", label: "Build or buy your own AI tool", note: "When a small team should build, with a five-year cost comparison" },
          { href: "/blog/best-no-code-ai-tools-for-operators-2026", label: "No-code AI tools worth paying for", note: "The AI already in Xero and ServiceM8, and one automation platform" },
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
        "n8n publishes its prices in euros. Cloud Starter is €20 a month billed annually for 2,500 workflow executions, about A$33, and Pro is €50 a month for 10,000, about A$82. The self-hosted Community Edition has no licence fee, but you pay for the server. A build with us starts at A$3,500, with support from A$490 a month.",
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
      { label: "n8n: pricing (published in euros)", url: "https://n8n.io/pricing/", date: "Viewed 3 December 2026" },
      { label: "Reserve Bank of Australia: exchange rates", url: "https://www.rba.gov.au/statistics/frequency/exchange-rates.html", date: "Rate for 3 December 2026" },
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
  {
    kind: "integration",
    slug: "simpro",
    path: "/integrations/simpro",
    name: "simPRO",
    summary: "What simPRO and Simpro Lightning already automate, where they stop, and the add-on workflows we build around them.",
    title: "simPRO automation, AI and integrations",
    description:
      "simPRO automation for Australian trades: what Simpro Lightning, Data Feed, Fast Cash and SMS already do, where they stop, and what an add-on build costs.",
    kicker: "simPRO integration",
    h1: "simPRO automation and AI: what is built in and what to add",
    lead:
      "simPRO now has AI for technicians, a business data assistant, two-way SMS and an add-on that reads emailed documents. Here is what each one does, where it stops, and when an independent build is worth paying for.",
    answer: [
      "simPRO already automates a lot. Simpro Lightning adds eight features, including AI job notes and daily job briefs for technicians, JustAsk for questions about your business data, an AI Scheduler that suggests the best-fit technician, and Two-Way Messaging. JustDo, launched in November 2026, drafts jobs, quotes and tasks from emails and attachments for staff to approve. Notifications send email or SMS on a schedule or when a workflow step is reached. Data Feed turns emails and attached documents into leads, quotes, jobs and supplier invoices, and Fast Cash follows up unpaid invoices by email.",
      "The gaps are at the edges: phone calls, enquiries that arrive as free text from several places, and replies that need a decision. We build workflows for those gaps remotely, from A$3,500 for one workflow, with support from A$490 a month. We are an independent automation business, not a Simpro partner, and we check what your simPRO licence already includes before we quote.",
    ],
    sections: [
      {
        type: "cards",
        heading: "What simPRO has built in",
        intro: "Checked against Simpro's own help guide, the Xero App Store and dated trade press on 3 December 2026. Simpro's main website would not load for our checks, so we relied on its help guide and the reports linked below. Vendor features change, so check the linked page before you decide.",
        items: [
          {
            title: "Simpro Lightning",
            copy:
              "An AI layer across Simpro Premium and the Simpro Mobile app. Simpro's [help guide](https://helpguide.simprogroup.com/articles/help-guide/about-lightning) lists eight features: FieldReady (training videos for field staff), JobReady (a summary of the day's work and materials), JobScribe (drafts job notes for the technician to review before saving), JobBrief (a summary of work completed each day), GPS Time Tracking, Two-Way Messaging, JustAsk (reports, dashboards and questions about your data) and an AI Scheduler that recommends a technician for each job. The help article does not list a price.",
          },
          {
            title: "AI Scheduler (RAIN release)",
            copy:
              "Simpro's July 2026 RAIN release added an Intelligent AI Scheduler that weighs location, skills, certifications and real-time availability when assigning technicians. CFOtech reported that the update is available to existing Lightning customers at no additional cost ([CFOtech, 9 July 2026](https://cfotech.com.au/story/simpro-launches-rain-with-ai-tools-for-field-service)).",
          },
          {
            title: "JustDo",
            copy:
              "An AI office agent for Simpro, AroFlo and BigChange customers on Lightning. Staff type, speak or attach an email, photo, PDF or spreadsheet, and JustDo can draft a job from an emailed repair request, check for an existing customer, start a quote, create tasks in bulk or raise a purchase order. Nothing is saved until staff review a preview, and it uses a credit-based model ([IT Brief, 12 November 2026](https://itbrief.com.au/story/simpro-launches-justdo-ai-agent-for-trade-businesses)).",
          },
          {
            title: "Two-Way Messaging",
            copy:
              "Send and receive SMS with customers and staff inside Simpro Premium. Replies join the conversation for that phone number, are matched to customers, sites and staff, and can be linked to a quote, job or invoice. It is available on Australian builds for Lightning users with an SMS credit plan, and Australian set-up includes a compliance review that can take a few days ([Simpro help](https://helpguide.simprogroup.com/articles/help-guide/two-way-sms)).",
          },
          {
            title: "Notifications and SMS",
            copy:
              "Notifications send email or SMS on a schedule or when a workflow requirement is met, such as a courtesy reminder before an invoice is due or a text to a contractor confirming job details ([Simpro help](https://helpguide.simprogroup.com/Content/Service-and-Enterprise/Notifications.htm)). SMS uses prepaid credits and every message is kept in an SMS log ([Simpro help](https://helpguide.simprogroup.com/Content/Service-and-Enterprise/Use-simPRO-SMS.htm)).",
          },
          {
            title: "Data Feed",
            copy:
              "An add-on that reads forwarded emails and attached PDFs, CSVs, spreadsheets and text files, and creates new leads, service quotes, service jobs, tasks and supplier invoices in Simpro Premium. Each feed can run automatically or wait for your confirmation, and if required data is missing a person enters it ([Simpro help](https://helpguide.simprogroup.com/articles/help-guide/about-simpro-data-feed)).",
          },
          {
            title: "Fast Cash AR Agent",
            copy:
              "Accounts receivable follow-up that evaluates customer payment risk, sends automated email outreach and routes escalations to the right person. You can view, pause and cancel the automated emails. Access is through a demo or your Simpro account manager ([Simpro help](https://helpguide.simprogroup.com/articles/help-guide/fast-cash-ar-agent)).",
          },
          {
            title: "Recurring jobs",
            copy:
              "A recurring job is a template with the job details, materials and labour. Simpro creates the job from the template at regular intervals, with automated job creation on by default ([Simpro help](https://helpguide.simprogroup.com/articles/help-guide/recurring-jobs)).",
          },
          {
            title: "Xero integration",
            copy:
              "Payments, invoices, contacts, tax rates and credit notes sync both ways. Accounts and tracking categories come from Xero, and timesheets and manual journals go to Xero. The listing showed 3.6 stars from 69 reviews ([Xero App Store](https://apps.xero.com/au/app/simpro)).",
          },
        ],
      },
      {
        type: "table",
        heading: "simPRO integrations: ways to connect it to your other tools",
        intro: "Which route we use depends on what the workflow needs to do. Each one is published by Simpro or by the connector's maker.",
        columns: ["Route", "What it can do", "Good for"],
        rows: [
          [
            "Zapier",
            "12 triggers, including New Job, Job Updated, New Quote and Quote Updated, and 10 actions, including Create Lead, Create Service Job, Create Service Quote, Update Job and Attach File to Job ([Zapier](https://zapier.com/apps/simpro/integrations))",
            "Simple hand-offs, such as a web form creating a lead",
          ],
          [
            "Simpro API",
            "A REST interface to view, create and change records on Simpro Premium builds, using OAuth2 ([Simpro API FAQs](https://helpguide.simprogroup.com/articles/help-guide/api-faqs))",
            "Workflows with several steps, AI decisions or records Zapier does not cover",
          ],
          [
            "n8n",
            "We did not find a Simpro node in n8n's integrations directory in our December 2026 check, so n8n workflows call the Simpro API with an HTTP step",
            "Workflows with AI steps, or data kept on a server you choose. See our [n8n page](/integrations/n8n)",
          ],
          [
            "Data Feed",
            "Simpro's own add-on for turning emails and attachments into records, described above",
            "Supplier invoices and work orders that arrive in a consistent format",
          ],
        ],
      },
      {
        type: "list",
        heading: "Where the built-in features stop",
        items: [
          "None of the eight Lightning features in Simpro's help guide answers phone calls. Missed calls and after-hours calls need their own path into simPRO.",
          "Data Feed works from forwarded emails and attachments. Its help article does not mention AI, and when a feed cannot find the data it needs, a person enters it. A rambling enquiry from a website form or Facebook is a different job.",
          "Notifications send the message you set up when a trigger or date is reached. Two-Way Messaging logs the reply for your team, and someone still reads it and decides what happens next.",
          "Fast Cash's help article only mentions email. An SMS on the due date or a call task for a customer who has paid late before is not described.",
          "Zapier's simPRO triggers cover customers, jobs, quotes, schedules and sites. There are no invoice or payment triggers, so anything around payments goes through the API or Xero.",
          "Simpro does not publish prices on any page we could open, and the Lightning help article does not list one. Ask your account manager what your licence includes before paying anyone to rebuild it.",
        ],
      },
      {
        type: "workflows",
        heading: "Three add-on workflows we build",
        intro: "Each one starts where a built-in feature stops. Builds start at A$3,500 for one workflow, with support from A$490 a month if you want us to look after it.",
        items: [
          {
            title: "Calls, forms and emails to a sorted lead",
            copy:
              "Missed-call messages, website forms and emails land in one place. An AI step reads each one, picks the job type, checks the suburb is in your service area and marks urgent work. The workflow creates the lead or service job in simPRO, texts the customer asking for photos, and sends urgent jobs to the on-call mobile. Anything it is unsure about goes to a person.",
            flow: ["Call, form or email", "AI reads and sorts", "Service area check", "Lead or job in simPRO", "SMS for photos", "Urgent ones to on-call"],
          },
          {
            title: "Accepted quote to next steps",
            copy:
              "When a quote changes to accepted in simPRO, the workflow sends the customer a confirmation with what happens next, creates a task for the office to order materials and raise the deposit invoice, and flags the job if the deposit has not been paid three days later. Payments already sync from Xero to simPRO, so the check reads simPRO.",
            flow: ["Quote accepted", "Customer told next steps", "Materials and deposit task", "Deposit checked at 3 days", "Flagged if unpaid"],
          },
          {
            title: "Service reminders that read the reply",
            copy:
              "For air con, fire and other servicing work that does not fit a fixed cycle. The workflow finds completed jobs due for a service, sends an SMS with a booking link to customers who agreed to receive one, reads the reply, and puts a job in the right queue to book. Replies it cannot understand go to a person.",
            flow: ["Completed job due for service", "Reminder SMS", "Reply read", "Job queued to book", "Unclear replies to a person"],
          },
        ],
      },
      {
        type: "prose",
        heading: "When the built-in tools are enough",
        paragraphs: [
          "If your problem is unpaid invoices, ask Simpro about Fast Cash before paying anyone. If supplier invoices and work orders arrive by email in a consistent format, Data Feed is built for that. If your maintenance runs on a fixed cycle, recurring jobs already create the work, and Notifications can text customers at set points.",
          "If you are on Lightning, turn on Two-Way Messaging and JobScribe and give them a month on real jobs, and try JustDo on the emails your office retypes. You will see what they miss.",
          "Pay for an add-on when you can name the gap: calls and enquiries from several places, a step after the quote is accepted, or a decision the built-in tools cannot make. If you are not sure, our [AI Operations Audit](/ai-operations-audit) maps your current setup for A$1,000, and it may end with the advice to change a few settings rather than build anything.",
        ],
      },
      {
        type: "prose",
        heading: "AroFlo AI: the same group, a similar AI layer",
        paragraphs: [
          "AroFlo belongs to the same group as Simpro. Its [Lightning page](https://aroflo.com/lightning), viewed 3 December 2026, lists JustAsk for plain-language questions about your data and four agents for field staff: FieldReady, JobReady, JobScribe and JobBrief. The page does not list a price.",
          "The July 2026 RAIN release gave AroFlo real-time schedule re-optimisation when a job is cancelled or an urgent call comes in, and safety forms that use a photo of the workplace to identify hazards ([CFOtech, 9 July 2026](https://cfotech.com.au/story/simpro-launches-rain-with-ai-tools-for-field-service)). JustDo was announced for AroFlo Lightning customers too. As with simPRO, none of these answer the phone, so missed calls and website enquiries still need their own path in. Our [comparison of ServiceM8, Tradify, simPRO and AroFlo](/blog/servicem8-vs-tradify-vs-simpro-vs-aroflo) covers AroFlo's Xero and MYOB sync.",
        ],
      },
      {
        type: "links",
        heading: "Related guides",
        links: [
          { href: "/blog/servicem8-vs-tradify-vs-simpro-vs-aroflo", label: "ServiceM8 vs Tradify vs simPRO vs AroFlo", note: "Prices, Xero and MYOB sync and AI features compared" },
          { href: "/integrations/xero", label: "Xero automation", note: "Job software to Xero, and invoice chasing" },
          { href: "/integrations/myob", label: "MYOB AI and automation", note: "What MYOB's own AI does, and simPRO to MYOB" },
          { href: "/blog/quote-follow-up-automation-tradies", label: "Quote follow-up for tradies", note: "Templates and what your job software already sends" },
          { href: "/solutions/ai-receptionist", label: "AI receptionist and missed-call response", note: "For the calls simPRO does not answer" },
          { href: "/blog/missed-call-text-back-systems-home-services", label: "Missed-call text-back for Australian trades", note: "The cheapest first step" },
        ],
      },
    ],
    faq: [
      [
        "Does simPRO have built-in AI?",
        "Yes. Simpro Lightning adds AI job notes, job briefs and training videos in the mobile app, JustAsk for questions about your data, and an AI Scheduler. Fast Cash applies AI to invoice follow-up. Features change, so check Simpro's help guide for the current list.",
      ],
      [
        "Who can automate simPRO in Australia?",
        "Simpro has its own partner network, and independent automation specialists build workflows through the Simpro API and Zapier. We are independent, not a Simpro partner, and we build remotely across Australia from A$3,500 for one workflow. We start by checking what your licence already does.",
      ],
      [
        "Does simPRO integrate with Zapier?",
        "Yes. Zapier lists 12 simPRO triggers, such as New Job and Quote Updated, and 10 actions, such as Create Lead and Create Service Job. It is fine for simple hand-offs. Workflows with several steps or AI decisions usually go through the Simpro API.",
      ],
      [
        "Does simPRO integrate with Xero and MYOB?",
        "Yes. The Xero listing shows payments, invoices, contacts, tax rates and credit notes syncing both ways. Simpro's help guide says its MYOB link works with MYOB AccountRight Plus, AccountRight Premier, Business Pro and Business Lite. Our [MYOB page](/integrations/myob) covers what MYOB's own AI adds, and our [software comparison](/blog/servicem8-vs-tradify-vs-simpro-vs-aroflo) covers both syncs.",
      ],
      [
        "Does AroFlo have AI?",
        "Yes. AroFlo Lightning adds JustAsk for questions about your data and four agents for field staff, and the July 2026 RAIN release added schedule re-optimisation and photo-based safety forms. JustDo, the office agent, was announced for AroFlo Lightning customers in November 2026. None of them answers phone calls.",
      ],
      [
        "What does a simPRO add-on workflow cost?",
        "Our builds start at A$3,500 for one workflow, plus the running cost of the tools, which is often under A$100 a month for one workflow. Support is optional from A$490 a month. simPRO's own add-ons are priced by Simpro. See [pricing](/pricing) for what we include.",
      ],
    ],
    sources: [
      { label: "Simpro help guide: About Lightning", url: "https://helpguide.simprogroup.com/articles/help-guide/about-lightning", date: "Updated 18 October 2026, viewed 3 December 2026" },
      { label: "Simpro help guide: How to use Two-Way Messaging", url: "https://helpguide.simprogroup.com/articles/help-guide/two-way-sms", date: "Updated 5 October 2026, viewed 3 December 2026" },
      { label: "Simpro help guide: Notifications", url: "https://helpguide.simprogroup.com/Content/Service-and-Enterprise/Notifications.htm", date: "Updated 27 November 2026, viewed 3 December 2026" },
      { label: "Simpro help guide: Use Simpro SMS", url: "https://helpguide.simprogroup.com/Content/Service-and-Enterprise/Use-simPRO-SMS.htm", date: "Updated 1 July 2026, viewed 3 December 2026" },
      { label: "Simpro help guide: About Simpro Data Feed", url: "https://helpguide.simprogroup.com/articles/help-guide/about-simpro-data-feed", date: "Updated 28 April 2026, viewed 3 December 2026" },
      { label: "Simpro help guide: Fast Cash AR Agent", url: "https://helpguide.simprogroup.com/articles/help-guide/fast-cash-ar-agent", date: "Updated 28 April 2026, viewed 3 December 2026" },
      { label: "Simpro help guide: How to create recurring jobs", url: "https://helpguide.simprogroup.com/articles/help-guide/recurring-jobs", date: "Updated 27 November 2026, viewed 3 December 2026" },
      { label: "Simpro help guide: API FAQs", url: "https://helpguide.simprogroup.com/articles/help-guide/api-faqs", date: "Updated 11 June 2026, viewed 3 December 2026" },
      { label: "Simpro help guide: Set up MYOB AccountRight Live with Simpro", url: "https://helpguide.simprogroup.com/Content/Service-and-Enterprise/Set-Up-MYOB-AccountRight-Live-with-simPRO.htm", date: "Updated 26 November 2026, viewed 3 December 2026" },
      { label: "Simpro Group: product summary (llms.txt)", url: "https://www.simprogroup.com/llms.txt", date: "Updated 30 June 2026, viewed 3 December 2026" },
      { label: "IT Brief: Simpro launches JustDo AI agent for trade businesses", url: "https://itbrief.com.au/story/simpro-launches-justdo-ai-agent-for-trade-businesses", date: "12 November 2026, viewed 3 December 2026" },
      { label: "CFOtech: Simpro launches RAIN with AI tools for field service", url: "https://cfotech.com.au/story/simpro-launches-rain-with-ai-tools-for-field-service", date: "9 July 2026, viewed 3 December 2026" },
      { label: "AroFlo: Lightning", url: "https://aroflo.com/lightning", date: "Viewed 3 December 2026" },
      { label: "Xero App Store Australia: Simpro", url: "https://apps.xero.com/au/app/simpro", date: "Viewed 3 December 2026" },
      { label: "Zapier: Simpro integrations", url: "https://zapier.com/apps/simpro/integrations", date: "Viewed 3 December 2026" },
    ],
    related: [
      { href: "/blog/servicem8-vs-tradify-vs-simpro-vs-aroflo", label: "ServiceM8 vs Tradify vs simPRO vs AroFlo" },
      { href: "/industries/electricians", label: "AI for electricians" },
      { href: "/industries/plumbing", label: "AI for plumbers" },
      { href: "/industries/air-conditioning", label: "AI for air conditioning businesses" },
      { href: "/integrations/xero", label: "Xero automation" },
      { href: "/integrations/servicem8", label: "ServiceM8 AI and automation" },
      { href: "/pricing", label: "Pricing" },
    ],
    checked: "3 December 2026",
  },
  {
    kind: "integration",
    slug: "cliniko",
    path: "/integrations/cliniko",
    name: "Cliniko",
    summary: "What Cliniko's reminders, follow-ups and recalls already do, where they stop, and the workflows we build for clinics with health privacy in mind.",
    title: "Cliniko automation, reminders and recalls",
    description:
      "Cliniko automation for Australian clinics: what reminders, follow-ups, recalls and connected apps already do, where they stop, and what a build costs.",
    kicker: "Cliniko integration",
    h1: "Cliniko automation: reminders, recalls and what to add",
    lead:
      "Cliniko already sends reminders and follow-up messages and keeps a recall list. Here is what each feature does, where it stops, and when a workflow built around it is worth paying for.",
    answer: [
      "Cliniko sends appointment confirmations by email and reminders by email or SMS, sends follow-up messages from 1 day to 2 years after an appointment, keeps a wait list and takes online bookings. Recalls are a list: you set a recall date on the patient, run the Recalls report and contact patients yourself. SMS costs 10 US cents a message in prepaid credits. We found no AI built into Cliniko itself. AI tools come as connected apps, 36 of them when we checked.",
      "Use the built-in features first. A build is worth it when you want recall messages sent from each patient's recall date with a person approving them, SMS replies sorted before the front desk reads them, or new enquiries turned into patient records. We build those remotely from A$3,500 for one workflow. Patient health information is covered by the Privacy Act whatever your turnover, so in anything we build, a person approves what goes to patients.",
    ],
    sections: [
      {
        type: "cards",
        heading: "What Cliniko has built in",
        intro: "Checked against Cliniko's own website, help centre and API documentation on 3 December 2026. Vendor features change, so check the linked page before you decide.",
        items: [
          {
            title: "Appointment confirmations and reminders",
            copy:
              "Confirmations are email only and go out a couple of minutes after a booking. Reminders can be email or SMS, and each template has its own period and time. A template only sends once it is linked to an appointment type ([Cliniko help](https://help.cliniko.com/en/articles/2890282-a-quick-overview-of-appointment-reminders-confirmations)). Since March 2025 you can send more than one reminder before an appointment ([Cliniko blog](https://www.cliniko.com/blog/news/improvement-to-patient-communications-in-cliniko/)).",
          },
          {
            title: "Follow-up messages",
            copy:
              "Email or SMS templates sent anywhere from 1 day to 2 years after an appointment. You can send to everyone, only patients who arrived or only those who did not, and limit it to patients with no future appointment booked. Follow-ups marked as marketing respect patients who opted out ([Cliniko help](https://help.cliniko.com/en/articles/9825657-a-quick-overview-of-follow-up-messages)).",
          },
          {
            title: "Recalls",
            copy:
              "You create recall types with a duration, add a recall to the patient, then run the Recalls report to see who is due. Cliniko's help article describes contacting those patients by letter or phone and ticking them off as recalled ([Cliniko help](https://help.cliniko.com/en/articles/8410284-set-up-patient-recalls)).",
          },
          {
            title: "SMS and the communications log",
            copy:
              "SMS uses prepaid credits at 10 US cents a message ([Cliniko pricing](https://www.cliniko.com/pricing/)). You can send bulk SMS to a group of patients, and incoming SMS replies show in the communications log ([Cliniko features](https://www.cliniko.com/features/business-management/)).",
          },
          {
            title: "Online bookings and wait list",
            copy:
              "Patients can book online at any hour, bookings go straight into the diary, patients can cancel their own appointments, and you can fill a cancelled slot from your wait list ([Cliniko features](https://www.cliniko.com/features/appointments/)).",
          },
          {
            title: "Xero integration",
            copy:
              "Pushes invoices and allocated payments from Cliniko to Xero. Account-wide two-factor authentication must be on. Payments made with account credit stay open in Xero and need to be recorded there by hand ([Cliniko help](https://help.cliniko.com/en/articles/1023891-integrate-cliniko-with-your-xero-account)).",
          },
          {
            title: "Connected apps, including AI",
            copy:
              "Cliniko lists 106 connected apps, 36 of them under artificial intelligence, including AI scribes and AI receptionists. Cliniko says most were built by third parties and asks you to do your own due diligence ([Cliniko connected apps](https://www.cliniko.com/connected-apps/artificial-intelligence/)).",
          },
        ],
      },
      {
        type: "table",
        heading: "Cliniko integrations: connected apps, Make and the API",
        intro: "Which route we use depends on what the workflow needs to read or change in Cliniko.",
        columns: ["Route", "What it can do", "Good for"],
        rows: [
          [
            "A connected app",
            "Ready-made products for booking, SMS, AI notes, call answering and accounting, listed on [Cliniko's directory](https://www.cliniko.com/connected-apps/)",
            "A common job that one product already does well",
          ],
          [
            "Make",
            "A verified Cliniko app, supported and maintained by Make partner Synergetic GmbH ([Make](https://www.make.com/en/integrations/cliniko))",
            "Workflows with branches, such as a registration form creating a patient",
          ],
          [
            "Cliniko API",
            "A REST API covering patients, appointments, invoices, treatment notes and recalls, among others. Each user has their own API key with that user's permissions, limited to 200 requests a minute ([Cliniko API docs](https://docs.api.cliniko.com/developer-portal/))",
            "Recall lists, reply sorting and anything a connected app does not cover",
          ],
          [
            "n8n",
            "Calls the Cliniko API with an HTTP step",
            "Workflows with AI steps, or data kept on a server you choose. See our [n8n page](/integrations/n8n)",
          ],
        ],
      },
      {
        type: "prose",
        heading: "What the Cliniko API covers",
        paragraphs: [
          "The [Cliniko API](https://docs.api.cliniko.com/developer-portal/) is a REST API that returns JSON. Its reference lists patients, individual and group appointments, invoices, treatment notes and recalls, among many other records. Each user has their own API keys, and a key has the same permissions as the user it belongs to, so we connect with a user set up for the workflow and limited to what it needs.",
          "Requests are limited to 200 a minute per user, and Cliniko asks every request to identify the app and a contact email. The documentation we read on 3 December 2026 does not describe webhooks, so a workflow checks Cliniko on a schedule, such as every few minutes or each morning, rather than reacting the instant something changes.",
        ],
      },
      {
        type: "list",
        heading: "AI receptionists and scribes in Cliniko's connected apps",
        intro: "Cliniko's directory listed 36 apps under artificial intelligence when we checked on 3 December 2026. We have not tested them and do not recommend one over another. Check each one's data storage and terms yourself, as Cliniko asks.",
        items: [
          "AI receptionists that answer patient calls and book into Cliniko, including Aeva, AI Jane, Lyngo, Solium AI and Verbalise.",
          "Front-desk tools that answer by SMS, chat or WhatsApp, including Heron and DemandHub.",
          "AI scribes and note tools that write notes and letters back into Cliniko, including Heidi, Arlo, Perci and PatientNotes.",
          "Re-engagement tools that send follow-ups to patients who have not rebooked, such as Routiq.",
        ],
      },
      {
        type: "list",
        heading: "Where the built-in features stop",
        items: [
          "Recalls are a report. Cliniko's recall help article describes contacting patients by letter or phone, and does not say it sends recall messages on its own.",
          "Follow-up messages are timed from the last appointment, not from the recall date you set for each patient. They work for simple cases, such as everyone who has not rebooked within 6 weeks.",
          "Incoming SMS replies land in the communications log. The pages we read do not say Cliniko acts on a reply, so someone has to read each one and decide what to do.",
          "We found no AI built into Cliniko on its features, pricing or connected apps pages. AI comes from third-party apps, each with its own data terms.",
          "The Xero integration is one way. Invoices and allocated payments go to Xero, and payments made with account credit do not.",
          "The API documentation we read does not describe webhooks, so workflows we build check Cliniko on a schedule rather than reacting the instant something changes.",
        ],
      },
      {
        type: "workflows",
        heading: "Three add-on workflows we build",
        intro: "Each one starts where a built-in feature stops, and a person approves anything new before it goes to patients. Builds start at A$3,500 for one workflow, with support from A$490 a month.",
        items: [
          {
            title: "Recalls sent from the recall date, approved by a person",
            copy:
              "Each morning the workflow reads the recalls due in Cliniko, checks each patient's communication preferences, and drafts an SMS or email with a booking link. The front desk approves the batch before anything is sent. Patients who book drop off the list, and the rest go onto a call list after a week.",
            flow: ["Recalls due today", "Preferences checked", "Messages drafted", "Front desk approves", "Booked or called"],
          },
          {
            title: "SMS replies sorted for the front desk",
            copy:
              "Replies to reminders and follow-ups are read by an AI step and sorted into confirm, reschedule, cancel or question. Anything that mentions symptoms, pain or an urgent problem is flagged for a clinician straight away. Nothing goes back to the patient without a person approving it.",
            flow: ["Patient replies", "AI sorts the reply", "Clinical ones flagged", "Front desk reviews", "Person approves any answer"],
          },
          {
            title: "Enquiries to a new patient record",
            copy:
              "Website forms and missed-call messages are checked against existing patients. New ones are created in Cliniko with only the details you need, and the enquiry goes onto the front desk's call list with the reason for the call. See our [AI receptionist page](/solutions/ai-receptionist) for the phone side.",
            flow: ["Form or missed call", "Existing patient check", "Patient created in Cliniko", "On the call list"],
          },
        ],
      },
      {
        type: "prose",
        heading: "Patient health information and the Privacy Act",
        paragraphs: [
          "The OAIC says the Privacy Act covers any business that provides a health service, regardless of turnover, so the small business exemption does not help a clinic ([OAIC](https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business)). Plan as if the [Australian Privacy Principles](https://www.oaic.gov.au/privacy/australian-privacy-principles) apply to everything a workflow touches.",
          "In practice, we keep treatment notes out of automations unless a workflow needs them, we tell you where each tool stores and processes data, including any overseas provider, and a person approves anything new sent to patients. The OAIC also has [guidance on using commercially available AI products](https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products). We are not lawyers. Get advice for your situation before AI reads patient messages.",
        ],
      },
      {
        type: "prose",
        heading: "When the built-in tools are enough",
        paragraphs: [
          "If no-shows are the problem, set up SMS reminders on every appointment type, add a second reminder, and use the wait list. If you want patients who have not rebooked to hear from you, a follow-up message limited to patients with no future appointment does most of the work at 10 US cents an SMS.",
          "If you want AI notes, pick a scribe from Cliniko's connected apps and check where it stores data. That is cheaper than anything we would build.",
          "Pay for a build when you can name the gap: recalls that depend on each patient's date, replies the front desk cannot keep up with, or enquiries arriving from several places. If you are not sure, our [AI Operations Audit](/ai-operations-audit) maps your current setup for A$1,000 and may end with the advice to change a few settings.",
        ],
      },
      {
        type: "links",
        heading: "Related guides",
        links: [
          { href: "/industries/clinics", label: "AI and automation for clinics", note: "Calls, recalls and no-shows, with the privacy rules" },
          { href: "/solutions/ai-receptionist", label: "AI receptionist set-up", note: "Call answering and missed-call text-back" },
          { href: "/solutions/crm-automation", label: "CRM automation", note: "Call lists and follow-ups that do not slip" },
          { href: "/pricing", label: "Pricing", note: "Audit, build and support in AUD" },
        ],
      },
    ],
    faq: [
      [
        "Does Cliniko send SMS appointment reminders?",
        "Yes. Reminders can go by email or SMS, with the period and time set on each template, and you can send more than one. SMS uses prepaid credits at 10 US cents a message, and the patient needs a mobile number on file.",
      ],
      [
        "Does Cliniko send recall reminders automatically?",
        "Not from the recall itself. Recalls appear on the Recalls report for your team to contact. Follow-up messages can go automatically to patients with no future appointment, timed from their last visit. Sending from each patient's recall date needs a workflow built on the API.",
      ],
      [
        "Does Cliniko have an API?",
        "Yes. The Cliniko API is a REST API covering patients, appointments, invoices, treatment notes and recalls, among other records. Each user has their own API key with that user's permissions, and requests are limited to 200 a minute per user.",
      ],
      [
        "Does Cliniko have AI?",
        "We found no AI built into Cliniko itself. Its connected apps directory lists 36 AI apps, including scribes and receptionists, mostly made by third parties. Cliniko asks you to check each one yourself, including where it stores patient data.",
      ],
      [
        "Does Cliniko integrate with Xero?",
        "Yes. Cliniko pushes invoices and allocated payments to Xero once account-wide two-factor authentication is on. Payments made with account credit stay open in Xero. Our [Xero page](/integrations/xero) covers what we add around accounting.",
      ],
      [
        "What does a Cliniko workflow cost?",
        "Our builds start at A$3,500 for one workflow, plus running costs that are often under A$100 a month for one workflow. Support is optional from A$490 a month. See [pricing](/pricing) for what each covers.",
      ],
    ],
    sources: [
      { label: "Cliniko help: overview of appointment reminders and confirmations", url: "https://help.cliniko.com/en/articles/2890282-a-quick-overview-of-appointment-reminders-confirmations", date: "Viewed 3 December 2026" },
      { label: "Cliniko blog: improvements to patient communications", url: "https://www.cliniko.com/blog/news/improvement-to-patient-communications-in-cliniko/", date: "20 March 2025, viewed 3 December 2026" },
      { label: "Cliniko help: overview of follow-up messages", url: "https://help.cliniko.com/en/articles/9825657-a-quick-overview-of-follow-up-messages", date: "10 August 2026, viewed 3 December 2026" },
      { label: "Cliniko help: set up patient recalls", url: "https://help.cliniko.com/en/articles/8410284-set-up-patient-recalls", date: "Viewed 3 December 2026" },
      { label: "Cliniko pricing", url: "https://www.cliniko.com/pricing/", date: "Viewed 3 December 2026" },
      { label: "Cliniko features: business management", url: "https://www.cliniko.com/features/business-management/", date: "Viewed 3 December 2026" },
      { label: "Cliniko features: booking and scheduling", url: "https://www.cliniko.com/features/appointments/", date: "Viewed 3 December 2026" },
      { label: "Cliniko help: integrate Cliniko with your Xero account", url: "https://help.cliniko.com/en/articles/1023891-integrate-cliniko-with-your-xero-account", date: "Viewed 3 December 2026" },
      { label: "Cliniko connected apps: artificial intelligence", url: "https://www.cliniko.com/connected-apps/artificial-intelligence/", date: "Viewed 3 December 2026" },
      { label: "Cliniko API developer portal", url: "https://docs.api.cliniko.com/developer-portal/", date: "Viewed 3 December 2026" },
      { label: "Make: Cliniko integration", url: "https://www.make.com/en/integrations/cliniko", date: "Viewed 3 December 2026" },
      { label: "OAIC: small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business", date: "Checked 30 November 2026" },
      { label: "OAIC: guidance on privacy and the use of commercially available AI products", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products", date: "Checked 30 November 2026" },
    ],
    related: [
      { href: "/industries/clinics", label: "AI for clinics and allied health" },
      { href: "/solutions/ai-receptionist", label: "AI receptionist set-up" },
      { href: "/integrations/xero", label: "Xero automation" },
      { href: "/ai-operations-audit", label: "AI Operations Audit" },
      { href: "/pricing", label: "Pricing" },
    ],
    checked: "3 December 2026",
  },
  {
    kind: "integration",
    slug: "myob",
    path: "/integrations/myob",
    name: "MYOB",
    summary: "What MYOB's own AI now does, from AI BAS to Smart Invoice Reminders, where it stops, and the workflows we build between MYOB and your job software.",
    title: "MYOB AI and automation in Australia",
    description:
      "MYOB AI for Australian businesses: what AI BAS, Smart Invoice Reminders and Smart Reconciliation do, where they stop, and what is worth connecting.",
    kicker: "MYOB integration",
    h1: "MYOB AI and automation: what is built in and what to add",
    lead:
      "MYOB now suggests BAS treatments, sends overdue reminders in a tone you choose, matches bank transactions and answers questions about your numbers. Here is what each feature does, where it stops, and when a connection to your job software is worth paying for.",
    answer: [
      "MYOB's own AI works on what is already in MYOB. AI BAS flags missing documents and GST issues through the quarter and suggests treatments, but it does not lodge your BAS. Smart Invoice Reminders send up to five reminder emails in a tone you choose and suggest a next step for each overdue invoice. Smart Reconciliation matches bank transactions to your records, and a connector in beta gives Claude or ChatGPT a read-only view of your figures.",
      "What MYOB cannot see is the work before the invoice: the quote accepted in ServiceM8 or simPRO, or the customer who needs a phone call rather than another email. We build those joins remotely, from A$3,500 for one workflow, with support from A$490 a month. We check what your MYOB plan and job software already include first, because some of it may already be paid for.",
    ],
    sections: [
      {
        type: "cards",
        heading: "What MYOB has built in",
        intro: "Checked against MYOB's own pages and dated trade press on 3 December 2026. MYOB says availability varies by feature and plan, and several features are in beta, so check the linked page for your plan.",
        items: [
          {
            title: "AI BAS",
            copy:
              "Turns BAS preparation into tasks through the quarter. It flags missing documents, possible GST issues and uncategorised transactions and suggests how to treat them, and you accept, reject or edit each one. MYOB's [help page](https://www.myob.com/au/support/myob-business/end-of-period/month-end-procedures/ai-bas?productview=Browser) says it covers Simple BAS (G1, 1A, 1B), cash-based accounts and PAYG withholding (W1, W2) only, and that it does not lodge with the ATO: you or your advisor do. It is a beta Premium Feature for MYOB Business Lite and Pro, charged on top of your subscription once the beta ends. In September 2026 MYOB widened the beta to businesses with 1 to 19 employees ([IT Brief](https://itbrief.com.au/story/myob-widens-ai-bas-beta-to-australian-small-employers)).",
          },
          {
            title: "Smart Invoice Reminders",
            copy:
              "Up to five reminder emails set before, on and after the due date, each with a Friendly, Neutral, Firm or Urgent tone and text you can edit. The Overdue view suggests a next step for each invoice, such as sending a reminder, contacting the customer or waiting, based on the invoice's age, history and activity, and shows each customer's average days to pay. You can change the schedule for one customer or leave them out ([MYOB help](https://www.myob.com/au/support/myob-business/sales/online-invoicing/send-smart-invoice-reminders)). For AccountRight, set-up and the Overdue view are in the browser version.",
          },
          {
            title: "Smart Reconciliation",
            copy:
              "Matches bank transactions to your MYOB records as they come in, applying high-confidence matches and suggesting the rest for you to review. You still finalise each reconciliation yourself. MYOB says the new banking features are still rolling out, so you may not see them yet ([MYOB help](https://www.myob.com/au/support/myob-business/banking/smart-reconciliation)).",
          },
          {
            title: "Ask Iris and AI Business Insights",
            copy:
              "MYOB's [AI page](https://www.myob.com/au/ai-accounting) calls its AI engine Iris by MYOB. Ask Iris answers questions about your finances in a conversation inside MYOB and is listed for Lite, Pro and AccountRight. AI Business Insights writes plain-language summaries of trends and is in beta for eligible Pro and AccountRight browser customers.",
          },
          {
            title: "Claude and ChatGPT connector",
            copy:
              "Gives Claude or ChatGPT a read-only view of your profit and loss, sales, receivables and payables, listed as in beta on MYOB's AI page. CFOtech reported a phased rollout through the Claude and ChatGPT app directories ([CFOtech, 17 August 2026](https://cfotech.com.au/story/myob-links-small-business-data-to-claude-chatgpt)).",
          },
          {
            title: "ServiceM8 and simPRO to MYOB",
            copy:
              "ServiceM8 sends invoices to MYOB when they are approved, sends payments recorded in ServiceM8, and marks an invoice paid once MYOB shows it fully paid. Part-payments made in MYOB do not sync back ([ServiceM8 help](https://support.servicem8.com/hc/en-us/articles/200272274-How-the-sync-with-MYOB-works)). Simpro's MYOB link works with AccountRight Plus, AccountRight Premier, Business Pro and Business Lite ([Simpro help](https://helpguide.simprogroup.com/Content/Service-and-Enterprise/Set-Up-MYOB-AccountRight-Live-with-simPRO.htm)).",
          },
        ],
      },
      {
        type: "list",
        heading: "Where MYOB's AI stops",
        items: [
          "It works on data in MYOB. A quote accepted or a job finished in ServiceM8 or simPRO means nothing to it until an invoice exists.",
          "AI BAS prepares and suggests. It does not lodge, and it covers Simple BAS, cash-based accounts and PAYG withholding only, so check before relying on it if you report differently.",
          "Smart Invoice Reminders send emails. A text on the due date, a call task for the office or a pause while a job is disputed are not described on MYOB's help page.",
          "The Claude and ChatGPT connector is read-only. It answers questions and does not create or change anything in MYOB.",
          "ServiceM8's sync does not bring part-payments made in MYOB back into ServiceM8, so the job can look unpaid when it is partly paid.",
          "In our November 2026 check we found no official MYOB app on Zapier or Make and no native n8n node. Custom workflows use [MYOB's API](https://developer.myob.com/api/myob-business-api/api-overview/), which covers contacts, sales invoices, quotes, orders and payments.",
        ],
      },
      {
        type: "workflows",
        heading: "MYOB invoice automation: three workflows we build",
        intro: "Each one starts where a built-in feature stops. Builds start at A$3,500 for one workflow, with support from A$490 a month if you want us to look after it.",
        items: [
          {
            title: "Accepted quote to a deposit in MYOB",
            copy:
              "When a quote is accepted in ServiceM8 or simPRO, the workflow checks the customer matches one MYOB contact and creates a sale order in MYOB for your bookkeeper to check and turn into the deposit invoice, so nothing is billed until they approve it. The customer is told what happens next, and the job is flagged if the deposit is unpaid after three days.",
            flow: ["Quote accepted", "Contact matched in MYOB", "Sale order for the deposit", "Bookkeeper approves", "Unpaid deposit flagged"],
          },
          {
            title: "Overdue invoices handled by customer",
            copy:
              "MYOB's Smart Invoice Reminders send the emails. The workflow adds what you decide on top: a text on the due date for customers who agreed to receive one, a call task for the office at 14 days for accounts that have paid late before, and a pause when the job is marked disputed in your job software. Replies go to a person.",
            flow: ["Invoice overdue in MYOB", "Customer type checked", "SMS if agreed", "Call task at 14 days", "Paused if disputed"],
          },
          {
            title: "Monday money summary",
            copy:
              "Each Monday morning the workflow reads overdue invoices from MYOB and jobs completed but not yet invoiced from your job software, and sends the owner one short list with totals. Our guide to a [weekly report from your accounts and job software](/blog/automated-weekly-report-system-make-notion) shows the same idea built for Xero.",
            flow: ["Monday 7am", "Overdue invoices from MYOB", "Uninvoiced jobs", "One list to the owner"],
          },
        ],
      },
      {
        type: "table",
        heading: "MYOB or Xero AI: what each does",
        intro: "From each vendor's own pages, checked 3 December 2026. Both change often, and some features depend on the plan.",
        columns: ["Task", "MYOB", "Xero"],
        rows: [
          ["Ask questions about your figures", "Ask Iris, inside MYOB", "JAX chat, free for subscribers for now ([Xero](https://www.xero.com/au/ai-in-accounting/jax/))"],
          ["Create an invoice or quote by asking", "Not listed on MYOB's AI page", "JAX creates invoices and quotes"],
          ["Overdue invoice reminders", "Smart Invoice Reminders: up to five emails, a tone for each, and a suggested next step per invoice", "Reminders before and after the due date at times you pick, plus a Pay now button"],
          ["BAS", "AI BAS suggests treatments and flags issues, in beta. You lodge", "Not part of JAX on Xero's page. The Grow plan lists tracking GST and lodging BAS"],
          ["Bank matching", "Smart Reconciliation, still rolling out", "JAX matches high-confidence transactions on Grow. Auto-reconcile on Comprehensive"],
          ["Claude or ChatGPT", "Read-only connector, in beta", "Xero's July 2026 product blog lists a Claude integration as available"],
        ],
        note: "If you are choosing between the two, the job software you run matters more than the AI. See our [Xero automation page](/integrations/xero) and our guide to [what Xero JAX does](/blog/xero-jax-explained).",
      },
      {
        type: "prose",
        heading: "When this is not worth building",
        paragraphs: [
          "If ServiceM8 or simPRO already sends approved invoices to MYOB, and Smart Invoice Reminders cover your overdue accounts, turn those on and give them a quarter before you pay anyone. If you raise a handful of invoices a week, typing them is cheaper than any workflow.",
          "Do not pay for a build to get AI BAS, Ask Iris or the Claude connector. They come from MYOB, and AI BAS costs nothing extra while it is in beta. Pay for a build when you can name the gap: a step after the quote is accepted, different handling for different customers, or a report that needs figures from more than one system. If you are not sure, our [AI Operations Audit](/ai-operations-audit) maps your current setup for A$1,000 and may end with the advice to change a few settings.",
        ],
      },
      {
        type: "links",
        heading: "Related guides",
        links: [
          { href: "/integrations/xero", label: "Xero automation", note: "If you run Xero, or are deciding between the two" },
          { href: "/blog/xero-jax-explained", label: "What Xero JAX does, and what it cannot see", note: "Xero's AI compared feature by feature" },
          { href: "/integrations/servicem8", label: "ServiceM8 AI and automation", note: "Phone Agent, Quote Follow Up and what to add" },
          { href: "/integrations/simpro", label: "simPRO automation and AI", note: "Lightning, JustDo and the gaps around them" },
          { href: "/pricing", label: "Pricing", note: "Audit, build and support in AUD" },
        ],
      },
    ],
    faq: [
      [
        "Does MYOB AI lodge my BAS?",
        "No. MYOB's help page says AI BAS does not lodge with the ATO: you or your advisor do. It flags issues and suggests treatments through the quarter for Simple BAS, cash-based accounts and PAYG withholding. It is in beta for MYOB Business Lite and Pro and becomes a paid Premium Feature after the beta.",
      ],
      [
        "Does ServiceM8 connect to MYOB?",
        "Yes. ServiceM8's integration supports MYOB Business Lite, Pro, AccountRight Plus and AccountRight Premier, plus legacy Essentials and AccountRight. Approved invoices and payments go to MYOB, and an invoice is marked paid in ServiceM8 once MYOB shows it fully paid. Part-payments made in MYOB do not sync back.",
      ],
      [
        "Can I connect ChatGPT or Claude to MYOB?",
        "Yes, in beta. MYOB's connector gives Claude or ChatGPT a read-only view of profit and loss, sales, receivables and payables. It answers questions and does not change anything in MYOB. Check where each assistant stores your data before you connect it.",
      ],
      [
        "Can MYOB chase overdue invoices automatically?",
        "Yes. Smart Invoice Reminders email customers on a schedule you set, before, on and after the due date, with a tone for each reminder, and you can change the schedule for one customer. If you want texts, call tasks or a pause on disputed jobs, that is a workflow built around them.",
      ],
      [
        "What does a MYOB workflow cost?",
        "Our builds start at A$3,500 for one workflow, plus running costs that are often under A$100 a month for one workflow. Support is optional from A$490 a month. MYOB connections can take longer than Xero ones because they usually go through MYOB's API. See [pricing](/pricing) for what each covers.",
      ],
    ],
    sources: [
      { label: "MYOB help: AI BAS", url: "https://www.myob.com/au/support/myob-business/end-of-period/month-end-procedures/ai-bas?productview=Browser", date: "Viewed 3 December 2026" },
      { label: "MYOB help: Send Smart Invoice Reminders", url: "https://www.myob.com/au/support/myob-business/sales/online-invoicing/send-smart-invoice-reminders", date: "Viewed 3 December 2026" },
      { label: "MYOB help: Smart Reconciliation", url: "https://www.myob.com/au/support/myob-business/banking/smart-reconciliation", date: "Viewed 3 December 2026" },
      { label: "MYOB: AI accounting software", url: "https://www.myob.com/au/ai-accounting", date: "Viewed 3 December 2026" },
      { label: "MYOB press release: MYOB rolls out suite of AI products", url: "https://www.myob.com/au/press-releases/myob-rolls-out-suite-of-ai-products-to-power-up-sme-productivity", date: "2 March 2026, viewed 3 December 2026" },
      { label: "IT Brief: MYOB widens AI BAS beta to Australian small employers", url: "https://itbrief.com.au/story/myob-widens-ai-bas-beta-to-australian-small-employers", date: "15 September 2026, viewed 3 December 2026" },
      { label: "CFOtech: MYOB links small business data to Claude and ChatGPT", url: "https://cfotech.com.au/story/myob-links-small-business-data-to-claude-chatgpt", date: "17 August 2026, viewed 3 December 2026" },
      { label: "MYOB developers: MYOB Business API overview", url: "https://developer.myob.com/api/myob-business-api/api-overview/", date: "Viewed 3 December 2026" },
      { label: "ServiceM8 help: How the sync with MYOB works", url: "https://support.servicem8.com/hc/en-us/articles/200272274-How-the-sync-with-MYOB-works", date: "Viewed 3 December 2026" },
      { label: "ServiceM8 help: How do I integrate ServiceM8 with MYOB?", url: "https://support.servicem8.com/help-center/servicem8-add-ons/myob/how-do-i-integrate-servicem8-with-myob.md", date: "Viewed 3 December 2026" },
      { label: "Simpro help guide: Set up MYOB AccountRight Live with Simpro", url: "https://helpguide.simprogroup.com/Content/Service-and-Enterprise/Set-Up-MYOB-AccountRight-Live-with-simPRO.htm", date: "Updated 26 November 2026, viewed 3 December 2026" },
      { label: "Xero: JAX, AI in accounting (Australia)", url: "https://www.xero.com/au/ai-in-accounting/jax/", date: "Viewed 3 December 2026" },
      { label: "Xero blog: Xerocon London 2026 product updates", url: "https://blog.xero.com/us/product-updates/xerocon-london-2026-agentic-era-small-business-finance/", date: "8 July 2026, viewed 3 December 2026" },
    ],
    related: [
      { href: "/integrations/xero", label: "Xero automation" },
      { href: "/integrations/servicem8", label: "ServiceM8 AI and automation" },
      { href: "/integrations/simpro", label: "simPRO automation and AI" },
      { href: "/ai-operations-audit", label: "AI Operations Audit" },
      { href: "/pricing", label: "Pricing" },
    ],
    checked: "3 December 2026",
  },
];
