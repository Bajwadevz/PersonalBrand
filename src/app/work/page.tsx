import Link from "next/link";
import type { ReactNode } from "react";
import { agencyMeta, Closing, KnowBest, PageHero, SecondaryLink, CallLink } from "@/components/Agency";
import FlowDiagram from "@/components/FlowDiagram";
import LoomEmbed from "@/components/LoomEmbed";
import WorkflowDemo from "@/components/WorkflowDemo";
import { CaseCard, FeaturedCase } from "@/components/pages/work/FeaturedCases";
import WorkFilter from "@/components/pages/work/WorkFilter";
import { caseStudies, exampleBuilds, exampleWorkflows, getCaseStudy, type CaseStudy } from "@/lib/case-studies";
import { areaHref, type AreaKey } from "@/lib/areas";
import "./work.css";

export const metadata = agencyMeta(
  "/work",
  "AI implementation case studies by business area",
  "Client case studies grouped by business area: enquiries, sales and CRM, customer calls, admin and reporting. Figures shown only where clients reported them.",
);

// The demo items on this page. The legend and the filter count both read this list.
// Round 2: the Small Business Sales OS block left /work; /work/small-business-sales-os stays live and in the sitemap.
const demos = ["an interactive demo", "a recorded walkthrough"] as const;

const legend = [
  ["Client work", `${caseStudies.length} case studies`, "Real builds for real clients. Client figures are shown only where the client reported them. Worked examples are labelled."],
  ["Demo", `${demos.length} builds`, `Runs on fictional data: ${demos.slice(0, -1).join(", ")} and ${demos[demos.length - 1]}.`],
  ["Example workflow", `${exampleWorkflows.length + exampleBuilds.length} patterns`, "Illustrative handoffs we automate often. Not client results."],
] as const;

function Legend() {
  return (
    <aside className="work-legend glass" aria-label="How to read this page">
      <p className="work-legend-title">How to read this page</p>
      <ul>
        {legend.map(([label, count, copy]) => (
          <li key={label}>
            <span className="work-tag">{label}</span>
            <strong>{count}</strong>
            <p>{copy}</p>
          </li>
        ))}
      </ul>
      <p className="work-legend-foot">Every item carries one of these labels, so you always know what’s real, what’s a demo and what’s illustrative.</p>
    </aside>
  );
}

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://bajwaa.dev" },
    { "@type": "ListItem", position: 2, name: "Work", item: "https://bajwaa.dev/work" },
  ],
};

const study = (slug: string) => getCaseStudy(slug) as CaseStudy;
const workflow = (title: string) => exampleWorkflows.find(w => w.title === title);

function ExampleWorkflow({ title, i }: { title: string; i: number }) {
  const w = workflow(title);
  if (!w) return null;
  return (
    <section className="work-example glass work-kind" data-kind="example" data-reveal aria-label={w.title}>
      <div className="work-example-copy">
        <span className="work-example-num" aria-hidden="true">{String(i).padStart(2, "0")}</span>
        <span className="work-tag">Example workflow · illustrative</span>
        <h3>{w.title}</h3>
        <p className="work-example-aud">{w.audience}</p>
        <p>{w.copy}</p>
      </div>
      <FlowDiagram steps={w.flow} label={`${w.title} example workflow`} />
    </section>
  );
}

