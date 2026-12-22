import Link from "next/link";
import { agencyMeta, CallLink, Closing, PageHero, SecondaryLink } from "@/components/Agency";
import EngagementGantt from "@/components/pages/process/EngagementGantt";
import ProcessTimeline from "@/components/pages/process/ProcessTimeline";
import { ladderServiceSchema } from "@/lib/offers";
import { SITE_ORIGIN } from "@/lib/site-identity";
import "./how-it-works.css";

export const metadata = agencyMeta(
  "/how-it-works",
  "How it works: free call, plan, then the build",
  "A free 20-minute call, a A$1,000 audit with a written plan, a build from A$3,500 for one workflow, support from A$490 a month. Stop after any step.",
);

const covered = [
  "Monitoring of the workflows named in your agreement",
  "Responding to failures and replaying failed tasks",
  "Fixes when a connected tool changes its fields, limits or API",
];
const notCovered = [
  "New workflows or integrations (quoted as a change)",
  "Rebuilding after you replace a core system",
  "Software subscriptions and usage fees",
];

const example = [
  ["01 · Free call", "The task is named", "The office manager types every supplier invoice from email into Xero by hand, a few hours each week. On the call we agree it is worth looking at."],
  ["02 · Audit", "The plan is written", "We map how invoices arrive, which suppliers send which layout and who approves them, then cost a first build in a written plan."],
  ["03 · Build", "One workflow is built", "Invoices that arrive by email are read and drafted as bills in Xero. Anything unclear waits for the office manager to check and approve."],
  ["04 · Support", "It keeps running", "If a supplier changes its invoice layout or Xero changes a field, support catches it, fixes it and replays the invoices that failed."],
] as const;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "How it works", item: `${SITE_ORIGIN}/how-it-works` },
      ],
    },
    ladderServiceSchema("/how-it-works"),
  ],
};

export default function HowItWorks() {
  return (
    <article className="agency hiw">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        kicker="How it works"
        title="How it works: a free call, a written plan, then the build"
        lead="You start with a free 20-minute call. If it is worth fixing, the audit gives you a written plan, then we build one workflow in one business area, in accounts you own, and hand it over to your team. You can stop after any step."
        actions={<><CallLink /><SecondaryLink href="#process">See the four steps</SecondaryLink></>}
        visual={<EngagementGantt />}
        fit="full"
      />

      <section className="agency-wrap agency-section hiw-process" id="process" aria-labelledby="hiw-process-heading">
        <div className="hiw-intro">
          <p className="kicker">Four steps</p>
          <h2 id="hiw-process-heading" data-reveal>The four steps, from first call to a system your team owns.</h2>
          <p className="section-lead">You see the scope and the fixed price before each step. Full numbers are on the <Link className="underline underline-offset-4" href="/pricing">pricing page</Link>.</p>
        </div>
        <ProcessTimeline />
      </section>

      {/* Round 2 spec 5.4: one illustrative example through all four steps. Words only, no client and no figures. */}
      <section className="agency-wrap agency-section" aria-labelledby="hiw-example-heading">
        <p className="kicker">Example, illustrative</p>
        <h2 id="hiw-example-heading" data-reveal>One example, start to finish.</h2>
        <p className="section-lead">Supplier invoices into Xero, followed through each step. The business and details are made up to show the shape of the work.</p>
        <ol className="hiw-example">
          {example.map(([step, title, text], i) => <li key={step} className="glass" data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}><h3><span>{step}</span>{title}</h3><p>{text}</p></li>)}
        </ol>
      </section>

      <section className="agency-wrap agency-section hiw-accept" aria-labelledby="hiw-accept-heading">
        <div>
          <p className="kicker">Acceptance &amp; handover</p>
          <h2 id="hiw-accept-heading" data-reveal>What “done” means, agreed before we start.</h2>
          <p className="section-lead">A build starts only after you approve a written scope with acceptance tests.</p>
        </div>
        <ol className="hiw-accept-grid">
          <li className="glass" data-reveal><span>A</span><h3>Acceptance tests agreed upfront</h3><p>The normal and unusual cases the workflow must handle. That list defines finished.</p></li>
          <li className="glass" data-reveal style={{ ["--d" as string]: "80ms" }}><span>B</span><h3>Your team tests real examples</h3><p>We fix defects found against the tests before launch.</p></li>
          <li className="glass" data-reveal style={{ ["--d" as string]: "160ms" }}><span>C</span><h3>Accounts stay in your name</h3><p>Everything runs in accounts your business owns.</p></li>
          <li className="glass" data-reveal style={{ ["--d" as string]: "240ms" }}><span>D</span><h3>Handover your team can use</h3><p>Documentation and a session on monitoring and fixing a failed task.</p></li>
        </ol>
      </section>

      <section className="hiw-support-band" id="support" aria-labelledby="hiw-support-heading">
        <div className="agency-wrap agency-section">
          <div className="hiw-support-head">
            <div>
              <p className="kicker">Optional support</p>
              <h2 id="hiw-support-heading" data-reveal>Keeping it running, from A$490 a month.</h2>
              <p className="section-lead">Support is maintenance for what we have built together. New work is quoted separately.</p>
            </div>
            <p className="hiw-support-price glass" data-reveal><span>From</span> A$490<small> a month</small></p>
          </div>
          <div className="hiw-support-grid">
            <section className="glass" data-reveal aria-labelledby="hiw-covered">
              <h3 id="hiw-covered">Monitoring &amp; maintenance: covered</h3>
              <ul className="check-list">{covered.map(c => <li key={c}>{c}</li>)}</ul>
            </section>
            <section className="glass" data-reveal style={{ ["--d" as string]: "80ms" }} aria-labelledby="hiw-not-covered">
              <h3 id="hiw-not-covered">New features: scoped separately</h3>
              <ul className="cross-list">{notCovered.map(c => <li key={c}>{c}</li>)}</ul>
            </section>
          </div>
          <p className="hiw-support-note">Exact coverage and response times are written into your support agreement.</p>
        </div>
      </section>

      {/* The steps above print the ladder, so the Closing shows the community card beside the button. */}
      <Closing offer={false} placement="how-it-works-close" />
    </article>
  );
}
