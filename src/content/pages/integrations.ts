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
];
