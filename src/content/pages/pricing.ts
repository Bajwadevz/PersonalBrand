import type { TopicPage } from "@/lib/topic-pages";

export const pricingPages: TopicPage[] = [
  {
    kind: "pricing",
    slug: "pricing",
    path: "/pricing",
    name: "Pricing",
    summary: "A free 20-minute call, a A$1,000 audit, builds from A$3,500 and support from A$490 a month, with running costs billed to you directly.",
    title: "Pricing for AI and automation in Australia",
    description: "What bajwaa.dev charges in AUD: a free call, a A$1,000 audit, builds from A$3,500 and support from A$490 a month, plus the running costs you pay directly.",
    kicker: "Pricing",
    h1: "Pricing",
    lead: "Four stages, each priced before it starts. You can stop after any of them, and the software accounts stay in your business's name.",
    answer: [
      "A first call is free and takes 20 minutes. The AI Operations Audit is a fixed A$1,000. A build starts at A$3,500 for one workflow across one or two systems, and support starts at A$490 a month. All prices are in AUD, and we confirm the total payable in writing before any work starts.",
      "On top of that you pay the software and usage costs directly to each vendor: an automation platform, AI model usage and, for phone work, numbers, SMS and call minutes. For one text-based workflow that is often under A$100 a month. We work remotely across Australia.",
    ],
    sections: [
      {
        type: "table",
        heading: "The four stages",
        columns: ["Stage", "Price", "Typical time", "What you leave with"],
        rows: [
          ["Discovery call", "Free", "20 minutes", "Whether there is a workflow worth looking at, and an honest no if there is not"],
          ["[AI Operations Audit](/ai-operations-audit)", "A$1,000 fixed", "Target five business days once payment, intake and access are complete", "Workflow maps, a feasibility check against your systems, a costed first build and a 30, 60 and 90-day plan"],
          ["Implementation", "From A$3,500", "About 2 to 6 weeks, depending on systems and how quickly your team can test", "A tested workflow running in accounts you own, with documentation and a handover session"],
          ["Support", "From A$490 a month", "Monthly, after handover", "Monitoring, fixes when a connected tool changes, and small adjustments"],
        ],
        note: "The audit is optional. If you can already show us the workflow and name the systems, we can quote the build directly. See [how it works](/how-it-works) for each step in order.",
      },
      {
        type: "cards",
        heading: "What each stage includes",
        items: [
          {
            title: "Discovery call, free",
            copy: "Twenty minutes on one recurring task: how it runs now, which software is involved and roughly how often it happens. If a built-in feature or a cheap app would do the job, we say so on the call.",
          },
          {
            title: "Audit, A$1,000",
            copy: "One team, up to two workflows and up to three systems, with two working sessions with your people. We trace the real work, check what your software's API and connectors allow, and write a costed plan. You keep the report whether or not you build with us.",
          },
          {
            title: "Implementation, from A$3,500",
            copy: "A written scope, acceptance tests and a fixed quote before we start. We build in your accounts, test against real examples from your business, train the people who will use it and hand over documentation.",
          },
          {
            title: "Support, from A$490 a month",
            copy: "Monitoring of the workflows named in your agreement, responding to failures and replaying failed tasks, fixes when a tool changes its fields or limits, and a short note on what changed. New workflows are quoted separately.",
          },
        ],
      },
      {
        type: "list",
        heading: "What changes a build price",
        intro: "Two requests that sound alike can cost very different amounts. The price follows the number of decisions the workflow has to make, not how much AI is in it. One or two systems with clear rules is where A$3,500 applies.",
        items: [
          "Number of systems. A website form into ServiceM8 is one connection. A form into HubSpot, then ServiceM8, then Xero is three, and each needs matching rules and a plan for when it fails.",
          "Exception handling. A form with required fields is simple. A shared inbox with replies from existing customers, attachments and two branches needs rules for duplicates and a person to review the odd ones.",
          "Approvals. Anything that sends money, writes to Xero or MYOB, or messages a customer in your name usually needs a review step, and each approval point is built and tested.",
          "Testing. Workflows that touch invoices, health information or customer messages are tested against more real examples before they go live, and that time is in the quote.",
          "Access. Some software only opens its API on higher plans or to approved partners, which can add a plan upgrade or extra steps.",
          "Voice. An AI receptionist that answers calls takes longer to set up than a text workflow, because the questions, the disclosure and the handover to a person all need testing on real calls.",
        ],
      },
      {
        type: "table",
        heading: "Running costs you pay directly",
        intro: "These are billed by each vendor to your business, not marked up by us. Most automation tools price in US dollars or euros, so the AUD amount moves with the exchange rate.",
        columns: ["Item", "Published price", "Notes"],
        rows: [
          ["Automation platform", "Zapier Professional from US$19.99 a month billed yearly for 750 tasks. Make has a free tier of 1,000 credits. n8n Cloud Starter is €20 a month billed yearly", "A busy month can move you up a tier. We give you the expected volume in writing"],
          ["AI model usage", "Billed per use by OpenAI, Anthropic or Google", "Usually a small line item for summaries and sorting. We estimate it from your real volumes in the quote"],
          ["Phone numbers and SMS", "Twilio lists an Australian local number at $3 a month and SMS to Australian mobiles at $0.0515 a segment, currency not stated", "Only needed for text-back, SMS acknowledgements or call answering"],
          ["Voice AI minutes", "About US$0.05 to US$0.31 a minute, depending on platform and what is included", "Only for an AI receptionist that answers calls"],
          ["Software you already use", "Your current ServiceM8, simPRO, Xero, HubSpot or Cliniko plan", "Some connectors need a higher plan. We check this in the audit"],
        ],
      },
      {
        type: "list",
        heading: "What is not included",
        items: [
          "Software subscriptions and usage fees. They are billed to you by each vendor.",
          "New workflows, new integrations or new features after handover. These are quoted as a change.",
          "Rebuilding a workflow after you replace a core system, such as moving from one job management tool to another.",
          "Out-of-hours cover, unless your support agreement includes it.",
          "Full data migration between systems, extra departments beyond the agreed scope, and legal or compliance certification.",
          "Any promise of savings, leads or a particular return. We show the arithmetic and the assumptions instead.",
        ],
      },
      {
        type: "prose",
        heading: "Payment and ownership",
        paragraphs: [
          "Prices are in AUD. The audit is paid by invoice before work starts. A build and ongoing support each have their own written scope, and that agreement sets out the price, the payment terms, what happens if the scope changes and how handover works. Nothing is charged that is not in writing first.",
          "Workflows run in software accounts your business owns: your automation platform, your phone numbers, your AI provider account, your job software. We are given access to build and support them, with the permissions documented. If you stop support, the system keeps running in your accounts and the documentation stays with you.",
          "For where these prices sit against other published Australian prices, and a worked first-year example, read the [AI implementation cost guide](/blog/ai-implementation-cost-australia).",
        ],
      },
    ],
    faq: [
      [
        "How much does AI automation cost in Australia?",
        "Our builds start at A$3,500 for one workflow, with tools often under A$100 a month and optional support from A$490 a month. Our [cost guide](/blog/ai-implementation-cost-australia) sets these against the prices other Australian agencies publish.",
      ],
      [
        "What hidden costs come with AI tools?",
        "Plan limits and usage charges. Automation platforms charge by task, run or credit, and AI models, SMS and call minutes charge per use. We put the expected monthly volume and plan tier in writing so a busy month is not a surprise.",
      ],
      [
        "Do I need an AI audit first?",
        "No. The audit suits owners who know something is slow but not which workflow to fix first, or who are unsure what their software allows. If you can already show the workflow and name the systems, we can quote the build directly.",
      ],
      [
        "Who owns the workflows or IP when the project ends?",
        "We favour client-owned accounts, so the workflows, numbers and data sit in your business's accounts from day one. Your agreement sets out access, ownership and documentation before the build starts.",
      ],
      [
        "What does a monthly AI support retainer cover?",
        "Ours covers monitoring of the agreed workflows, fixing breakages when a vendor changes an API or a field, replaying failed tasks and small adjustments. New workflows and out-of-hours cover are quoted separately unless the agreement includes them.",
      ],
      [
        "How long does an AI automation project take?",
        "The audit targets five business days once payment, intake and access are complete. A build usually takes about 2 to 6 weeks, and the biggest variable is how quickly your team can test with real examples.",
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
    related: [
      { href: "/how-it-works", label: "How it works" },
      { href: "/ai-operations-audit", label: "AI Operations Audit" },
      { href: "/blog/ai-implementation-cost-australia", label: "AI implementation cost in Australia" },
      { href: "/solutions/ai-receptionist", label: "AI receptionist set-up" },
      { href: "/tools/missed-call-calculator", label: "Missed-call calculator" },
    ],
    checked: "30 November 2026",
  },
];
