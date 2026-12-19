import { AUDIT_FIRST } from "@/lib/offers";
import type { TopicPage } from "@/lib/topic-pages";

export const pricingPages: TopicPage[] = [
  {
    kind: "pricing",
    slug: "pricing",
    path: "/pricing",
    name: "Pricing",
    summary: "A free 20-minute call, a A$1,000 audit, builds from A$3,500 and optional support from A$490 a month, with running costs billed to you directly.",
    title: "Pricing for AI and automation in Australia",
    description: "What bajwaa.dev charges in AUD: a free 20-minute call, a A$1,000 audit, builds from A$3,500 for one workflow, optional support from A$490 a month.",
    kicker: "Pricing",
    h1: "Pricing: free call, A$1,000 audit, builds from A$3,500",
    lead: "Every price is agreed in writing before work starts, and every software account stays in your business's name.",
    answer: [
      "The free 20-minute call costs nothing. The AI Operations Audit is A$1,000 fixed price and gives you a written plan in about five business days once payment, intake and access are complete. A build starts at A$3,500 for one workflow in one business area, across one or two systems. Support is optional, from A$490 a month. All prices are in AUD.",
      "You also pay software and usage costs straight to each vendor. For one text-based workflow that is often under A$100 a month. If you would rather learn it and set it up yourself, the [bajwaa.dev Community](/community) is A$29 a month.",
    ],
    sections: [
      {
        type: "list",
        heading: "What changes a build price",
        intro: "The price follows the number of decisions the workflow has to make, not how much AI is in it. One workflow across one or two systems with clear rules is where A$3,500 applies.",
        items: [
          "Number of systems. A website form into ServiceM8 is one connection. A form into HubSpot, then ServiceM8, then Xero is three, and each needs matching rules and a plan for when it fails.",
          "Exceptions and approvals. Duplicates, attachments and replies from existing customers need their own rules. Anything that writes to Xero or MYOB or messages a customer in your name usually needs a review step.",
          "Data quality. If your customer list has three versions of the same person, or supplier bills arrive in different layouts, the workflow needs a rule for each before it can be trusted.",
          "Access. Some software only opens its API on higher plans or to approved partners.",
          "Voice. An AI receptionist that answers calls takes longer to set up than a text workflow, because the questions, the disclosure and the handover to a person all need testing on real calls.",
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
          ["Phone numbers and SMS", "Twilio lists an Australian local number at $3 a month and SMS to Australian mobiles at $0.0515 a segment, currency not stated", "Only for text-back or call answering"],
          ["Voice AI minutes", "About US$0.05 to US$0.31 a minute, depending on platform", "Only for an AI receptionist"],
        ],
      },
      {
        type: "prose",
        heading: "Payment and ownership",
        paragraphs: [
          "The audit is paid by invoice before work starts. A build and support each have their own written scope setting out the price, payment terms and handover. Nothing is charged that is not in writing first. New workflows after handover are quoted as a change, and we never promise savings or leads.",
          "Workflows run in accounts your business owns. If you stop support, the system keeps running and the documentation stays with you. For a worked first-year example, read the [AI implementation cost guide](/blog/ai-implementation-cost-australia).",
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
        "What does monthly support cover?",
        "Monitoring of the agreed workflows, fixes when a vendor changes an API or a field, replaying failed tasks and small adjustments. New workflows are quoted separately.",
      ],
    ],
    sources: [
      { label: "Zapier: pricing", url: "https://zapier.com/pricing", date: "Viewed 30 November 2026" },
      { label: "Make: pricing", url: "https://www.make.com/en/pricing", date: "Viewed 30 November 2026" },
      { label: "n8n: pricing", url: "https://n8n.io/pricing/", date: "Viewed 30 November 2026" },
      { label: "Twilio: voice pricing for Australia", url: "https://www.twilio.com/en-us/voice/pricing/au", date: "October 2026" },
      { label: "Twilio: SMS pricing for Australia", url: "https://www.twilio.com/en-us/sms/pricing/au", date: "October 2026" },
      { label: "Dupple: Vapi vs Retell AI per-minute pricing", url: "https://dupple.com/learn/vapi-vs-retell-ai", date: "November 2026" },
      { label: "ElevenLabs: agents pricing", url: "https://elevenlabs.io/pricing/agents", date: "November 2026" },
    ],
    related: [],
    checked: "30 November 2026",
  },
];
