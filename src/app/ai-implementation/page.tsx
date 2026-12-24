import Link from "next/link";
import type { ReactNode } from "react";
import { agencyMeta, DetailPage, KnowBest, type Detail } from "@/components/Agency";
import AreaGrid from "@/components/brand/AreaGrid";
import IntegrationMap from "@/components/pages/process/IntegrationMap";
import UseCaseTabs from "@/components/pages/process/UseCaseTabs";
import { areaListSentence, areaOfferCatalog } from "@/lib/areas";
import { AUDIT_FIRST } from "@/lib/offers";
import { SITE_ORIGIN } from "@/lib/site-identity";
import "./ai-implementation.css";

const detail: Detail = {
  "path": "/ai-implementation",
  "title": "AI consultant and implementation services",
  "description": "AI implementation for Australian businesses with 5 to 50 staff: enquiries, quotes, bookings, invoices, reports and staff questions. Builds from A$3,500.",
  "label": "What we do",
  "heading": "AI consultant and implementation services for Australian businesses.",
  "lead": "bajwaa.dev implements AI in Australian businesses with 5 to 50 staff: enquiries and the front desk, quoting, bookings and jobs, invoicing and admin, customer records, reporting, internal knowledge and customer service. We build one workflow at a time in the software you already use. Builds start at A$3,500, delivered remotely.",
  "sections": [
    [
      "Start with a handoff",
      "Pick one task, such as enquiry to booked job, supplier bills into Xero or the weekly report. We trace a real example with the person who does it, including where the information enters and where the final record belongs."
    ],
    [
      "Choose the simplest reliable method",
      "A rule can route a form by region. AI can help classify free-text requests or draft a reply. When the input is ambiguous, the workflow can pause and show the original request to a human reviewer."
    ],
    [
      "Hand over a working system",
      "Your team tests normal and unusual cases before launch. The handover covers permissions, monitoring and how to replay a failed task."
    ]
  ],
  "links": []
};

// Visible FAQ, and the FAQPage schema built from the same strings (round 2 spec 5.2 and 7b).
const faq: [string, string, ReactNode?][] = [
  ["What parts of a business can you put AI into?", `We build AI into ${areaListSentence()}, one workflow at a time.`],
  ["Where do most clients start?", "With enquiry and quote follow-up, because a missed quote is the most expensive gap. The other areas on this page are quoted separately."],
  ["Do you only work with trades, clinics and builders?", "No. They are the businesses we know best, and most of our examples come from them. We work with Australian businesses with 5 to 50 staff that have a task worth automating."],
  ["How much does it cost?", "The first 20-minute call is free. Our core service, enquiry and quote follow-up, is A$3,500 fixed to set up, then A$490 a month if we keep running it. Other builds start at A$3,500 for one workflow. All prices are in AUD and fixed in writing first."],
  ["Do I need the audit first?", AUDIT_FIRST],
  ["Who builds it?", "Shahzaib Bajwa, the founder. You talk to him on the free call."],
  ["Do you work in my city?", "We work remotely across Australia, booked in your time zone. There are pages for Perth, Sydney, Melbourne, Brisbane and Adelaide.",
    <>We work remotely across Australia, booked in your time zone. There are pages for <Link href="/ai-implementation-perth">Perth</Link>, <Link href="/ai-implementation-sydney">Sydney</Link>, <Link href="/ai-implementation-melbourne">Melbourne</Link>, <Link href="/ai-implementation-brisbane">Brisbane</Link> and <Link href="/ai-implementation-adelaide">Adelaide</Link>.</>],
];
const faqSchema = {
  "@type": "FAQPage",
  "@id": `${SITE_ORIGIN}${detail.path}#faq`,
  url: `${SITE_ORIGIN}${detail.path}`,
  mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export const metadata = agencyMeta(detail.path, detail.title, detail.description);

export default function Page() {
  return (
    <DetailPage
      detail={detail}
      visual={<IntegrationMap />}
      schema={{ hasOfferCatalog: areaOfferCatalog() }}
      schemaMore={[faqSchema]}
      notReady="scorecard"
      after={
        <>
          <section className="agency-wrap agency-section impl-build" aria-labelledby="impl-build-heading">
            <p className="kicker">Patterns</p>
            <h2 id="impl-build-heading" data-reveal>Three common patterns.</h2>
            <p className="section-lead">Enquiry to CRM record, job to invoice, and supplier invoices to accounting. Each example is illustrative. Your flow is mapped from a real task before we quote.</p>
            <UseCaseTabs />
          </section>

          <section className="agency-wrap agency-section" aria-labelledby="faq">
            <p className="kicker">Questions</p>
            <h2 id="faq" data-reveal>Questions people ask about AI implementation.</h2>
            <div className="agency-faq">
              {faq.map(([q, a, rich]) => <details key={q} open><summary>{q}</summary><p>{rich ?? a}</p></details>)}
            </div>
            <p className="section-lead">See <Link className="underline underline-offset-4" href="/how-it-works">how it works</Link>, step by step, or read <Link className="underline underline-offset-4" href="/blog/how-to-choose-ai-automation-agency-australia">how to choose an AI automation agency</Link>.</p>
          </section>
        </>
      }
    >
      <section className="agency-wrap detail-list" aria-label="Where most clients start">
        <section data-reveal>
          <h2>Where most clients start</h2>
          <p>Enquiry and quote follow-up: every enquiry gets a reply and every quote gets followed up, set up for A$3,500 fixed and run for you for A$490 a month if you want it. <Link href="/how-it-works">See how it works</Link> or <Link href="/pricing">the price</Link>. The eight areas below are the other work we take on.</p>
        </section>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="areas-heading">
        <p className="kicker">Eight areas</p>
        <h2 id="areas-heading" data-reveal>What we implement, by part of the business.</h2>
        <p className="section-lead">Each card names the outcome, one example and where to read more. Examples are illustrative unless the card says client case study.</p>
        <AreaGrid demos />
        <KnowBest />
      </section>

      <section className="agency-wrap detail-list impl-scope" aria-label="How a build is scoped">
        <section data-reveal>
          <h2>One workflow in one business area.</h2>
          <div>
            <p>A build covers one workflow, such as enquiry to booked job or supplier bill to Xero, across one or two systems. Builds start at A$3,500 with a fixed quote in writing before work starts.</p>
            <ul>
              <li>A flow that crosses areas, such as enquiry to booked job, is still one workflow when it runs across one or two systems. It sits under the area where the problem starts.</li>
              <li>More than one workflow, or more than two systems, is quoted as more than one build, in writing.</li>
              <li>What changes the price, and the running costs you pay directly, are on the <Link href="/pricing">pricing page</Link>.</li>
            </ul>
          </div>
        </section>
      </section>
    </DetailPage>
  );
}
