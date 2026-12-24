import { AUDIT_FIRST } from "@/lib/offers";
import type { TopicPage } from "@/lib/topic-pages";

export const pricingPages: TopicPage[] = [
  {
    kind: "pricing",
    slug: "pricing",
    path: "/pricing",
    name: "Pricing",
    summary: "A free 20-minute call, A$3,500 fixed for setup with the first 30 days included, then A$490 a month if we keep running it, with software costs billed to you directly.",
    title: "Pricing: enquiry and quote follow-up in Australia",
    description: "What bajwaa.dev charges in AUD: a free 20-minute call, A$3,500 fixed for setup, then A$490 a month if we run it for you. Cancel any month.",
    kicker: "Pricing",
    h1: "Pricing: A$3,500 to set up, A$490 a month to run",
    lead: "One fixed price for setup, one monthly price if we keep running it. Both are in writing before work starts, and every software account stays in your business's name.",
    answer: [
      "The free 20-minute call costs nothing. Setup of Enquiry and Quote Follow-Up is A$3,500 fixed: half to start, half when it passes the tests we agree. The first 30 days of running are included. After that we keep running it for A$490 a month, which you can cancel any month with billing stopping at the end of the paid month, or you run it yourself with the guide. All prices are in AUD.",
      "You also pay software and usage costs straight to each vendor. For one text-based workflow that is often under A$100 a month. If you would rather learn it yourself, [start with the free guides and tools](/community).",
    ],
    sections: [
      {
        type: "list",
        heading: "Work outside the core offer",
        intro: "Other workflows, such as supplier bills into Xero or a weekly report, are quoted separately from A$3,500 for one workflow across one or two systems. If the scope is unclear, the AI Operations Audit is A$1,000 fixed price. These things change the quote.",
        items: [
          "Number of systems. A website form into ServiceM8 is one connection. A form into HubSpot, then ServiceM8, then Xero is three, and each needs matching rules and a plan for when it fails.",
          "Exceptions and approvals. Duplicates, attachments and replies from existing customers need their own rules. Anything that writes to Xero or MYOB or messages a customer in your name usually needs a review step.",
          "Data quality. If your customer list has three versions of the same person, or supplier bills arrive in different layouts, the workflow needs a rule for each before it can be trusted.",
          "Access. Some software only opens its API on higher plans or to approved partners.",
        ],
      },
      {
        type: "table",
        heading: "Running costs you pay directly",
        intro: "Billed by each vendor to your business, not marked up by us. Most automation tools price in US dollars or euros, so the AUD amount moves with the exchange rate.",
        columns: ["Item", "Published price", "Notes"],
        rows: [
          ["Automation platform", "Zapier Professional from US$19.99 a month billed yearly for 750 tasks. Make has a free tier of 1,000 credits. n8n Cloud Starter is €20 a month billed yearly", "A busy month can move you up a tier"],
          ["AI model usage", "Billed per use by OpenAI, Anthropic or Google", "Usually a small line item. We estimate it from your volumes"],
          ["SMS", "Twilio lists SMS to Australian mobiles at $0.0515 a segment, currency not stated", "Only if follow-ups go by text"],
        ],
      },
      {
        type: "prose",
        heading: "Payment and ownership",
        paragraphs: [
          "Setup is invoiced in two halves: the first before work starts, the second when the system passes the acceptance tests in your written scope. The monthly service has its own short agreement and can be cancelled any month. Nothing is charged that is not in writing first. Your rights under the Australian Consumer Law always apply. We never promise savings, replies or leads.",
          "Everything runs in accounts your business owns. If you stop the monthly service, the system keeps running and the guide stays with you. For a worked first-year example, read the [AI implementation cost guide](/blog/ai-implementation-cost-australia).",
        ],
      },
    ],
    faq: [
      [
        "Do I need the audit first?",
        AUDIT_FIRST,
      ],
      [
        "Who owns the workflows when the project ends?",
        "You do. The workflows, numbers and data sit in your business's accounts from day one, and the agreement sets out access and documentation before the build starts.",
      ],
      [
        "What does A$490 a month cover?",
        "A weekly check that enquiries were acknowledged and follow-ups went out, fixes when a connected tool changes, your weekly open-quote list and one small improvement a month. New workflows are quoted separately.",
      ],
      [
        "Which software does it work with?",
        "We confirm your software on the free call, before you pay anything. If we cannot connect to it reliably, we say so.",
      ],
      [
        "What if it is late or does not work?",
        "The second half of the setup price is due only when the system passes the tests agreed in your written scope. Your rights under the Australian Consumer Law always apply.",
      ],
    ],
    sources: [
      { label: "Zapier: pricing", url: "https://zapier.com/pricing", date: "Viewed 30 November 2026" },
      { label: "Make: pricing", url: "https://www.make.com/en/pricing", date: "Viewed 30 November 2026" },
      { label: "n8n: pricing", url: "https://n8n.io/pricing/", date: "Viewed 30 November 2026" },
      { label: "Twilio: SMS pricing for Australia", url: "https://www.twilio.com/en-us/sms/pricing/au", date: "October 2026" },
    ],
    related: [],
    checked: "30 November 2026",
  },
];