// Round 2 spec 5.5: grouped by the part of the business the work fixed.
const groups: { id: string; area: AreaKey; title: string; lead: string; items: ReactNode }[] = [
  {
    id: "enquiries", area: "enquiries", title: "Enquiries and the front desk",
    lead: "Calls, forms and messages answered quickly and landing in one list.",
    items: <>
      <FeaturedCase study={study("hvac-enquiry-response-system")} className="work-kind" />
      <div className="work-kind work-loom glass" data-kind="demo" data-reveal>
        <span className="work-tag">Demo · recorded walkthrough</span>
        <h3>From enquiry to booking.</h3>
        <p>A recorded walkthrough of a lead-response and booking system built earlier.</p>
        <LoomEmbed onDemand />
      </div>
    </>,
  },
  {
    id: "sales", area: "quoting", title: "Quoting, sales and customer records",
    lead: "Quotes chased, leads researched and CRM records kept clean.",
    items: <div className="work-cases">
      {["construction-crm", "ai-lead-research-pipeline", "outbound-automation-crm-sync", "salesforce-crm-hygiene-agent"].map((slug, i) => <CaseCard key={slug} study={study(slug)} i={i} className="work-kind" />)}
    </div>,
  },
  {
    id: "calls", area: "customer-service", title: "Customer service and calls",
    lead: "Calls tracked, follow-ups owned and shared inboxes triaged.",
    items: <>
      <div className="work-cases"><CaseCard study={study("clinic-call-tracking-crm")} className="work-kind" /></div>
      <div className="work-examples"><ExampleWorkflow title="Shared inbox → CRM triage" i={1} /></div>
    </>,
  },
  {
    id: "admin", area: "invoicing", title: "Admin, invoicing and reporting",
    lead: "Jobs and invoices entered once, and the weekly report assembled for you.",
    items: <>
      <div className="work-examples">
        <ExampleWorkflow title="Approved quote → job → Xero" i={1} />
        <ExampleWorkflow title="Weekly report assembly" i={2} />
      </div>
      {exampleBuilds.length > 0 && <div className="work-examples-grid">
        {exampleBuilds.map((b, i) => (
          <Link key={b.slug} href={`/work/${b.slug}`} className="work-example-card glass work-kind" data-kind="example" data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
            <span className="work-tag">Example build · illustrative</span>
            <h3>{b.title}</h3>
            <p>{b.businessType.replace(/^Illustrative: /, "")}</p>
            <ul className="work-designed">{b.designedTo.slice(0, 3).map(d => <li key={d}>{d}</li>)}</ul>
            <span className="work-case-go">See the build <span aria-hidden="true">↗</span></span>
          </Link>
        ))}
      </div>}
    </>,
  },
];

export default function Work() {
  return (
    <article className="agency">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <PageHero
        kicker="Selected work"
        title="AI automation case studies and examples."
        lead="Client case studies grouped by the part of the business they fixed, a working demo you can run on fictional data, and example workflows. Each item is labelled as client work, demo or illustrative, and client figures appear only where the client reported them."
        actions={<><CallLink /><SecondaryLink href="#enquiries">Read the case studies</SecondaryLink></>}
        visual={<Legend />}
      />

      <div className="agency-wrap"><KnowBest /></div>

      <WorkFilter counts={{ client: caseStudies.length, demo: demos.length, example: exampleWorkflows.length + exampleBuilds.length }}>
        {groups.map(g => (
          <section key={g.id} className="agency-wrap agency-section work-area" id={g.id} aria-labelledby={`${g.id}-heading`}>
            <p className="kicker">Business area</p>
            <h2 id={`${g.id}-heading`} data-reveal>{g.title}</h2>
            <p className="section-lead" data-reveal>{g.lead} <Link className="underline underline-offset-4" href={areaHref(g.area)}>How we build this</Link>.</p>
            {g.items}
          </section>
        ))}

        <section className="blueprint-band work-kind" data-kind="demo" id="demo" aria-labelledby="demo-heading">
          <div className="agency-wrap agency-section">
            <p className="kicker">Interactive demo · fictional data</p>
            <h2 id="demo-heading" data-reveal>Run a workflow yourself.</h2>
            <p className="section-lead" data-reveal>Pick a scenario to see how a well-built workflow handles clean data, bad data, uncertainty and a failing integration.</p>
            <WorkflowDemo />
          </div>
        </section>
      </WorkFilter>
      <p className="agency-wrap work-remote">All client work was delivered remotely. Client names are not published. In Western Australia? See <Link className="underline underline-offset-4" href="/ai-implementation-perth">AI implementation for Perth and WA</Link>.</p>
      <Closing />
    </article>
  );
}
