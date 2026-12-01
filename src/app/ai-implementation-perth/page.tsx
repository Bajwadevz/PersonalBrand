import Link from "next/link";
import CallbackForm from "@/components/CallbackForm";
import CaseStudyCards from "@/components/CaseStudyCards";
import { agencyMeta, DetailPage, type Detail } from "@/components/Agency";
import CityClock from "@/components/pages/city/CityClock";
import { CitySources, CityTable, OtherCities, type CitySource } from "@/components/pages/city/CityParts";
import "./perth.css";

const detail: Detail = {
  "path": "/ai-implementation-perth",
  "title": "AI Automation & Consulting: Perth AI Consultant",
  "description": "Remote AI automation and AI consulting for Perth and WA small businesses, with a consultant on Perth time (AWST). A$1,000 audit, builds from A$3,500.",
  "label": "Perth & Western Australia",
  "heading": "AI automation and consulting for Perth businesses, delivered remotely.",
  "lead": "We help Perth and Western Australian teams automate handoffs between their inbox, CRM, job management and accounts tools. Discovery, workflow reviews and handover happen remotely, with appointments arranged in Perth time.",
  "sections": [
    [
      "Follow a job from enquiry to accounts",
      "For a Perth field-service business, a quote request may start in email, move into a job-management tool and finish in Xero or MYOB. We trace where staff re-enter the same details and where finance still needs to review an action."
    ],
    [
      "Check the systems before committing",
      "An audit checks the integration options available on your specific plans, whether you use HubSpot, accounting software or a job board. An approved change to a CRM and a payment authorisation need different controls."
    ],
    [
      "Start with one workflow",
      "The free discovery call establishes fit. A paid A$1,000 audit produces a written plan and a separately scoped implementation proposal if the opportunity is worthwhile."
    ]
  ],
  "links": [
    ["Case study: construction CRM", "/work/construction-crm"], ["Case study: HVAC enquiry response", "/work/hvac-enquiry-response-system"], ["Case study: clinic call-tracking CRM", "/work/clinic-call-tracking-crm"], 
    ["AI help for WA small businesses", "/blog/ai-for-wa-small-businesses"],
    ["Client case studies", "/work"],
    ["Compare Australian implementation costs", "/blog/ai-implementation-cost-australia"],
    ["See how to match quotes to CRM records", "/blog/reduce-manual-crm-updates"],
    ["AI implementation", "/ai-implementation"],
    ["AI Operations Audit", "/ai-operations-audit"]
  ]
};

export const metadata = agencyMeta(detail.path, detail.title, detail.description);

const stacks = [
  ["Accounts", ["Xero", "MYOB"], "Draft invoices, sales orders and reconciliation prompts, with finance approving anything that moves money."],
  ["CRM", ["HubSpot"], "Enquiries, deals and follow-ups logged automatically, so the pipeline matches what actually happened."],
  ["Trades & field service", ["ServiceM8", "simPRO", "Tradify"], "Approved quotes become draft jobs, and completed jobs flow to accounts without retyping."],
] as const;

const examples = [
  ["Trades business", "Quote approved in email → draft job in ServiceM8 → draft invoice in Xero once the job is marked complete. The office coordinator reviews any job with an unclear site address."],
  ["Professional services firm", "Website enquiry → HubSpot contact and deal → follow-up email drafted for a partner to approve before it is sent."],
  ["Regional supplier", "Orders arriving by email → draft sales order in MYOB → exception list each morning for orders that don’t match a known customer or product."],
] as const;

const firstJobs = [
  ["Missed calls and enquiries for trades", "A tradie on a roof or under a house can’t answer the phone. Missed calls, website forms and messages each get an immediate SMS or email acknowledgement, urgent breakdowns are separated from routine quotes, and the office works from one queue instead of voicemail and three inboxes. If a simple missed-call text-back app covers what you need, it is cheaper, and we will tell you so."],
  ["Quote to invoice", "An accepted quote becomes a draft job in ServiceM8, simPRO or Tradify, and a completed job becomes a draft invoice in Xero or MYOB. Nobody types the customer, site address or line items twice, and accounts still approves every invoice before it goes out."],
  ["Job scheduling", "Booking requests arrive with the address, job type and photos attached, so the office isn’t ringing back for details. Simple rules suggest a slot by job type and area, and a person confirms it in the job tool. For a team covering both the northern and southern suburbs, grouping bookings by area is often the first rule worth adding."],
  ["CRM follow-up", "Every enquiry gets a contact, an owner and a dated next step in HubSpot or the CRM you already use. Quotes are followed up at set intervals, the reminders stop when the customer accepts or declines, and the owner can see the pipeline without rebuilding a spreadsheet each Friday."],
] as const;

