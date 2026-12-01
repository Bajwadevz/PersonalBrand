import type { TopicPage } from "@/lib/topic-pages";

export const industriesPages: TopicPage[] = [
  {
    kind: "industry",
    slug: "air-conditioning",
    path: "/industries/air-conditioning",
    name: "Air conditioning and HVAC",
    summary: "Missed calls answered or texted back in summer, no-cooling jobs flagged, quotes followed up and service reminders sent, connected to your job software.",
    title: "AI for air conditioning and HVAC businesses",
    description: "How air conditioning businesses use AI to catch summer calls, flag no-cooling jobs, follow up quotes and send service reminders, with worked numbers.",
    kicker: "Industry · Air conditioning and HVAC",
    h1: "AI for air conditioning and HVAC businesses",
    lead: "When the techs are on roofs and in ceilings, the phone still rings. We set up systems that acknowledge every enquiry, separate breakdowns from routine quotes and keep follow-ups going.",
    answer: [
      "For an air conditioning business, the most useful AI is usually not a chatbot. It is a system that acknowledges every missed call, form and message within a minute, sorts no-cooling breakdowns from install quotes, creates a booking request in ServiceM8, simPRO, AroFlo or Fergus for the office to confirm, and follows up quotes and services on schedule.",
      "We built this for an air conditioning owner who could not answer every call. Whether it pays depends on how many calls you miss and what a job is worth. In our worked example it pays back in about three months at 10 missed calls a week, and does not pay back at 5 calls a week on small service jobs.",
    ],
    sections: [
      {
        type: "cards",
        heading: "Where air conditioning enquiries get lost",
        intro: "These are the gaps we heard from the owner in our case study, and they are common across the trade.",
        items: [
          { title: "The first hot week", copy: "Demand arrives all at once. The phone rings while every tech is on a job, and voicemail fills up faster than anyone can return calls at night." },
          { title: "Techs on roofs and in ceilings", copy: "Nobody can answer a call safely from a roof or a ceiling space. The owner is often one of the techs, so office hours and job hours are the same hours." },
          { title: "No-cooling jobs in the same queue as quotes", copy: "A family with no cooling in a heatwave and a customer wanting a quote for next month sit in the same voicemail box and the same inbox." },
          { title: "Quotes that go quiet", copy: "Install quotes are worth thousands of dollars, but follow-up depends on whoever remembers. Customers who meant to accept get a quote from someone else first." },
          { title: "Service reminders nobody sends", copy: "Customers who would book an annual service are not reminded, so the work goes to whoever they call first next summer." },
        ],
      },
      {
        type: "workflows",
        heading: "What we build",
        intro: "Each workflow can be built on its own. Most businesses start with enquiry capture and triage.",
        items: [
          {
            title: "Every enquiry acknowledged",
            copy: "Missed calls, website forms and messages create one enquiry record, and the customer gets an immediate reply saying what happens next. If you want calls answered live, see the [AI receptionist set-up](/solutions/ai-receptionist).",
            flow: ["Call, form or message", "One enquiry record", "Instant acknowledgement", "Office sees it"],
          },
          {
            title: "Breakdowns flagged first",
            copy: "AI sorts enquiries into breakdowns, faults, install quotes and servicing from the customer's own words. No-cooling jobs go to the on-call phone. Anything unclear goes to the office to decide.",
            flow: ["Customer's words", "AI sorts the type", "Breakdown to on-call", "Unclear to office"],
          },
          {
            title: "Booking requests with the details attached",
            copy: "Qualified enquiries become draft jobs or booking requests in your job software with the address, unit details and photos attached. The office confirms the time.",
            flow: ["Qualified enquiry", "Draft job created", "Photos attached", "Office confirms", "Booked"],
          },
          {
            title: "Quote follow-up and service reminders",
            copy: "Install quotes get follow-ups at set intervals that stop once the customer accepts or declines. Completed installs get service reminders for customers who agreed to receive them.",
            flow: ["Quote sent", "Follow-up at set days", "Stops on reply", "Install done", "Service reminder"],
          },
        ],
      },
      {
        type: "table",
        heading: "Worked example, not client figures: what missed calls could cost",
        intro: "These are not our client's figures. The client has not shared numbers. Every input is an assumption you can change, set against published Australian price guides. The two columns are a cautious case and a case where the system does as well as a person answering.",
        columns: ["", "Example: cautious", "Example: as good as a person answering"],
        rows: [
          ["Missed calls a week", "5", "10"],
          ["Share that are new jobs you could still win", "30%", "40%"],
          ["Share of those that book", "30%", "40%"],
          ["Average job value", "A$400", "A$900"],
          ["Jobs recovered a week", "0.45", "1.6"],
          ["Revenue a year (48 working weeks)", "A$8,640", "A$69,120"],
          ["Gross profit a year at 30%", "A$2,592", "A$20,736"],
          ["Gross profit a month after A$523 running cost", "A$307 short", "About A$1,205"],
          ["Time to pay back a A$3,500 build", "Does not pay back", "About 3 months"],
        ],
        note: "Worked example, not client figures. The second column is a ceiling, not a forecast. Test your own numbers in the [missed-call calculator](/tools/missed-call-calculator).",
      },
      {
        type: "list",
        heading: "Assumptions behind the worked example",
        items: [
          "The second column books 16% of all missed calls. That is roughly what a person answering live achieves in US home services data (38% of answered calls are leads and 45% of those convert, Invoca 2026), so treat it as a ceiling, not a forecast.",
          "Nobody publishes an Australian measure of missed-call rates, so use your own call log.",
          "Job values are set against published price guides: a split system supplied and installed costs about A$1,500 to A$5,500, and a ducted system starts around A$5,000.",
          "Gross margin of 30% is the top of the 21 to 30% range that the largest group of Australian tradies reported in 2025. At 25% the payback stretches to nearly 4 months.",
          "Running cost is A$490 a month for support plus roughly A$400 a year in AI and phone usage. The A$1,000 audit is not included. Add it and the payback is closer to 4 months.",
          "A simple missed-call text-back app is listed at about A$39 to A$49 a month. If that covers your needs, it is the cheaper answer, and we will tell you so.",
        ],
      },
      {
        type: "prose",
        heading: "Job software we connect",
        paragraphs: [
          "We work with the job management software Australian air conditioning businesses already run, rather than asking you to move. [ServiceM8](/integrations/servicem8) has a published API, a verified app on Make maintained by Make, and a Zapier app, so new enquiries can become clients and jobs. simPRO has a Zapier app that can create leads, service jobs, service quotes and schedule blocks, and can trigger on new or updated jobs and quotes.",
          "AroFlo is on Zapier as AroFlo HMAC, with actions to create clients and tasks and add task notes. Fergus lists Zapier in its own marketplace for sending leads into Fergus and syncing contacts. Tradify is common too, but we could not confirm a Zapier app for it, so we check its options case by case.",
          "Vendors add their own AI features over time. If your job software already does what you need, using it is cheaper than a build, and the audit checks for that first.",
        ],
      },
      {
        type: "links",
        heading: "Proof and next steps",
        links: [
          { href: "/work/hvac-enquiry-response-system", label: "Case study: air conditioning enquiry response", note: "Real client build. Results not shared by the client" },
          { href: "/tools/missed-call-calculator", label: "Missed-call calculator", note: "Put in your own call volume and job values" },
          { href: "/solutions/ai-receptionist", label: "AI receptionist set-up", note: "Live answering and missed-call text-back" },
          { href: "/pricing", label: "Pricing", note: "Audit, build and support in AUD" },
        ],
      },
    ],
    faq: [
      [
        "How do HVAC businesses handle summer call spikes with AI?",
        "Most use it to make sure no enquiry waits in silence. Every missed call or form gets an acknowledgement within a minute, breakdowns are flagged for the on-call tech, and routine quotes queue for the office. It does not create more tech hours, so it helps you choose the best jobs rather than take every job.",
      ],
      [
        "Can it book jobs straight into ServiceM8 or simPRO?",
        "It can create the job or booking request with the details attached, using ServiceM8's Make and Zapier apps or simPRO's Zapier app. We keep a person confirming the time slot, because the system cannot see traffic, delays or which tech has the right parts.",
      ],
      [
        "What happens with urgent or emergency calls?",
        "You decide what counts as urgent, for example no cooling for an elderly customer in a heatwave. Those enquiries go to the on-call phone straight away by SMS or a transferred call. Anything the AI is unsure about goes to a person.",
      ],
      [
        "How many missed calls make an AI receptionist worth it?",
        "In our worked example, about 10 missed calls a week with installs in the mix pays back a A$3,500 build in about three months. At 5 a week on small service jobs it does not pay back. Use your own call log in the calculator before deciding.",
      ],
      [
        "Can AI write quotes from photos?",
        "It can collect photos, the unit model and the site details so whoever quotes has everything in one place. We do not let it set prices. Pricing an install depends on access, wiring and things a photo does not show, and a wrong automated price costs more than it saves.",
      ],
    ],
    sources: [
      { label: "Yellow Pages: how much does air conditioning installation cost", url: "https://www.yellowpages.com.au/articles/air-conditioning/how-much-does-air-conditioning-installation-cost", date: "2026" },
      { label: "CHOICE: air conditioner installation and replacement costs", url: "https://www.choice.com.au/home-and-living/heating-and-cooling/air-conditioners/articles/air-conditioner-installation-and-replacement-costs", date: "April 2023" },
      { label: "ServiceTitan: Australian tradies market report", url: "https://www.servicetitan.com/blog/australian-tradies-market-report-2025", date: "June 2025" },
      { label: "Invoca: home services lead conversion benchmarks (US data)", url: "https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026", date: "July 2026" },
      { label: "Make: ServiceM8 integration", url: "https://www.make.com/en/integrations/servicem8", date: "Checked 30 November 2026" },
      { label: "Zapier: simPRO integrations", url: "https://zapier.com/apps/simpro/integrations", date: "Checked 30 November 2026" },
      { label: "Zapier: AroFlo HMAC integrations", url: "https://zapier.com/apps/aroflo-hmac/integrations", date: "Checked 30 November 2026" },
      { label: "Fergus marketplace: Zapier", url: "https://fergus.com/marketplace/zapier/", date: "Checked 30 November 2026" },
      { label: "GetApp Australia: Tradie Texts listing", url: "https://www.getapp.com.au/software/2111133/tradie-texts", date: "Checked 30 November 2026" },
    ],
    related: [
      { href: "/work/hvac-enquiry-response-system", label: "Air conditioning case study" },
      { href: "/tools/missed-call-calculator", label: "Missed-call calculator" },
      { href: "/solutions/ai-receptionist", label: "AI receptionist set-up" },
      { href: "/integrations/servicem8", label: "ServiceM8 automation and AI" },
    ],
    checked: "30 November 2026",
  },
  {
    kind: "industry",
    slug: "plumbing",
    path: "/industries/plumbing",
    name: "Plumbing",
    summary: "Emergency calls answered or texted back, burst pipes sent to the on-call plumber, booking requests in your job software and invoices followed up in Xero.",
    title: "AI for plumbers: calls, bookings and invoices",
    description: "How Australian plumbing businesses use AI to answer urgent calls, sort emergencies from quotes, book into ServiceM8 or AroFlo and chase invoices in Xero.",
    kicker: "Industry · Plumbing",
    h1: "AI for plumbing businesses: calls, bookings and invoices",
    lead: "A burst pipe does not wait for you to finish the job you are on. We set up systems that answer or text back every call, put emergencies through to the on-call plumber and turn the rest into booking requests, so nothing sits in voicemail.",
    answer: [
      "For a plumbing business, the most useful AI is usually an answering and triage system, not a chatbot. It answers or texts back the calls you cannot take, works out from the caller's own words whether it is a burst pipe, a blocked drain, no hot water or a quote, sends emergencies to the on-call phone and creates a booking request in ServiceM8, simPRO, AroFlo, Tradify or Fergus for the office to confirm. Think of it as a plumbing answering service that writes straight into your job software.",
      "Whether it pays depends on how many calls you miss and what a job is worth to you. In the worked example below, with example job values, it pays back a A$3,500 build in a little over three months at 12 missed calls a week, and does not pay back at 5 a week on small jobs. Put in your own numbers before deciding.",
    ],
    sections: [
      {
        type: "cards",
        heading: "Where plumbing enquiries get lost",
        intro: "These gaps are common in any trade where the person who answers the phone is also on the tools. The call data below is from the United States, because nobody publishes an Australian measure.",
        items: [
          { title: "Calls while you are under the house", copy: "Nobody can answer safely from a roof, a trench or a ceiling space, and in a small business the owner is often one of the plumbers. The phone rings out and the caller is left with voicemail." },
          { title: "Emergencies in the same queue as quotes", copy: "A flooded laundry and a bathroom renovation quote land in the same voicemail box and the same inbox. Whoever checks them at night has to sort them by hand." },
          { title: "After-hours calls", copy: "In US data, 10.7 to 12.1% of calls to trade businesses arrive outside business hours (ServiceTitan, 2025 to 2026). Those are often the urgent ones." },
          { title: "Callers who ring the next plumber", copy: "In a US survey of 1,000 consumers, 21% said they immediately call another business when their call is not answered (CallRail, September 2025)." },
          { title: "Invoices written up at night", copy: "Jobs finished on Tuesday get invoiced on Friday. Xero's data shows Australian small businesses waited 22.9 days on average to be paid in the June 2026 quarter." },
        ],
      },
      {
        type: "workflows",
        heading: "What we build",
        intro: "Each workflow can be built on its own. Most plumbing businesses start with answering and emergency triage.",
        items: [
          {
            title: "Every call answered or texted back",
            copy: "Calls ring your team first. If nobody picks up, the AI answers, says it is an automated assistant and asks your questions, or a missed call from a mobile gets an SMS within a minute or so. Either way the details land in one enquiry record. See the [AI receptionist set-up](/solutions/ai-receptionist) for how the answering works.",
            flow: ["Call rings the team", "No answer", "AI answers or texts back", "Enquiry recorded"],
          },
          {
            title: "Emergencies to the on-call plumber",
            copy: "You decide what counts as urgent, for example a burst pipe, no water, a sewage overflow or no hot water for a family. Those go to the on-call mobile straight away by SMS or a transferred call. Callers who mention a gas smell are given the wording you approve, pointing them to the gas emergency line. Anything unclear goes to a person rather than being guessed.",
            flow: ["Caller's own words", "AI sorts the type", "Emergency to on-call", "Gas smell to emergency line", "Unclear to the office"],
          },
          {
            title: "Booking requests with photos",
            copy: "Routine jobs become draft jobs or booking requests in your job software with the address, the problem in the caller's words and photos requested by SMS. The office confirms the time, so the customer never gets a slot your plumbers cannot meet.",
            flow: ["Enquiry qualified", "Draft job created", "Photos requested", "Office confirms", "Booked"],
          },
          {
            title: "Quotes and invoices followed up",
            copy: "Quotes get follow-ups at set intervals that stop once the customer accepts or declines. Finished jobs are invoiced in Xero from the job, and overdue invoices get Xero's reminders plus a call task for the office when they run late. See [Xero automation](/integrations/xero).",
            flow: ["Quote sent", "Follow-up until reply", "Job done", "Invoice in Xero", "Reminder and call task"],
          },
        ],
      },
      {
        type: "table",
        heading: "Worked example, not client figures: what missed calls could cost a plumbing business",
        intro: "Every input is yours to change. The job values are example figures, not industry averages: take your own average invoice from Xero or your job software. The two columns are a cautious case and a case where the system does as well as a person answering.",
        columns: ["", "Example: cautious", "Example: as good as a person answering"],
        rows: [
          ["Missed calls a week", "5", "12"],
          ["Share that are new jobs you could still win", "30%", "40%"],
          ["Share of those that book", "30%", "40%"],
          ["Your average job value (example)", "A$450", "A$700"],
          ["Jobs recovered a week", "0.45", "1.92"],
          ["Revenue a year (48 working weeks)", "A$9,720", "A$64,512"],
          ["Gross profit a year at 30%", "A$2,916", "A$19,354"],
          ["Gross profit a month after A$523 running cost", "A$280 short", "About A$1,090"],
          ["Time to pay back a A$3,500 build", "Does not pay back", "A little over 3 months"],
        ],
        note: "Worked example, not client figures. The second column is a ceiling, not a forecast. Test your own numbers in the [missed-call calculator](/tools/missed-call-calculator).",
      },
      {
        type: "list",
        heading: "Assumptions behind the worked example",
        items: [
          "The second column books 16% of all missed calls. That is roughly what a person answering live achieves in US home services data (38% of answered calls are leads and 45% of those convert, Invoca 2026), so treat it as a ceiling.",
          "Nobody publishes an Australian measure of missed-call rates, so count your own from your phone system's call log.",
          "A$450 and A$700 are example job values chosen to show the arithmetic. Your own average, from Xero or your job software, is the number that matters.",
          "Gross margin of 30% is the top of the 21 to 30% range that the largest group of Australian tradies reported in 2025. At 25% the second column pays back in about 4 months.",
          "Running cost is A$490 a month for support plus roughly A$400 a year in AI and phone usage. The A$1,000 audit is not included.",
        ],
      },
      {
        type: "prose",
        heading: "Licensing paperwork stays with the plumber",
        paragraphs: [
          "Plumbing is licensed and regulated state by state. In NSW, for example, plumbers submit a Notice of Work before starting and a Certificate of Compliance at completion, through Building Commission NSW's MyInspections Gateway in metropolitan areas or to the local plumbing regulator elsewhere, according to the [NSW Government's plumbing inspection documents page](https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/plumbers-and-drainers/plumbing-inspection-documents). Other states have their own forms and deadlines, so check with your regulator.",
          "Automation can remind the plumber who did the work that a certificate is due when the job is marked complete, and attach the job details so nothing is typed twice. The licensed plumber completes and signs it. We do not automate anything that certifies work.",
        ],
      },
      {
        type: "prose",
        heading: "Job software we connect",
        paragraphs: [
          "We work with the job management software you already run. [ServiceM8](/integrations/servicem8) has its own Phone Agent and a Xero integration, plus apps on Zapier, Make and n8n. simPRO's Zapier app can create leads, service jobs, service quotes and schedule blocks, and can start a workflow when a job or quote is created or updated.",
          "AroFlo is on Zapier as AroFlo HMAC, with actions to create clients and tasks, add task notes and update task status. Fergus lists Zapier in its own marketplace for sending leads into Fergus and syncing contacts. Tradify syncs invoices, items and payments with Xero, but we found no Zapier app for it, so we check its options case by case.",
          "Vendors add their own AI features over time. If your job software already does what you need, using it is cheaper than a build, and the audit checks for that first.",
        ],
      },
      {
        type: "prose",
        heading: "When this is not worth it",
        paragraphs: [
          "If you miss fewer than about five calls a week, or most of your work is small jobs booked days ahead, the worked example does not pay back. A missed-call text-back app listed at about A$39 to A$49 a month, or ServiceM8's own Phone Agent if you already use ServiceM8 Phone, is the cheaper answer, and we will tell you so.",
          "Text-back cannot reach landlines or callers who withhold their number, so if many of your urgent callers ring from landlines you need live answering or a voicemail someone checks often. And if you would rather call every customer back yourself, an automated system adds a step you may not want.",
        ],
      },
      {
        type: "links",
        heading: "Proof and next steps",
        links: [
          { href: "/work/hvac-enquiry-response-system", label: "Case study: air conditioning enquiry response", note: "Real client build in a trade with the same gap. Results not shared by the client" },
          { href: "/solutions/ai-receptionist", label: "AI receptionist set-up", note: "Live answering and missed-call text-back" },
          { href: "/tools/missed-call-calculator", label: "Missed-call calculator", note: "Put in your own call volume and job values" },
          { href: "/integrations/xero", label: "Xero automation", note: "Invoices out faster and followed up" },
        ],
      },
    ],
    faq: [
      [
        "Can an AI receptionist handle emergency plumbing calls?",
        "It can recognise them and pass them on fast. You set what counts as an emergency, and those calls go to the on-call plumber by SMS or a transferred call straight away. It does not give advice on the problem, and anything it is unsure about goes to a person.",
      ],
      [
        "What is the difference between a plumbing answering service and an AI receptionist?",
        "A staffed answering service takes messages and transfers calls, and OfficeHQ, for example, lists plans from A$35 a month plus GST. An AI receptionist asks your questions, sorts the job type and urgency and creates a booking request in your job software. Some businesses use both.",
      ],
      [
        "Can it book jobs straight into ServiceM8, simPRO or AroFlo?",
        "It can create the job, lead or task with the details attached, using ServiceM8's apps on Make, Zapier and n8n, simPRO's Zapier app or AroFlo's Zapier app. We keep a person confirming the time, because the system cannot see which plumber is running late or has the right parts in the van.",
      ],
      [
        "Will it quote prices to customers?",
        "No. It can read out your call-out wording if you give it, but prices and discounts stay with a person. Pricing a plumbing job depends on access and what is behind the wall, and a wrong automated price costs more than it saves.",
      ],
      [
        "Will customers know it's AI?",
        "Yes. Our assistants say they are automated in the first sentence of every call, and callers can ask for a person or leave a message. If calls are recorded, the recording is announced at the start, because in some states, including WA, recording a private conversation generally needs every party's consent.",
      ],
    ],
    sources: [
      { label: "Invoca: home services lead conversion benchmarks (US data)", url: "https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026", date: "July 2026" },
      { label: "CallRail: missed calls cost businesses more than ever (US survey, n=1,000)", url: "https://www.callrail.com/blog/missed-calls-cost-businesses-more-than-ever", date: "25 September 2025" },
      { label: "ServiceTitan: quarterly industry trends, share of calls outside business hours (US data)", url: "https://www.servicetitan.com/toolbox/state-of-the-trades/trends/quarterly-industry-trends", date: "2025 to 2026" },
      { label: "ServiceTitan: Australian tradies market report", url: "https://www.servicetitan.com/blog/australian-tradies-market-report-2025", date: "June 2025" },
      { label: "Xero Small Business Insights: late payments in Australia", url: "https://www.xero.com/au/guides/xsbi-late-payments-australia/", date: "June 2026 quarter, viewed 1 December 2026" },
      { label: "NSW Government: plumbing inspection documents", url: "https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/plumbers-and-drainers/plumbing-inspection-documents", date: "Viewed 1 December 2026" },
      { label: "Zapier: simPRO integrations", url: "https://zapier.com/apps/simpro/integrations", date: "Viewed 1 December 2026" },
      { label: "Zapier: AroFlo HMAC integrations", url: "https://zapier.com/apps/aroflo-hmac/integrations", date: "Viewed 1 December 2026" },
      { label: "Fergus marketplace: Zapier", url: "https://fergus.com/marketplace/zapier/", date: "Viewed 1 December 2026" },
      { label: "Xero App Store Australia: Tradify", url: "https://apps.xero.com/au/app/tradify", date: "Viewed 1 December 2026" },
      { label: "OfficeHQ: pricing", url: "https://www.officehq.com.au/pricing", date: "Viewed 1 December 2026" },
      { label: "GetApp Australia: Tradie Texts listing", url: "https://www.getapp.com.au/software/2111133/tradie-texts", date: "Checked 30 November 2026" },
      { label: "Surveillance Devices Act 1998 (WA)", url: "https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_45890.htm/$FILE/Surveillance%20Devices%20Act%201998%20-%20%5B02-g0-00%5D.html", date: "Current version" },
    ],
    related: [
      { href: "/work/hvac-enquiry-response-system", label: "Air conditioning case study" },
      { href: "/solutions/ai-receptionist", label: "AI receptionist set-up" },
      { href: "/tools/missed-call-calculator", label: "Missed-call calculator" },
      { href: "/integrations/servicem8", label: "ServiceM8 automation and AI" },
      { href: "/integrations/xero", label: "Xero automation" },
    ],
    checked: "1 December 2026",
  },
  {
    kind: "industry",
    slug: "electricians",
    path: "/industries/electricians",
    name: "Electricians",
    summary: "Calls answered or texted back, safety calls flagged first, quotes followed up and compliance certificates tracked through to the Xero invoice.",
    title: "AI for electricians: calls, quotes and invoices",
    description: "How Australian electricians use AI to answer calls, flag urgent faults, follow up quotes, track certificates and invoice in Xero, with worked numbers.",
    kicker: "Industry · Electricians",
    h1: "AI for electricians: calls, quotes and paperwork",
    lead: "Electrical contractors lose work in two places: calls they cannot take on the job, and quotes nobody follows up. We set up systems that cover both and keep the paperwork moving through to the invoice.",
    answer: [
      "For an electrical contractor, AI is most useful at the start and the end of a job. At the start, it answers or texts back the calls you miss, separates a safety concern or a power outage from a quote for a switchboard upgrade, and creates a booking request in your job software for the office to confirm. At the end, automation follows up quotes, reminds the electrician when a compliance certificate is due and gets the invoice into Xero. It works as an electrician answering service that writes into your job software.",
      "Whether it pays depends on how many calls you miss and what your jobs are worth. In the worked example below, with example job values, it pays back a A$3,500 build in about three months at 8 missed calls a week with larger jobs in the mix, and does not pay back at 4 a week on small jobs.",
    ],
    sections: [
      {
        type: "cards",
        heading: "Where electrical work gets lost",
        intro: "These gaps are common in any trade where the person who answers the phone is also on the tools.",
        items: [
          { title: "On the tools all day", copy: "Nobody takes a call from a ceiling space or halfway through a switchboard change. In a small business the owner is often one of the electricians, so office hours and job hours are the same hours." },
          { title: "Urgent and routine in one queue", copy: "A customer with no power or a burning smell from a powerpoint sits in the same voicemail box as someone wanting a quote for downlights next month." },
          { title: "Quotes that go quiet", copy: "Switchboard upgrades, rewires and new circuits are worth real money, but follow-up depends on whoever remembers. The customer who meant to accept signs with someone else." },
          { title: "Certificates and invoices after hours", copy: "Test results, compliance certificates and invoices are often done at night, and a job that is finished is not paid until all three are done." },
          { title: "The same details typed three times", copy: "Customer and job details go into the job software, then the certificate, then Xero. Every retype is a chance to get an address or a figure wrong." },
        ],
      },
      {
        type: "workflows",
        heading: "What we build",
        intro: "Each workflow can be built on its own. Most electrical businesses start with answering and quote follow-up.",
        items: [
          {
            title: "Every call answered or texted back",
            copy: "Calls ring your team first. If nobody picks up, the AI answers, says it is an automated assistant and asks your questions, or a missed call from a mobile gets an SMS within a minute or so. See the [AI receptionist set-up](/solutions/ai-receptionist) for how it works.",
            flow: ["Call rings the team", "No answer", "AI answers or texts back", "Enquiry recorded"],
          },
          {
            title: "Safety calls handled first",
            copy: "You decide what is urgent. A caller who describes sparking, a burning smell, a shock or no power gets the wording you approve, including when to call 000, and the call goes straight to the on-call electrician. The system gives no technical advice. Anything unclear goes to a person.",
            flow: ["Caller's own words", "AI spots a safety risk", "Your approved wording", "On-call electrician alerted"],
          },
          {
            title: "Quote follow-up that stops on reply",
            copy: "A sent quote starts follow-ups at the intervals you set. They stop as soon as the customer accepts, declines or replies, and the office sees which quotes are still open each morning.",
            flow: ["Quote sent", "Follow-up at set days", "Stops on reply", "Open quotes listed daily"],
          },
          {
            title: "Certificate reminder before the invoice",
            copy: "When a job is marked complete, the workflow checks whether it needs a compliance certificate, reminds the electrician who did the work until it is recorded, and then raises the invoice in Xero from the job. See [Xero automation](/integrations/xero).",
            flow: ["Job complete", "Certificate needed?", "Reminder to the electrician", "Certificate recorded", "Invoice in Xero"],
          },
        ],
      },
      {
        type: "prose",
        heading: "Compliance certificates stay with the licensed electrician",
        paragraphs: [
          "Electrical licensing and certificates are set by each state. In NSW, a licensed electrician must submit a Certificate of Compliance for Electrical Work (CCEW) through the BCNSW eCert portal, or an approved API, no later than 7 days after completing the work, including the safety and compliance test ([NSW Government](https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/electricians/electrical-standards-rules-and-notes/when-to-submit-a-certificate-of-compliance-for-electrical-work-ccew), updated 2 September 2026).",
          "Building Commission NSW says some work management software is integrated with eCert, so electricians can create the CCEW in their normal software, and that the electrician remains legally responsible for every CCEW submitted under their licence ([NSW Government](https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/electricians/bcnsw-ecert-user-guide-for-electricians/using-work-management-software-integrated-bcnsw-ecert), updated 29 June 2026). If your software already does this, we work around it rather than rebuild it.",
          "Other states use different certificates and deadlines, so check with your regulator. We automate reminders and the hand-off of job details. We do not automate test results or anything signed under your licence.",
        ],
      },
      {
        type: "table",
        heading: "Worked example, not client figures: what missed calls could cost an electrical business",
        intro: "Every input is yours to change. The job values are example figures, not industry averages: take your own average invoice from Xero or your job software. The two columns are a cautious case and a case where the system does as well as a person answering.",
        columns: ["", "Example: cautious", "Example: as good as a person answering"],
        rows: [
          ["Missed calls a week", "4", "8"],
          ["Share that are new jobs you could still win", "30%", "40%"],
          ["Share of those that book", "30%", "40%"],
          ["Your average job value (example)", "A$350", "A$1,100"],
          ["Jobs recovered a week", "0.36", "1.28"],
          ["Revenue a year (48 working weeks)", "A$6,048", "A$67,584"],
          ["Gross profit a year at 30%", "A$1,814", "A$20,275"],
          ["Gross profit a month after A$523 running cost", "A$372 short", "About A$1,167"],
          ["Time to pay back a A$3,500 build", "Does not pay back", "About 3 months"],
        ],
        note: "Worked example, not client figures. The second column is a ceiling, not a forecast. Test your own numbers in the [missed-call calculator](/tools/missed-call-calculator).",
      },
      {
        type: "list",
        heading: "Assumptions behind the worked example",
        items: [
          "The second column books 16% of all missed calls. That is roughly what a person answering live achieves in US home services data (38% of answered calls are leads and 45% of those convert, Invoca 2026), so treat it as a ceiling.",
          "Nobody publishes an Australian measure of missed-call rates, so count your own from your phone system's call log.",
          "A$350 and A$1,100 are example job values chosen to show the arithmetic. The second assumes some larger jobs in the mix. Your own average, from Xero or your job software, is the number that matters.",
          "Gross margin of 30% is the top of the 21 to 30% range that the largest group of Australian tradies reported in 2025.",
          "Running cost is A$490 a month for support plus roughly A$400 a year in AI and phone usage. The A$1,000 audit is not included.",
        ],
      },
      {
        type: "prose",
        heading: "Job software we connect",
        paragraphs: [
          "We work with the job management software you already run, rather than asking you to move. ServiceM8 has its own Phone Agent and a Xero integration, plus apps on Zapier, Make and n8n. simPRO's Zapier app can create leads, service jobs, service quotes and schedule blocks. AroFlo is on Zapier as AroFlo HMAC, with actions to create clients and tasks and update task status.",
          "Fergus lists Zapier in its own marketplace for sending leads into Fergus and syncing contacts. Tradify syncs invoices, items and payments with Xero, but we found no Zapier app for it, so we check its options case by case. If you use MYOB rather than Xero, expect a longer build, because we found no official MYOB app on Zapier or Make.",
        ],
      },
      {
        type: "prose",
        heading: "When this is not worth it",
        paragraphs: [
          "If you miss only a few calls a week and most of your work is small jobs or regular builder work booked well ahead, the worked example does not pay back. A missed-call text-back app listed at about A$39 to A$49 a month is the cheaper answer. Our guide to [missed-call text-back for trades](/blog/missed-call-text-back-systems-home-services) explains how it works and where it falls short.",
          "If your job software already reminds you about certificates or submits them through eCert, do not pay for a second system to do the same thing. And if most of your callers are builders and property managers who ring from landlines, text-back will not reach them, so live answering or a voicemail someone checks often is the better fix.",
        ],
      },
      {
        type: "links",
        heading: "Proof and next steps",
        links: [
          { href: "/work/hvac-enquiry-response-system", label: "Case study: air conditioning enquiry response", note: "Real client build in a trade with the same gap. Results not shared by the client" },
          { href: "/solutions/ai-receptionist", label: "AI receptionist set-up", note: "Live answering and missed-call text-back" },
          { href: "/tools/missed-call-calculator", label: "Missed-call calculator", note: "Put in your own call volume and job values" },
          { href: "/integrations/xero", label: "Xero automation", note: "Invoices out faster and followed up" },
        ],
      },
    ],
    faq: [
      [
        "Can an AI receptionist handle urgent electrical calls?",
        "It can recognise them and pass them on fast. You set what counts as urgent and approve what the assistant says, including when to tell a caller to ring 000. Those calls go to the on-call electrician straight away, and the assistant never gives technical advice.",
      ],
      [
        "What does an electrician answering service cost?",
        "A staffed answering service such as OfficeHQ lists plans from A$35 a month plus GST. Text-back apps for tradies are listed at about A$39 to A$49 a month. With us, a set-up connected to your job software starts at A$3,500, with support from A$490 a month plus call and AI usage.",
      ],
      [
        "Can it submit my compliance certificates?",
        "No. It can remind the electrician who did the work and pass the job details along, but the test results and the certificate stay with the licensed electrician. In NSW some job software already submits CCEWs through eCert, and the electrician remains responsible for each one.",
      ],
      [
        "Does it work with Tradify or Fergus?",
        "Fergus lists Zapier in its marketplace, so enquiries can reach Fergus that way. Tradify syncs with Xero, but we found no Zapier app, so we check its options case by case before quoting. ServiceM8, simPRO and AroFlo all have published connectors.",
      ],
      [
        "Will customers know it's AI?",
        "Yes. Our assistants say they are automated in the first sentence of every call, and callers can ask for a person or leave a message. If calls are recorded, the recording is announced at the start, because in some states, including WA, recording a private conversation generally needs every party's consent.",
      ],
    ],
    sources: [
      { label: "NSW Government: when to submit a Certificate of Compliance for Electrical Work (CCEW)", url: "https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/electricians/electrical-standards-rules-and-notes/when-to-submit-a-certificate-of-compliance-for-electrical-work-ccew", date: "Updated 2 September 2026, viewed 1 December 2026" },
      { label: "NSW Government: using work management software integrated with BCNSW eCert", url: "https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/electricians/bcnsw-ecert-user-guide-for-electricians/using-work-management-software-integrated-bcnsw-ecert", date: "Updated 29 June 2026, viewed 1 December 2026" },
      { label: "Invoca: home services lead conversion benchmarks (US data)", url: "https://invoca.com/reports/the-invoca-home-services-lead-conversion-benchmarks-report-2026", date: "July 2026" },
      { label: "ServiceTitan: Australian tradies market report", url: "https://www.servicetitan.com/blog/australian-tradies-market-report-2025", date: "June 2025" },
      { label: "Zapier: simPRO integrations", url: "https://zapier.com/apps/simpro/integrations", date: "Viewed 1 December 2026" },
      { label: "Zapier: AroFlo HMAC integrations", url: "https://zapier.com/apps/aroflo-hmac/integrations", date: "Viewed 1 December 2026" },
      { label: "Fergus marketplace: Zapier", url: "https://fergus.com/marketplace/zapier/", date: "Viewed 1 December 2026" },
      { label: "Xero App Store Australia: Tradify", url: "https://apps.xero.com/au/app/tradify", date: "Viewed 1 December 2026" },
      { label: "OfficeHQ: pricing", url: "https://www.officehq.com.au/pricing", date: "Viewed 1 December 2026" },
      { label: "GetApp Australia: Tradie Texts listing", url: "https://www.getapp.com.au/software/2111133/tradie-texts", date: "Checked 30 November 2026" },
      { label: "Surveillance Devices Act 1998 (WA)", url: "https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_45890.htm/$FILE/Surveillance%20Devices%20Act%201998%20-%20%5B02-g0-00%5D.html", date: "Current version" },
    ],
    related: [
      { href: "/work/hvac-enquiry-response-system", label: "Air conditioning case study" },
      { href: "/solutions/ai-receptionist", label: "AI receptionist set-up" },
      { href: "/tools/missed-call-calculator", label: "Missed-call calculator" },
      { href: "/integrations/xero", label: "Xero automation" },
      { href: "/blog/missed-call-text-back-systems-home-services", label: "Missed-call text-back for trades" },
    ],
    checked: "1 December 2026",
  },
  {
    kind: "industry",
    slug: "builders",
    path: "/industries/builders",
    name: "Builders and renovators",
    summary: "One intake for every enquiry, site visits booked with the brief attached, quotes followed up on schedule and won jobs handed over without retyping.",
    title: "AI for builders and renovators",
    description: "How builders and renovators use AI and automation to answer enquiries fast, book site visits, follow up quotes and hand won jobs over without retyping.",
    kicker: "Industry · Builders and renovators",
    h1: "AI and automation for builders and renovators",
    lead: "Most work is lost between the first call and the signed contract. We build the system that keeps every enquiry moving from site visit to quote to follow-up to handover.",
    answer: [
      "For a building or renovation business, the gains are usually in the slow middle of the sale: replying to enquiries quickly, booking site visits with the brief attached, following up every quote on schedule and carrying the client's details into the job once it is won. AI helps by reading enquiries and sorting them. The rest is careful automation.",
      "Slow replies cost builders real work. In a survey commissioned by OpenAI of more than 1,000 Australian small and medium business owners, published 6 September 2026, 45% of construction respondents said they had lost potential work because of slow response times. We built a CRM for a construction business around exactly this gap.",
    ],
    sections: [
      {
        type: "workflows",
        heading: "From enquiry to handover",
        intro: "These are the stages we built for our construction client. Each one lists what it needs before a job moves on.",
        items: [
          {
            title: "One intake for every channel",
            copy: "Website forms, the shared inbox and logged phone calls create or update one contact and one opportunity, with duplicate checks. The client gets an acknowledgement that says when to expect a call.",
            flow: ["Form, email or call", "Duplicate check", "Contact and opportunity", "Acknowledgement sent"],
          },
          {
            title: "Site visits with the brief attached",
            copy: "Booking a site visit attaches the address, access notes and the client's brief to the calendar event and sets the follow-up date, so whoever goes to site knows what was asked.",
            flow: ["Visit booked", "Brief and access notes attached", "Follow-up date set", "Visit done"],
          },
          {
            title: "Quotes that do not go quiet",
            copy: "A sent quote starts follow-up reminders at agreed intervals. Nothing goes quiet unless someone decides to let it, and the reason is recorded when a job is lost.",
            flow: ["Quote sent", "Reminder at set days", "Client replies", "Won or lost with reason"],
          },
          {
            title: "Won job handed over cleanly",
            copy: "Marking a job won carries the client, the site and the accepted quote into the job set-up from the same record, instead of typing it again.",
            flow: ["Marked won", "Client and site carried", "Accepted quote attached", "Job set up"],
          },
        ],
      },
      {
        type: "prose",
        heading: "Why speed matters more than features",
        paragraphs: [
          "Builders often say the problem is not a shortage of enquiries but the time to deal with them. Calls arrive while you are on site, emails wait until the evening, and the client who rang three builders signs with the first one who turned up. The 45% figure from the OpenAI-commissioned survey is self-reported, so treat it as a sign of how common the problem is rather than a measure of your losses.",
          "A fast acknowledgement does not need to be clever. It needs to arrive within minutes, say who will call and when, and be true. AI earns its place where enquiries are messy: reading a long email about a kitchen and a deck, working out that it is two jobs, and putting the right details in the right fields for a person to check.",
          "Our [construction CRM case study](/work/construction-crm) shows the full build. The client moved from notes, personal calendars and quote spreadsheets to one pipeline. The client has not shared figures, so we describe what changed rather than quote results.",
        ],
      },
      {
        type: "table",
        heading: "Choosing where to start",
        intro: "Most builders should start with the step where work is lost most often. A first build of one or two systems starts at A$3,500.",
        columns: ["If this sounds familiar", "Start with", "What a person still does"],
        rows: [
          ["Enquiries sit in voicemail and the inbox for days", "One intake with an instant acknowledgement", "Calls the client back and decides whether to quote"],
          ["Site visits clash or the brief gets lost", "Site visit booking with the brief attached", "Runs the visit and measures up"],
          ["Quotes go out and nobody chases them", "Quote follow-up reminders", "Has the follow-up conversation and adjusts the price"],
          ["Details are typed again when a job is won", "Won-job handover into the job set-up", "Checks the scope and start date"],
          ["Nobody knows what is in the pipeline", "A pipeline view by stage and value", "Decides where to spend time each week"],
        ],
      },
      {
        type: "list",
        heading: "What we would not automate",
        items: [
          "Pricing. AI can gather plans, photos and measurements so the quote is faster to write, but the estimator sets the price.",
          "Variations and disputes. Changes to scope and cost go through a person and your contract process.",
          "Anything a licensed builder signs off. Compliance, inspections and certificates stay with the people responsible for them.",
          "Messages that promise start dates. Automated messages say when you will be in touch, not when work begins.",
        ],
      },
      {
        type: "links",
        heading: "Proof and next steps",
        links: [
          { href: "/work/construction-crm", label: "Case study: construction CRM to job handover", note: "Real client build. Results not shared by the client" },
          { href: "/solutions/crm-automation", label: "CRM automation", note: "How we build and connect CRMs" },
          { href: "/ai-operations-audit", label: "AI Operations Audit", note: "A$1,000 to find the first workflow worth fixing" },
          { href: "/pricing", label: "Pricing", note: "What each stage includes" },
        ],
      },
    ],
    faq: [
      [
        "How fast should I respond to a new lead?",
        "As fast as you can do it honestly. An acknowledgement within minutes that says who will call and when holds most clients while you finish the job you are on. In the OpenAI-commissioned survey, 45% of Australian construction respondents said slow responses had cost them work.",
      ],
      [
        "Can it handle website enquiries as well as calls?",
        "Yes. Website forms, emails and logged calls all feed the same intake, so each enquiry is one record with one next step. Missed calls can also get a text back, though SMS cannot reach landlines or withheld numbers.",
      ],
      [
        "Can AI write quotes from photos?",
        "Not reliably enough to send. It can sort photos, plans and notes into the quote record so the estimator starts with everything in one place. The price and the scope stay with a person.",
      ],
      [
        "How long does an AI automation project take?",
        "A single workflow such as intake and quote follow-up usually takes about 2 to 6 weeks to build and test. A full CRM from enquiry to handover takes longer, and the main variable is how quickly your team can test with real jobs.",
      ],
      [
        "Who owns the workflows or IP when the project ends?",
        "We favour client-owned accounts, so the CRM, the automations and the data sit in your business's accounts. Your agreement sets out access, ownership and documentation before the build starts.",
      ],
    ],
    sources: [
      { label: "Dynamic Business: CommBank and OpenAI are betting AI can fix the tradie admin problem (OpenAI-commissioned survey of more than 1,000 Australian SMB owners)", url: "https://dynamicbusiness.com/news/commbank-and-openai-are-betting-ai-can-fix-the-tradie-admin-problem", date: "6 September 2026" },
    ],
    related: [
      { href: "/work/construction-crm", label: "Construction CRM case study" },
      { href: "/solutions/crm-automation", label: "CRM automation" },
      { href: "/ai-operations-audit", label: "AI Operations Audit" },
      { href: "/blog/speed-to-lead-2026-service-businesses", label: "Why slow replies lose jobs" },
    ],
    checked: "30 November 2026",
  },
  {
    kind: "industry",
    slug: "clinics",
    path: "/industries/clinics",
    name: "Clinics and allied health",
    summary: "Calls tracked, a daily call list for the front desk, recalls and no-show follow-ups on schedule, set up with health privacy in mind.",
    title: "AI for clinics and allied health",
    description: "How physio, allied health, dental and aesthetic clinics use AI for calls, recalls, no-shows and follow-ups, with the privacy rules that apply.",
    kicker: "Industry · Clinics and allied health",
    h1: "AI and automation for clinics and allied health",
    lead: "The front desk answers the phone, books, recalls and chases. We set up systems that track every call, tell the team who to call next and keep follow-ups from slipping.",
    answer: [
      "For a physio, allied health, dental or aesthetic clinic, the useful automation is usually around the phone and the diary: logging every call against the right person, giving the front desk a daily call list, following up missed calls and no-shows, and sending recalls to patients who agreed to receive them. AI helps by sorting enquiries and drafting messages. Clinical questions always go to a clinician.",
      "Health information carries extra rules. The OAIC says the Privacy Act covers any business that provides a health service, regardless of turnover, so the small business exemption does not help a clinic. We build with that in mind, and we built a call-tracking CRM for a clinic that you can read about below.",
    ],
    sections: [
      {
        type: "cards",
        heading: "Where the front desk gets stretched",
        items: [
          { title: "Calls during sessions", copy: "The phone rings while the front desk is checking someone in or taking payment. Callers who reach voicemail often do not leave a message." },
          { title: "Callbacks kept in memory", copy: "Who rang, what they wanted and who still needs a call often sits on sticky notes. When the regular receptionist is away, it is lost." },
          { title: "Recalls nobody has time for", copy: "Patients due for a review or a check-up are not contacted because the list is long and the day is full." },
          { title: "No-shows with no follow-up", copy: "A missed appointment is a gap in the diary and often a patient who quietly stops coming. Following up takes time nobody has." },
        ],
      },
      {
        type: "workflows",
        heading: "What we build",
        intro: "Each of these can start on its own. Call tracking and a daily call list is the lowest-risk first step.",
        items: [
          {
            title: "Call tracking and a daily call list",
            copy: "Every inbound and outbound call is logged against the person with the outcome and notes. Each morning the front desk gets a list in priority order: new enquiries, callbacks and follow-ups due.",
            flow: ["Call in or out", "Logged to the person", "Outcome recorded", "On tomorrow's list"],
          },
          {
            title: "Missed-call follow-up",
            copy: "A missed call from a mobile gets an SMS saying the clinic will call back, and the caller goes onto the call list. Callers who say it is urgent are told to use the appropriate emergency or after-hours service instead of waiting.",
            flow: ["Missed call", "SMS acknowledgement", "Added to call list", "Front desk calls back"],
          },
          {
            title: "Recalls for patients who agreed",
            copy: "Patients due for review get a reminder with a booking link, only if they agreed to receive them. Replies and bookings update the record so nobody is reminded twice.",
            flow: ["Recall due", "Consent checked", "Reminder sent", "Booked or followed up"],
          },
          {
            title: "No-show follow-up",
            copy: "A missed appointment triggers a polite message and a task on the call list. The clinician decides whether a patient needs a personal call.",
            flow: ["No-show recorded", "Message sent", "Task on call list", "Clinician decides next step"],
          },
        ],
      },
      {
        type: "prose",
        heading: "Health information and the Privacy Act",
        paragraphs: [
          "Most small businesses with an annual turnover of A$3 million or less are exempt from the Privacy Act. Health service providers are not. The [OAIC's small business guidance](https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business) says that regardless of turnover, the Privacy Act covers any business that is a health service provider. If your clinic holds health information, plan as if the Australian Privacy Principles apply.",
          "That changes how we build. We keep clinical notes out of automations unless they are needed. We tell you where each tool stores and processes data, including any overseas provider, because sending personal information offshore brings APP 8 into play. We follow the OAIC's guidance on commercially available AI products, which warns against putting personal information into public AI tools. And we keep a person checking anything that goes to a patient about their care.",
          "New transparency rules for automated decisions start on 10 December 2026, and the OAIC has published [guidance on AI and automated decision-making](https://www.oaic.gov.au/news/media-centre/new-resources-on-transparency-for-use-of-ai-and-automated-decision-making). We are not lawyers. Get advice for your clinic, especially before recording calls or using AI to sort patient messages.",
        ],
      },
      {
        type: "prose",
        heading: "Practice software we connect",
        paragraphs: [
          "Cliniko has a verified app on Make, maintained by a Make partner, that covers patient profiles, appointments and invoices. That lets us create patients from online forms, sync bookings and send reminders without a custom connection. Nookal publishes an API for connecting to your account and retrieving data for synchronisation and reporting, so we check what your workflow needs against it before quoting.",
          "Both products have their own reminder and online booking features. If those already do what you need, use them. The audit checks what is built in before we suggest a build, and we would rather tell you to switch on a setting than charge you to rebuild it.",
        ],
      },
      {
        type: "list",
        heading: "What stays with a person",
        items: [
          "Clinical questions, symptoms and anything that sounds urgent. The system directs these to a clinician or to emergency services, and never gives advice.",
          "Decisions about a patient's care, including whether to chase a patient who has stopped attending.",
          "Complaints, billing disputes and anything involving a health fund or third-party payer.",
          "The final wording of any new template that goes to patients. A person approves it before it is used.",
        ],
      },
      {
        type: "links",
        heading: "Proof and next steps",
        links: [
          { href: "/work/clinic-call-tracking-crm", label: "Case study: clinic call-tracking CRM", note: "Real client build. Results not shared by the client" },
          { href: "/blog/privacy-act-automated-decisions-small-business", label: "Automated decisions and the Privacy Act", note: "A small business checklist" },
          { href: "/solutions/ai-receptionist", label: "AI receptionist set-up", note: "Call answering and missed-call text-back" },
          { href: "/pricing", label: "Pricing", note: "Audit, build and support in AUD" },
        ],
      },
    ],
    faq: [
      [
        "Does the Privacy Act apply to my small business?",
        "If you provide a health service and hold health information, yes, whatever your turnover. The OAIC says the Act covers any business that is a health service provider. Get advice on what that means for your clinic.",
      ],
      [
        "Where is my call data stored?",
        "It depends on the tools. Phone, AI and automation providers often process data overseas. We list where each one stores and processes data before the build, so you can decide and describe it accurately in your privacy policy.",
      ],
      [
        "Is ChatGPT or Claude safe for client data?",
        "Not through a personal chat account. The OAIC advises against putting personal information into publicly available AI tools. Business accounts and API access have different data terms, and we choose and document them with you before any patient data goes near them.",
      ],
      [
        "Will customers know it's AI?",
        "Yes. Any automated message or call says it is automated. Patients are told how to reach a person, and anything clinical goes to a clinician.",
      ],
      [
        "Which AI receptionists integrate with Cliniko?",
        "We do not push a particular product. Ask any vendor whether it reads and writes appointments in Cliniko directly, what a person sees when it cannot help, and where it stores call data. We check those answers against your call volume, and sometimes a call list and text-back is the better first step.",
      ],
    ],
    sources: [
      { label: "OAIC: small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business", date: "Checked 30 November 2026" },
      { label: "OAIC: guidance on privacy and the use of commercially available AI products", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products", date: "Checked 30 November 2026" },
      { label: "OAIC: new resources on transparency for use of AI and automated decision-making", url: "https://www.oaic.gov.au/news/media-centre/new-resources-on-transparency-for-use-of-ai-and-automated-decision-making", date: "2026" },
      { label: "Make: Cliniko integration", url: "https://www.make.com/en/integrations/cliniko", date: "Checked 30 November 2026" },
      { label: "Nookal: integrations and API", url: "https://nookal.com/integrations", date: "Checked 30 November 2026" },
    ],
    related: [
      { href: "/work/clinic-call-tracking-crm", label: "Clinic call-tracking CRM case study" },
      { href: "/blog/privacy-act-automated-decisions-small-business", label: "Automated decisions and the Privacy Act" },
      { href: "/solutions/ai-receptionist", label: "AI receptionist set-up" },
      { href: "/ai-operations-audit", label: "AI Operations Audit" },
    ],
    checked: "30 November 2026",
  },
];
