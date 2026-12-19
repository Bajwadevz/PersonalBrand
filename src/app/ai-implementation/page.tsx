import Link from "next/link";
import { agencyMeta, DetailPage, type Detail } from "@/components/Agency";
import IntegrationMap from "@/components/pages/process/IntegrationMap";
import UseCaseTabs from "@/components/pages/process/UseCaseTabs";
import "./ai-implementation.css";

const detail: Detail = {
  "path": "/ai-implementation",
  "title": "AI consultant and implementation services",
  "description": "AI consultant and implementation for Australian businesses. Builds from A$3,500. We scope, build and test automations in the software you already use.",
  "label": "AI implementation",
  "heading": "AI consultant and implementation services for Australian businesses.",
  "lead": "We are an AI automation agency. We set up the system that answers every enquiry, chases every quote and types each job in once, inside your own software. Builds start at A$3,500 for one workflow across one or two systems, delivered remotely.",
  "sections": [
    [
      "Start with a handoff",
      "Pick one handoff, such as enquiry to booked job or job to invoice. We trace a real example with the person who does it, including where the information enters and where the final record belongs."
    ],
    [
      "Choose the simplest reliable method",
      "A rule can route a form by region. AI can help classify free-text requests. When the input is ambiguous, the workflow can pause and show the original request to a human reviewer."
    ],
    [
      "Hand over a working system",
      "Your team tests normal and unusual cases before launch. The handover covers permissions, monitoring and how to replay a failed task."
    ]
  ],
  "links": [
    ["Client case studies", "/work"],
    ["AI implementation for Perth and WA", "/ai-implementation-perth"],
    [
      "CRM & customer workflows",
      "/solutions/crm-automation"
    ],
    [
      "Admin & operations",
      "/solutions/business-process-automation"
    ],
    [
      "AI Operations Audit",
      "/ai-operations-audit"
    ]
  ]
};

export const metadata = agencyMeta(detail.path, detail.title, detail.description);

export default function Page() {
  return (
    <DetailPage
      detail={detail}
      visual={<IntegrationMap />}
      after={
        <>
          <section className="agency-wrap detail-list" aria-label="Where we work">
            <section data-reveal>
              <h2>AI consultant for businesses across Australia</h2>
              <p>All work is delivered remotely. See how we work with businesses in <Link href="/ai-implementation-perth">Perth</Link>, <Link href="/ai-implementation-sydney">Sydney</Link>, <Link href="/ai-implementation-melbourne">Melbourne</Link>, <Link href="/ai-implementation-brisbane">Brisbane</Link> and <Link href="/ai-implementation-adelaide">Adelaide</Link>.</p>
            </section>
            <section data-reveal>
              <h2>Software we connect, and what to read first</h2>
              <div>
                <p>Many builds sit on top of <Link href="/integrations/xero">Xero automation and integrations</Link> on the accounting side, with an automation platform such as <Link href="/integrations/n8n">n8n</Link> doing the joining in between.</p>
                <p>Comparing consultants? Read <Link href="/blog/how-to-choose-ai-automation-agency-australia">how to choose an AI automation agency</Link>. New to the terms? Read <Link href="/blog/what-is-agentic-ai-operators-explained">what agentic AI is</Link>.</p>
              </div>
            </section>
          </section>

          <section className="agency-wrap detail-list" aria-label="Price">
            <section data-reveal>
              <h2>What an AI implementation costs</h2>
              <p>Builds start at A$3,500 for one workflow across one or two systems, with a fixed quote agreed in writing before work starts. What changes the price, and the running costs you pay directly, are on the <Link href="/pricing">pricing page</Link>.</p>
            </section>
          </section>

        </>
      }
    >
      <section className="agency-wrap agency-section impl-build" aria-labelledby="impl-build-heading">
        <p className="kicker">What we build</p>
        <h2 id="impl-build-heading" data-reveal>Workflows that move information between the tools you already pay for.</h2>
        <p className="section-lead">Three common patterns: enquiry to CRM record, job to invoice, and supplier invoices to accounting. Each example is illustrative. Your flow is mapped from a real task before we quote.</p>
        <UseCaseTabs />
      </section>
    </DetailPage>
  );
}
