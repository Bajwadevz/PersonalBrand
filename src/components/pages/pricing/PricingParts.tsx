import Link from "next/link";
import { CommunityButton } from "@/components/Agency";
import { renderInline, plainText } from "@/components/pages/topic/inline";
import { BUILD_UNIT } from "@/lib/offers";
import "./pricing.css";

// Round 2 spec 5.3. Every price and timing below restates the glossary ladder; nothing here is new.
const ladder = [
  { n: "01", name: "Free 20-minute call", price: "Free", scope: "One recurring task and the software it touches.", output: "An honest answer on whether it is worth fixing, and which step fits.", time: "20 minutes on video.", href: "/contact#book" },
  { n: "02", name: "AI Operations Audit", price: "A$1,000 fixed price", scope: "Up to two workflows and three systems.", output: "A written plan: workflow maps, a feasibility check, a costed first build and a 30, 60 and 90-day plan.", time: "About five business days once payment, intake and access are complete.", href: "/ai-operations-audit" },
  { n: "03", name: "Build", price: "From A$3,500", scope: `${BUILD_UNIT.charAt(0).toUpperCase()}${BUILD_UNIT.slice(1)}.`, output: "A tested workflow in accounts you own, with documentation and a handover session.", time: "Usually 2 to 6 weeks.", href: "/how-it-works#implement" },
  { n: "04", name: "Support (optional)", price: "From A$490 a month", scope: "The workflows we built for you.", output: "Monitoring, fixes when a connected tool changes, replaying failed tasks and small adjustments.", time: "Monthly, once the build is handed over.", href: "/how-it-works#support-step" },
] as const;

const buildExamples = [
  ["Enquiry to booked job", "A web form, call or message gets a reply, lands in one list and becomes a booked job in your job software."],
  ["Supplier bills drafted in Xero for approval", "Bills that arrive by email are read, matched to the supplier and drafted in Xero for someone to approve."],
  ["Weekly report assembled", "The numbers from your job and accounts software are pulled into one weekly report, ready on Monday."],
] as const;

const compare: [string, string, string][] = [
  ["Who does the work", "We build it in your accounts", "You build it, with guides and answers"],
  ["Price", "From A$3,500 for one workflow", "A$29 a month on Whop"],
  ["Scope", "One workflow in one business area, across one or two systems", "Ready-made material starts with enquiries; the chat takes AI and automation questions from any part of your business"],
  ["Time from you", "A walkthrough, access and testing", "Your own time to set it up"],
  ["Best for", "A task worth paying someone to fix properly", "Owners who want to learn it first, or are not ready for a build"],
];

/** The ladder track: 4 columns at 1280, 2 by 2 from 768, a vertical list below. */
export function PriceLadder() {
  return (
    <section className="agency-wrap agency-section" aria-labelledby="ladder-heading">
      <p className="kicker">The four steps</p>
      <h2 id="ladder-heading" data-reveal>What each step costs, covers and takes.</h2>
      <ol className="price-ladder">
        {ladder.map(step => (
          <li key={step.n} className={step.n === "02" ? "price-step price-step-featured" : "price-step"} data-reveal>
            <p className="price-step-n">{step.n}</p>
            <h3><Link href={step.href}>{step.name}</Link></h3>
            <p className="price-step-price">{step.price}</p>
            <dl>
              <div><dt>Scope</dt><dd>{step.scope}</dd></div>
              <div><dt>You get</dt><dd>{step.output}</dd></div>
              <div><dt>Time</dt><dd>{step.time}</dd></div>
            </dl>
          </li>
        ))}
      </ol>
      <p className="topic-note">All prices are in Australian dollars. No GST is charged while we are not GST registered.</p>
    </section>
  );
}

/** The featured audit card with the FAQ beside it from 1024px. */
export function AuditAndFaq({ faq }: { faq: [string, string][] }) {
  return (
    <section className="agency-wrap agency-section price-audit-row" aria-labelledby="faq">
      <div className="price-audit glass" data-reveal>
        <span className="price-beam" data-ambient aria-hidden="true" />
        <p className="kicker">Where we recommend starting</p>
        <h2 className="price-audit-title">AI Operations Audit</h2>
        <p className="price-step-price">A$1,000 fixed price</p>
        <p>Up to two workflows and three systems, mapped and costed. You get a written plan in about five business days once payment, intake and access are complete, and you keep it whether or not you build with us.</p>
        <Link className="work-link" href="/ai-operations-audit" data-cta="audit" data-cta-placement="pricing-audit">What the audit covers <span aria-hidden="true">→</span></Link>
      </div>
      <div>
        <h2 id="faq" data-reveal>Questions people ask</h2>
        <div className="agency-faq topic-faq">
          {faq.map(([q, a]) => <details key={q} open><summary>{plainText(q)}</summary><p>{renderInline(a)}</p></details>)}
        </div>
      </div>
    </section>
  );
}

/** Three examples of one build, each from A$3,500. Illustrative, not client work. */
export function BuildExamples() {
  return (
    <section className="agency-wrap agency-section" aria-labelledby="build-examples-heading">
      <p className="kicker">Examples, illustrative</p>
      <h2 id="build-examples-heading" data-reveal>What a build can be.</h2>
      <p className="section-lead">Each of these is one workflow in one business area, across one or two systems.</p>
      <ul className="price-examples">
        {buildExamples.map(([title, text]) => (
          <li key={title} className="glass" data-reveal>
            <h3>{title}</h3>
            <p>{text}</p>
            <p className="price-step-price">From A$3,500</p>
          </li>
        ))}
      </ul>
      <p className="topic-note">More than one workflow, or more than two systems, is quoted as more than one build, in writing. See <Link className="topic-a" href="/ai-implementation">all eight areas we build in</Link>.</p>
    </section>
  );
}

/** Build versus community: a table from 768px, stacked cards below, never a horizontal scroll. */
export function BuildVsCommunity() {
  return (
    <section className="agency-wrap agency-section" aria-labelledby="compare-heading">
      <p className="kicker">Two ways to start</p>
      <h2 id="compare-heading" data-reveal>Have it built, or learn to do it yourself.</h2>
      <div className="topic-table-card glass price-compare">
        <table className="stack-table" style={{ ["--cols" as string]: 3 }}>
          <thead><tr><th scope="col"><span className="sr-only">Compare</span></th><th scope="col">Have it built</th><th scope="col">bajwaa.dev Community</th></tr></thead>
          <tbody>
            {compare.map(([row, built, learn]) => (
              <tr key={row}><th scope="row">{row}</th><td data-label="Have it built">{built}</td><td data-label="bajwaa.dev Community">{learn}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="inline-actions price-compare-actions">
        <Link className="work-link" href="/how-it-works" data-cta="how-it-works" data-cta-placement="pricing-compare">How a build works <span aria-hidden="true">→</span></Link>
        <CommunityButton placement="pricing-compare" variant="light" />
      </div>
    </section>
  );
}
