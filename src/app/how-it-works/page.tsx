import Link from "next/link";
import { agencyMeta, CallLink, Closing, PageHero, SecondaryLink } from "@/components/Agency";
import EngagementGantt from "@/components/pages/process/EngagementGantt";
import ProcessTimeline from "@/components/pages/process/ProcessTimeline";
import { ladderServiceSchema } from "@/lib/offers";
import "./how-it-works.css";

export const metadata = agencyMeta(
  "/how-it-works",
  "How it works: free call, plan, then the build",
  "From a free 20-minute call to an A$1,000 audit, a scoped build from A$3,500 and optional support from A$490 a month. See each step and what you receive.",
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

const jsonLd = { "@context": "https://schema.org", "@graph": [ladderServiceSchema("/how-it-works")] };

export default function HowItWorks() {
  return (
    <article className="agency hiw">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        kicker="How it works"
        title="How it works: a free call, a written plan, then the build"
        lead="You start with a free 20-minute call. If it is worth fixing, we write a plan, build one workflow in accounts you own and hand it over to your team. You can stop after any step."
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
