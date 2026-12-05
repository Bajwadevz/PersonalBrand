import Image from "next/image";
import Link from "next/link";
import { agencyMeta, Closing, PageHero, SecondaryLink, CallLink } from "@/components/Agency";
import FlowDiagram from "@/components/FlowDiagram";
import LoomEmbed from "@/components/LoomEmbed";
import WorkflowDemo from "@/components/WorkflowDemo";
import FeaturedCases from "@/components/pages/work/FeaturedCases";
import WorkFilter from "@/components/pages/work/WorkFilter";
import { caseStudies, exampleBuilds, exampleWorkflows } from "@/lib/case-studies";
import "./work.css";

export const metadata = agencyMeta(
  "/work",
  "AI Implementation Case Studies & Examples",
  "Client case studies for Australian trades, clinics and service teams, a working demo you can run, and example workflows for the handoffs we automate most.",
);

// The demo sections below, in page order. The legend and the filter count both read this list.
const demos = ["an interactive demo", "a product build", "a recorded walkthrough"] as const;

const legend = [
  ["Client work", `${caseStudies.length} case studies`, "Real builds for real clients. Client figures are shown only where the client reported them. Worked examples are labelled."],
  ["Demo", `${demos.length} builds`, `Runs on fictional data: ${demos.slice(0, -1).join(", ")} and ${demos[demos.length - 1]}.`],
  ["Example workflow", `${exampleWorkflows.length} patterns`, "Illustrative handoffs we automate often. Not client results."],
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

export default function Work() {
  return (
    <article className="agency">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <PageHero
        kicker="Selected work"
        title="AI automation case studies and examples."
        lead="Client case studies, a working demo you can run, and example workflows for the handoffs we see most often in Australian businesses."
        actions={<><CallLink /><SecondaryLink href="#case-studies">Read the case studies</SecondaryLink></>}
        visual={<Legend />}
      />

      <WorkFilter counts={{ client: caseStudies.length, demo: demos.length, example: exampleWorkflows.length + exampleBuilds.length }}>
        <section className="agency-wrap agency-section ambient-zone work-kind" data-kind="client" id="case-studies" aria-labelledby="cases-heading">
          <p className="kicker">Case studies</p>
          <h2 id="cases-heading" data-reveal>Client work.</h2>
          <p className="section-lead" data-reveal>Each case study names the problem, what we built and what changed. Trade, construction and clinic work comes first, then B2B sales teams. Where a client has shared figures we show them as reported. Where they have not, we say so and show a worked example you can check. Client names are not published.</p>
          <p className="section-lead" data-reveal>All of it was delivered remotely. If you are in Western Australia, see <Link className="underline underline-offset-4" href="/ai-implementation-perth">AI implementation for Perth and WA</Link>.</p>
          <FeaturedCases />
        </section>

        {exampleBuilds.length > 0 && <section className="agency-wrap agency-section work-kind" data-kind="example" id="example-builds" aria-labelledby="builds-heading">
          <p className="kicker">Example builds · Perth &amp; WA businesses</p>
          <h2 id="builds-heading" data-reveal>Systems we design for common Perth businesses.</h2>
          <p className="section-lead" data-reveal>Illustrative builds, not client projects: how we would scope a system for two business types we see often in WA. No invented clients or results.</p>
          <div className="work-examples-grid">
            {exampleBuilds.map((b, i) => (
              <Link key={b.slug} href={`/work/${b.slug}`} className="work-example-card glass" data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
                <span className="work-tag">Example build · illustrative</span>
                <h3>{b.title}</h3>
                <p>{b.businessType.replace(/^Illustrative: /, "")}</p>
                <ul className="work-designed">{b.designedTo.slice(0, 3).map(d => <li key={d}>{d}</li>)}</ul>
                <span className="work-case-go">See the build <span aria-hidden="true">↗</span></span>
              </Link>
            ))}
          </div>
        </section>}

        <section className="blueprint-band work-kind" data-kind="demo" id="demo" aria-labelledby="demo-heading">
          <div className="agency-wrap agency-section">
            <p className="kicker">Interactive demo · fictional data</p>
            <h2 id="demo-heading" data-reveal>Run a workflow yourself.</h2>
            <p className="section-lead" data-reveal>Pick a scenario to see how a well-built workflow handles clean data, bad data, uncertainty and a failing integration.</p>
            <WorkflowDemo />
          </div>
        </section>

        <section className="agency-wrap agency-section work-kind" data-kind="example" id="examples" aria-labelledby="examples-heading">
          <p className="kicker">Example workflows</p>
          <h2 id="examples-heading" data-reveal>Handoffs we automate most often.</h2>
          <p className="section-lead" data-reveal>Illustrative examples, not client results. Every build is scoped to your systems in the audit.</p>
          <div className="work-examples">
            {exampleWorkflows.map((w, i) => (
              <section key={w.title} className="work-example glass" data-reveal aria-label={w.title}>
                <div className="work-example-copy">
                  <span className="work-example-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="work-tag">Example workflow · illustrative</span>
                  <h3>{w.title}</h3>
                  <p className="work-example-aud">{w.audience}</p>
                  <p>{w.copy}</p>
                </div>
                <FlowDiagram steps={w.flow} label={`${w.title} example workflow`} />
              </section>
            ))}
          </div>
        </section>

        <section className="agency-wrap agency-section work-kind work-product" data-kind="demo" aria-labelledby="salesos-heading">
          <div className="work-product-copy" data-reveal>
            <span className="work-tag">Demo · product build · fictional records</span>
            <h2 id="salesos-heading">Small Business Sales OS</h2>
            <p className="section-lead">A Notion workspace that puts contacts, pipeline, follow-ups and quotes in one place. The case study uses fictional records.</p>
            <Link className="work-link" href="/work/small-business-sales-os">Explore the build <span aria-hidden="true">↗</span></Link>
          </div>
          <Link className="work-product-image glass" href="/work/small-business-sales-os" aria-label="Explore the Small Business Sales OS build" data-reveal>
            <Image src="/work/sales-os/command-center.jpg" alt="Sales command centre showing follow-ups, contacts and opportunities" width={1512} height={805} sizes="(max-width: 860px) 90vw, 600px" />
          </Link>
        </section>

        <section className="blueprint-band work-kind" data-kind="demo" id="workflow" aria-labelledby="loom-heading">
          <div className="agency-wrap agency-section work-feature">
            <div>
              <p className="kicker">Recorded walkthrough</p>
              <h2 id="loom-heading">From enquiry to booking.</h2>
              <p className="section-lead">A recorded walkthrough of a lead-response and booking system built earlier.</p>
            </div>
            <LoomEmbed onDemand />
          </div>
        </section>
      </WorkFilter>
      <Closing />
    </article>
  );
}
