import type { TopicPage } from "@/lib/topic-pages";

export const solutionsPages: TopicPage[] = [
  {
    kind: "solution",
    slug: "ai-receptionist",
    path: "/solutions/ai-receptionist",
    name: "AI receptionist and missed-call response",
    summary: "Calls answered or texted back, details captured, urgent jobs flagged and booking requests sent to your job software for a person to confirm.",
    title: "AI receptionist Australia: AI answering service",
    description: "An AI receptionist and AI answering service for Australian businesses, set up in your own phone and job software. What it does, its limits and AUD costs.",
    kicker: "Solution · AI receptionist",
    h1: "AI receptionist for Australian businesses, set up for the tools you already use",
    lead: "Our AI answering service picks up when nobody can get to the phone, or texts back the calls you miss. The details are captured, urgent jobs are flagged and a booking request lands in your job software for a person to confirm.",
    answer: [
      "An AI receptionist for a small business in Australia, also sold as an AI answering service or an AI voice agent, answers calls you cannot take, or texts back the ones you miss, asks the questions your office would ask, and turns the answers into a booking request in ServiceM8, simPRO, AroFlo, Fergus or your CRM. A person in your business confirms the time and the price. It does not quote, negotiate or make promises it cannot keep.",
      "We set it up remotely in accounts your business owns. Builds start at A$3,500 and support from A$490 a month, plus call and AI usage you pay directly. A full-time receptionist on the Clerks Award costs about A$65,176 a year with super, and a staffed answering service starts from tens of dollars a month. For some businesses a A$39 to A$49 a month text-back app is enough, and we will say so.",
    ],
    sections: [
      {
        type: "workflows",
        heading: "What an AI voice agent does when the phone rings",
        intro: "Each part of the AI answering service can be switched on alone. Most businesses start with missed-call text-back and add live AI receptionist answering once they trust the questions.",
        items: [
          {
            title: "Answers when nobody else can",
            copy: "Calls ring your team first. If nobody picks up within the rings you choose, or the call comes after hours, the AI answers, says it is an automated assistant, and asks your questions: name, suburb, what the job is and how urgent it feels.",
            flow: ["Call rings the team", "No answer", "AI answers and discloses", "Asks your questions", "Enquiry recorded"],
          },
          {
            title: "Texts back missed calls",
            copy: "If you would rather not have AI on the phone, a missed call from a mobile gets an SMS within a minute or so, asking what the job is. Replies go into the same enquiry record as everything else.",
            flow: ["Missed call", "SMS to the caller", "Caller replies", "Details captured", "Office follows up"],
          },
          {
            title: "Sorts urgent from routine",
            copy: "AI reads what the caller said and sorts it into the categories you set, for example no hot water or no cooling, a fault, a quote or servicing. Urgent jobs go to the on-call phone straight away. Anything unclear goes to a person rather than being guessed.",
            flow: ["Caller's own words", "AI sorts the type", "Urgent goes to on-call", "Unclear goes to the office"],
          },
          {
            title: "Books with a person confirming",
            copy: "A qualified enquiry becomes a draft job or booking request in your job software with the address, notes and any photos attached. Your office confirms the slot, so the customer never gets a time your techs cannot meet.",
            flow: ["Enquiry qualified", "Draft job created", "Office confirms slot", "Customer told", "Booked"],
          },
        ],
      },
      {
        type: "list",
        heading: "What it does not do",
        intro: "Being clear about the limits up front saves a bad first week.",
        items: [
          "It does not quote or negotiate on price. It can say what a call-out usually involves if you give it that wording, but prices and discounts stay with a person.",
          "Missed-call text-back cannot reach landlines or callers who withhold their number. A landline cannot receive an SMS, and a withheld call gives the system no number to text. Those callers still need live answering or a voicemail you check.",
          "It does not promise arrival times. It can say the office will confirm a time, because only your office knows where the vans are.",
          "It does not handle complaints, disputes or anything sensitive. Those calls are passed to a person or a callback list.",
        ],
      },
      {
        type: "table",
        heading: "What it costs compared with the alternatives",
        intro: "Published prices, checked 30 November 2026. Vendor prices change, so check the vendor's page before you decide.",
        columns: ["Option", "What you pay", "What you get", "Watch for"],
        rows: [
          ["Full-time receptionist", "About A$65,176 a year: the Clerks Award Level 2, Year 1 rate of A$1,119.10 a week from 1 July 2026, plus 12% super", "A person who answers, books and does admin during business hours", "Excludes payroll tax, workers' compensation and leave cover. No after-hours answering"],
          ["OfficeHQ answering service", "MyReceptionist from A$35 a month plus GST. Hybrid AI answering with receptionist backup from A$20 a month plus GST", "Messages and call transfers. Month to month", "Call allowances are not published on the pricing page"],
          ["Vodafone Business Receptionist", "A$190 a month for 50 calls, A$340 a month for 100 calls, excluding GST", "Live receptionists taking messages", "Extra calls are about A$3.80 to A$3.90 each, plus after-hours and transfer fees"],
          ["Off-the-shelf text-back app", "About A$39 to A$49 a month on directory listings for BizEdge and Tradie Texts", "An SMS to missed callers and a shared inbox for replies", "Usually no connection to your job software, and no live answering"],
          ["bajwaa.dev set-up", "Build from A$3,500, support from A$490 a month, plus call and AI usage billed to you directly", "Answering or text-back connected to your job software, with your questions and triage rules", "Worth it only if you miss enough calls. Run the numbers first"],
        ],
        note: "Voice AI platforms charge per minute, roughly US$0.05 to US$0.31 depending on the platform and what is included. At three minutes a call, 500 calls a year is a few hundred dollars of usage.",
      },
      {
        type: "prose",
        heading: "Recording calls and telling callers it is AI",
        paragraphs: [
          "In Western Australia, the Surveillance Devices Act 1998 generally bans recording a private conversation, even by someone taking part in it, unless every principal party consents or a narrow exception applies. Other states have different rules. Our default is to announce recording at the start of every call and to offer a way through to a person or a message if the caller does not agree. Our guide on [whether AI call recording is legal in Australia](/blog/ai-call-recording-laws-australia) covers each state. It is general information, not legal advice, so check your situation with a lawyer.",
          "We could not find an Australian rule that requires a business to tell callers they are speaking to AI. We do it anyway, every time, in the first sentence. Callers who know they are talking to an assistant give shorter, clearer answers, and nobody feels tricked when the office calls back. If you want an assistant that pretends to be a person, we are not the right fit.",
          "Call recordings and transcripts can contain personal information. We set retention to the shortest period that suits you, and we tell you where each provider stores the data, so you can describe it accurately in your privacy policy.",
        ],
      },
      {
        type: "prose",
        heading: "When it pays and when it does not",
        paragraphs: [
          "The answer depends on how many calls you miss and what a job is worth. Our [air conditioning case study](/work/hvac-enquiry-response-system) includes a worked example, built from published price guides rather than client figures. At 10 missed calls a week with installs in the mix, and assuming the system books as well as a person answering, it comes out at about A$1,205 a month in gross profit after running costs. At 5 missed calls a week on small service jobs it falls about A$307 a month short. That second case is real for plenty of businesses.",
          "If most of your missed callers ring from mobiles and you only need them to know you will call back, a text-back app at about A$39 to A$49 a month is the cheaper answer. A custom set-up earns its cost when enquiries need to reach your job software with the details attached, or urgent jobs need sorting from routine ones.",
          "Put your own numbers into the [missed-call calculator](/tools/missed-call-calculator) before you spend anything. The [AI receptionist cost guide](/blog/ai-receptionist-cost-australia) goes through each option in more detail, and our [virtual receptionist vs AI receptionist comparison](/blog/virtual-receptionist-vs-ai-receptionist-australia) helps if you are choosing between a person and an AI.",
        ],
      },
      {
        type: "prose",
        heading: "AI receptionist for small business in Australia: trades and the holiday break",
        paragraphs: [
          "Most of the businesses we set this up for are trades with the owner on the tools. Our pages for [plumbing businesses](/industries/plumbing) and [electricians](/industries/electricians) show how urgent calls, quotes and paperwork are handled in each trade.",
          "If you need cover over Christmas and January, a connected build will not be ready in time. Our [Christmas and January call cover guide](/blog/christmas-january-call-cover-australia) compares the self-serve options you can set up in a week. For what a connected build involves day by day, read [how a lead response system is built in 10 working days](/blog/ai-lead-response-service-businesses-10-day-build).",
        ],
      },
      {
        type: "links",
        heading: "See it in context",
        links: [
          { href: "/work/hvac-enquiry-response-system", label: "Air conditioning enquiry response", note: "Real client build, with a separately labelled worked example" },
          { href: "/industries/air-conditioning", label: "AI for air conditioning businesses", note: "Summer peaks, urgent jobs and the job software we connect" },
          { href: "/industries/plumbing", label: "AI for plumbing businesses", note: "Emergency triage and booking requests" },
          { href: "/industries/electricians", label: "AI for electricians", note: "Urgent calls, quotes and certificates" },
          { href: "/blog/christmas-january-call-cover-australia", label: "Christmas and January call cover", note: "Self-serve options you can set up in a week" },
          { href: "/tools/missed-call-calculator", label: "Missed-call calculator", note: "Your own numbers, your own answer" },
          { href: "/pricing", label: "Pricing", note: "What each stage includes" },
        ],
      },
    ],
    faq: [
      [
        "How much does an AI receptionist cost per month?",
        "With us, support is from A$490 a month after a build from A$3,500, plus usage you pay directly. Voice platforms charge roughly US$0.05 to US$0.31 a minute, so a few hundred calls a year adds a few hundred dollars. Text-back apps listed for tradies start at about A$39 to A$49 a month.",
      ],
      [
        "What is the best AI receptionist for small business in Australia?",
        "The one that fits your software and your calls. AI Staff AU's 2026 price index tracks 55 AI receptionist products, with entry prices from A$19 a month. If you use ServiceM8 Phone, its own Phone Agent comes with the Connect Plus plan. We set one up when calls need to land in your job software sorted and ready to book, and we will tell you if a product off the shelf is enough.",
      ],
      [
        "Will customers know it's AI?",
        "Yes. Our assistants say they are automated in the first sentence of every call. We found no Australian rule that requires this for business calls, but we treat it as standard practice, and callers handle it better than most owners expect.",
      ],
      [
        "Can it book jobs straight into ServiceM8 or simPRO?",
        "It can create the job or booking request, with the address and notes attached, through ServiceM8's connectors on Make and Zapier or simPRO's Zapier app, which can create service jobs and schedule blocks. We keep a person confirming the time, because the AI cannot see where your techs will be.",
      ],
      [
        "What happens with urgent or emergency calls?",
        "You set what counts as urgent. Those calls are flagged straight away and sent to the on-call phone by SMS or a transferred call. If the assistant is unsure, it treats the call as needing a person rather than guessing.",
      ],
      [
        "Why can't missed-call text-back reach landlines or withheld numbers?",
        "A landline cannot receive an SMS, and a withheld call gives the system no number to send one to. If many of your callers ring from landlines, for example older customers or businesses, you need live answering or a voicemail someone checks.",
      ],
    ],
    sources: [
      { label: "Fair Work Commission: Clerks Private Sector Award 2020, minimum rates", url: "https://awards.fairwork.gov.au/MA000002.html", date: "From 1 July 2026" },
      { label: "ATO: superannuation guarantee rate of 12%", url: "https://www.ato.gov.au/businesses-and-organisations/small-business-newsroom/the-final-sg-rate-increase-is-coming-on-1-july", date: "From 1 July 2025" },
      { label: "OfficeHQ: pricing", url: "https://www.officehq.com.au/pricing", date: "Checked 3 December 2026" },
      { label: "AI Staff AU: 2026 AI receptionist price index", url: "https://aistaff.au/statistics/", date: "Updated 1 December 2026, viewed 3 December 2026" },
      { label: "ServiceM8: ServiceM8 Phone plans", url: "https://www.servicem8.com/au/phone", date: "Checked 3 December 2026" },
      { label: "Vodafone Business Answering: Business Receptionist plans", url: "https://answering.vodafone.com.au/service/remote-reception/business-receptionist", date: "Checked 30 November 2026" },
      { label: "GetApp Australia: Tradie Texts listing", url: "https://www.getapp.com.au/software/2111133/tradie-texts", date: "Checked 30 November 2026" },
      { label: "Software Advice Australia: BizEdge Missed Call Text Back listing", url: "https://www.softwareadvice.com.au/software/777592/BizEdge-Missed-Call-Text-Back", date: "Checked 30 November 2026" },
      { label: "Dupple: Vapi vs Retell AI per-minute pricing", url: "https://dupple.com/learn/vapi-vs-retell-ai", date: "November 2026" },
      { label: "Surveillance Devices Act 1998 (WA)", url: "https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_45890.htm/$FILE/Surveillance%20Devices%20Act%201998%20-%20%5B02-g0-00%5D.html", date: "Current version" },
      { label: "Zapier: simPRO integrations", url: "https://zapier.com/apps/simpro/integrations", date: "Checked 30 November 2026" },
      { label: "Make: ServiceM8 integration", url: "https://www.make.com/en/integrations/servicem8", date: "Checked 30 November 2026" },
    ],
    related: [
      { href: "/tools/missed-call-calculator", label: "Missed-call calculator" },
      { href: "/blog/ai-receptionist-cost-australia", label: "AI receptionist costs in Australia" },
      { href: "/blog/virtual-receptionist-vs-ai-receptionist-australia", label: "Virtual receptionist vs AI receptionist" },
      { href: "/blog/christmas-january-call-cover-australia", label: "Christmas and January call cover" },
      { href: "/blog/ai-call-recording-laws-australia", label: "Is AI call recording legal in Australia?" },
      { href: "/industries/air-conditioning", label: "AI for air conditioning businesses" },
      { href: "/work/hvac-enquiry-response-system", label: "Air conditioning case study" },
    ],
    checked: "3 December 2026",
  },
];
