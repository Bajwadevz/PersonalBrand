import { AUDIT_FIRST } from "@/lib/offers";
import type { TopicPage } from "@/lib/topic-pages";

export const pricingPages: TopicPage[] = [
  {
    kind: "pricing",
    slug: "pricing",
    path: "/pricing",
    name: "Pricing",
    summary: "A free 20-minute call, A$3,500 fixed for Team AI Setup with the first 30 days included, then A$490 a month if I keep improving it.",
    title: "Pricing: AI setup for small businesses in Australia",
    description: "What bajwaa.dev charges in AUD: a free 20-minute call, A$3,500 fixed for Team AI Setup, then an optional A$490 a month. Cancel any month.",
    kicker: "Pricing",
    h1: "Pricing: A$3,500 fixed, then A$490 a month if you want it",
    lead: "One fixed price to set up AI for your team. One optional monthly price to keep improving it. Both are in writing before work starts.",
    answer: [
      "The free 20-minute call costs nothing. Team AI Setup is A$3,500 fixed: half to start, half when your three workflows pass the checks we agree. The first 30 days of weekly check-ins are included. After that I keep improving it for A$490 a month, which you can cancel any month, or you run it yourself. All prices are in AUD.",
      "You also pay Anthropic for your Claude subscription. If you would rather learn it yourself, [start with the free guides and tools](/community).",
    ],
    sections: [
      {
        type: "prose",
        heading: "Costs you pay directly",
        paragraphs: [
          "Anthropic bills Claude to your business per seat. I do not mark it up. The plan and the number of seats are agreed on the call, and the current price is on [Claude's pricing page](https://claude.com/pricing).",
          "If you already pay for ChatGPT or Microsoft Copilot, bring that to the call. I will tell you whether it is worth keeping.",
        ],
      },
      {
        type: "prose",
        heading: "Payment and ownership",
        paragraphs: [
          "Setup is invoiced in two halves: the first before work starts, the second when the workflows pass the checks in your written scope. The monthly service has its own short agreement. Nothing is charged that is not in writing first. Your rights under the Australian Consumer Law always apply.",
          "Everything runs in accounts your business owns. If you stop the monthly service, the workspace, the workflows and the guides stay with you.",
        ],
      },
    ],
    faq: [
      [
        "Why Claude and not ChatGPT or Copilot?",
        "Claude is the tool I use every day and know best. If you already pay for something else, I will tell you on the call whether to keep it. bajwaa.dev is independent and is not affiliated with or endorsed by Anthropic.",
      ],
      [
        "What is a workflow?",
        "One repeatable job your team does, set up so Claude does the first draft. Examples: replying to enquiries in your tone, turning meeting notes into tasks, or drafting a quote from a template. We choose your three on the call.",
      ],
      [
        "Is our data safe?",
        "I cannot promise that for you. Claude is run by Anthropic, a US company, so what staff enter may be processed outside Australia. You own the accounts and choose what goes in. The one-page policy tells staff what never to paste, and I show you Anthropic's data terms before you pay. If you hold health or other sensitive records, get privacy advice first.",
      ],
      [
        "Do I need the audit first?",
        AUDIT_FIRST,
      ],
      [
        "What does A$490 a month cover?",
        "One new workflow or improvement a month, staff questions, which I aim to answer within two Australian business days, and fixes when Claude or a connected tool changes. Larger custom builds are quoted separately.",
      ],
      [
        "What if it is late or does not work?",
        "The second half of the setup price is due only when the workflows pass the checks agreed in your written scope. Your rights under the Australian Consumer Law always apply.",
      ],
    ],
    sources: [
      { label: "Claude: plans and pricing", url: "https://claude.com/pricing", date: "Linked 25 December 2026" },
    ],
    related: [],
    checked: "25 December 2026",
  },
];