const prices = [
  ["Free", "20-minute call", "We talk through one process, the systems involved and whether a paid audit makes sense. Booked on Perth time."],
  ["A$1,000", "AI Operations Audit", "A fixed price for workflow maps, a feasibility check against your systems, a costed first build and a 30, 60 and 90-day plan. We aim to finish within five business days once payment, intake and access are complete, and the plan is yours to use with or without us."],
  ["From A$3,500", "Implementation", "One workflow across one or two systems, tested and running in accounts you own, with documentation and a handover session. A build usually takes about 2 to 6 weeks, mostly depending on how quickly your team can test with real examples."],
  ["From A$490 a month", "Support (optional)", "Monitoring after handover, fixes when a connected tool changes, replaying failed tasks and small adjustments. New workflows are quoted separately."],
] as const;

const faq = [
  ["Are you based in Perth, and do you work on Perth time?", "We work remotely on Perth time (AWST). There is no Perth office, no local team and no on-site visits. Discovery, workflow reviews, testing and handover happen over video calls and screen shares, and we record handovers and write up process maps for staff who can’t join live."],
  ["Which tools do you work with?", "Most projects connect some mix of HubSpot, Xero, MYOB, ServiceM8, simPRO and Tradify, plus email, website forms, phone and SMS. The workflows usually run on an automation platform such as Make, n8n or Zapier. Integration options depend on your subscription plans, so the audit checks what your accounts actually allow before anything is quoted."],
  ["How much does AI automation cost for a Perth business?", "The same as anywhere else in Australia. The first call is free, the audit is a fixed A$1,000, a build starts at A$3,500 for one workflow across one or two systems, and support starts at A$490 a month. You also pay software and usage costs directly to each vendor, which for one text-based workflow is often under A$100 a month."],
  ["Are there WA grants that can pay for this?", "Not open ones as at 30 November 2026. The SBDC Small Business Growth Grants are closed with no new round listed, and the Local Capability Fund is under review. The SBDC still offers free business advice. Our guide to AI help for WA small businesses lists what is available and what to check before relying on a grant."],
  ["Can an AI receptionist record calls in WA?", "WA’s Surveillance Devices Act 1998 generally requires the consent of everyone in a private conversation before it is recorded, with narrow exceptions, and federal law also applies to phone calls. Any system we build tells callers at the start that the call is recorded and that they are speaking with an automated assistant. Our state-by-state guide to AI call recording laws covers the detail. We are not lawyers, so get advice for your situation."],
  ["What happens after handover?", "You own the accounts, logins and workflows. Handover includes written documentation and a recorded session showing your team how the system works and what to do when something fails. Optional support from A$490 a month covers monitoring and fixes. Without it you keep everything and can maintain it yourself or with another provider."],
] as const;

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `https://bajwaa.dev${detail.path}#perth-faq`,
  url: `https://bajwaa.dev${detail.path}`,
  mainEntity: faq.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
};

const waIndustries = [
  ["Construction", "17.3%"],
  ["Professional, scientific and technical services", "12.67%"],
  ["Rental, hiring and real estate services", "11.31%"],
  ["Transport, postal and warehousing", "11.02%"],
  ["Agriculture, forestry and fishing", "5.97%"],
];

const sources: CitySource[] = [
  { publisher: "Small Business Development Corporation (WA)", title: "Small business in WA", date: "statistics at 30 June 2025, viewed 1 December 2026", href: "https://www.smallbusiness.wa.gov.au/about/small-business-landscape" },
  { publisher: "Australian Small Business and Family Enterprise Ombudsman", title: "Location of Australia’s small businesses by state and territory", date: "February 2024 (data at 30 June 2023)", href: "https://www.asbfeo.gov.au/sites/default/files/2024-03/Location%20of%20Australia%E2%80%99s%20small%20businesses%20by%20state%20and%20territory.pdf" },
  { publisher: "bajwaa.dev", title: "Google Ads monthly search volume for searches made from inside Perth, and Google Trends interest by state", date: "collected 1 December 2026", note: "Pulled through third-party keyword tools. Search volume shows interest, not the number of customers a vendor has." },
];

const honest = [
  "No Perth office or shopfront: every stage runs remotely",
  "Calls booked in Perth hours (AWST)",
  "Written process maps and recorded handovers for staff who can’t join",
  "Built in accounts your business owns",
];

export default function Page() {
  return (
    <DetailPage
      detail={detail}
      visual={<CityClock
        zone="Australia/Perth"
        city="Perth"
        compareZone="Australia/Sydney"
        compareShort="Syd / Melb"
        compareName="Sydney and Melbourne"
        fallback={{ label: "AWST (UTC+8)", day: "No daylight saving in WA, all year.", caption: "Sydney and Melbourne are 2 hours ahead of Perth (3 during eastern daylight saving)." }}
        closing="We book Perth calls in Perth hours."
      />}
      after={<>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
        <section className="agency-wrap agency-section" aria-labelledby="perth-faq">
          <p className="kicker">Perth AI automation FAQs</p>
          <h2 id="perth-faq" data-reveal>Questions Perth owners ask before a call.</h2>
          <div className="agency-faq">
            {faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
          <p className="perth-note">
            More detail: <Link href="/blog/ai-for-wa-small-businesses">free AI help and grants for WA small businesses</Link> and <Link href="/blog/ai-call-recording-laws-australia">AI call recording laws in Australia, state by state</Link>.
          </p>
          <OtherCities current={detail.path} />
        </section>
        <CitySources id="perth-sources" items={sources} />
        <div className="agency-wrap callback-wrap">
          <CallbackForm placement="perth" />
        </div>
      </>}
    >
      <section className="agency-wrap agency-section" aria-labelledby="perth-answer">
        <p className="kicker">AI automation and consulting in Perth</p>
        <h2 id="perth-answer" data-reveal>What we do for Perth and WA businesses.</h2>
        <p className="section-lead">bajwaa.dev is an AI automation and consulting practice that works with Perth and WA small businesses remotely, on Perth time (AWST). We find the admin your team repeats every week, such as chasing missed calls, retyping quotes into invoices and updating the CRM by hand, then connect the tools you already use so that work happens on its own, with a person approving anything that matters. A free 20-minute call tells you whether it is worth doing, the A$1,000 audit gives you a written plan, and builds start from A$3,500.</p>
        <p className="section-lead">If you are looking for an AI consultant in Perth who will walk your site or sit in your office, we are not that, and a local provider will suit you better. If you want the work done properly over video calls, booked in WA business hours and built in accounts you own, read on.</p>
      </section>

      <section className="agency-wrap agency-section perth-honest" aria-labelledby="perth-honest">
        <div>
          <p className="kicker">Straight answer</p>
          <h2 id="perth-honest" data-reveal>No Perth office. Perth hours.</h2>
          <p className="section-lead">You won’t find a local address here. What you get instead is a remote process built around WA time, so a Perth team never has to work to Sydney’s clock.</p>
        </div>
        <ul className="perth-honest-list">
          {honest.map((item, i) => <li key={item} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>{item}</li>)}
        </ul>
      </section>

      <section className="perth-stacks-band" aria-labelledby="perth-mix">
        <div className="agency-wrap agency-section">
          <p className="kicker">Perth’s business mix</p>
          <h2 id="perth-mix" data-reveal>Who runs a small business in Perth.</h2>
          <p className="section-lead">Western Australia had 257,933 small businesses at 30 June 2025, and 78.1% of them were in the Perth metro area, according to the Small Business Development Corporation. Construction is the largest group, followed by professional services and real estate.</p>
          <p className="section-lead">Most are sole traders or very small. At 30 June 2023 Greater Perth had 18,303 small businesses employing 5 to 19 people and another 5,226 businesses employing 20 to 99, the range we work with. The areas with the most small businesses were Perth City (25,532), Stirling (21,176, including Osborne Park), Wanneroo (14,468), Joondalup (12,506) and Swan (11,875, including Malaga). From inside Perth each month there are about 2,400 searches for ServiceM8, 2,400 for Cliniko, 1,000 for simPRO and 590 for AroFlo, and Google Trends shows simPRO with a larger share of interest in WA than in NSW. Search volume shows interest, not how many businesses use a tool.</p>
          <CityTable
            label="Western Australia’s top five small business industries, 30 June 2025"
            columns={["Industry", "Share of WA small businesses"]}
            rows={waIndustries}
          />
        </div>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="perth-first">
        <p className="kicker">Where to start</p>
        <h2 id="perth-first" data-reveal>What Perth and WA businesses automate first.</h2>
        <p className="section-lead">Most first projects are one of these four. The cost of doing them by hand is easy to see, and the tools involved usually have the connections we need.</p>
        <ul className="deliverable-grid">
          {firstJobs.map(([title, copy], i) => (
            <li key={title} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
              <span className="perth-tag" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="perth-stacks-band" aria-labelledby="perth-stacks">
        <div className="agency-wrap agency-section">
          <p className="kicker">Common WA stacks</p>
          <h2 id="perth-stacks" data-reveal>We connect the tools you already pay for.</h2>
          <div className="perth-stacks">
            {stacks.map(([group, tools, copy], i) => (
              <div key={group} className="perth-stack glass" data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                <h3>{group}</h3>
                <ul>{tools.map(t => <li key={t}>{t}</li>)}</ul>
                <p>{copy}</p>
              </div>
            ))}
          </div>
          <p className="perth-note">Integration options vary by plan. The audit confirms what your specific accounts support before anything is scoped. Tool names are listed for clarity, not to imply a partnership.</p>
        </div>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="perth-examples">
        <p className="kicker">What it could look like</p>
        <h2 id="perth-examples" data-reveal>Three WA workflows, start to finish.</h2>
        <ol className="perth-examples">
          {examples.map(([title, copy], i) => (
            <li key={title} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
              <span className="perth-tag">Illustrative example</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
        <p className="perth-note">These examples are illustrative, not client results. Real numbers come from measuring your own process during the audit.</p>

        <Link href="/blog/ai-for-wa-small-businesses" className="perth-guide glass" data-reveal>
          <span className="kicker">Guide · Perth &amp; WA</span>
          <span className="perth-guide-title">AI for Perth and WA small businesses: free help, grants and when to hire support</span>
          <span className="perth-guide-arrow" aria-hidden="true">→</span>
        </Link>
      </section>

      <section className="perth-stacks-band" aria-labelledby="perth-pricing">
        <div className="agency-wrap agency-section">
          <p className="kicker">Pricing in AUD</p>
          <h2 id="perth-pricing" data-reveal>Pricing in AUD, the same as anywhere in Australia.</h2>
          <p className="section-lead">Perth clients pay the same prices as everyone else, and we confirm the total in writing before any work starts.</p>
          <ul className="deliverable-grid">
            {prices.map(([price, title, copy], i) => (
              <li key={title} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
                <span className="offer-price">{price}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ul>
          <p className="perth-note">Software and usage costs (an automation platform, AI model usage and, for phone work, numbers, SMS and call minutes) are billed to you directly by each vendor. For one text-based workflow that is often under A$100 a month. <Link href="/pricing">See the full pricing breakdown</Link>.</p>
        </div>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="perth-proof">
        <p className="kicker">Client work</p>
        <h2 id="perth-proof" data-reveal>Systems we have built for Australian service businesses.</h2>
        <p className="section-lead">An air conditioning business, a construction business and a clinic. The clients have not shared figures, so each card describes what the system does rather than a result.</p>
        <CaseStudyCards limit={3} />
      </section>
    </DetailPage>
  );
}
