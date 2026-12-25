import Link from "next/link";
import { agencyMeta, CallLink, Closing, PageHero, SecondaryLink } from "@/components/Agency";
import EngagementGantt from "@/components/pages/process/EngagementGantt";
import ProcessTimeline from "@/components/pages/process/ProcessTimeline";
import { CLAUDE_NOTE, ladderServiceSchema, OFFER_LIMITS } from "@/lib/offers";
import { SITE_ORIGIN } from "@/lib/site-identity";
import "./how-it-works.css";

export const metadata = agencyMeta(
  "/how-it-works",
  "How it works: free call, three-week setup, 30 days of check-ins",
  "A free 20-minute call, Team AI Setup for A$3,500 fixed, planned over three weeks, 30 days of weekly check-ins, then an optional A$490 a month.",
);

const covered = [
  "One new workflow or one improvement each month",
  "Staff questions answered within two Australian business days",
  "Fixes when Claude or a connected tool changes",
];
const notCovered = [
  "Custom software or integrations (quoted as a build)",
  "Extra staff sessions",
  "Your Claude subscription and other software fees",
];

const weeks = [
  ["Week 1", "Choose and prepare", "We pick your three workflows and agree the checks. I set up the workspace and write the one-page policy, a starting point and not legal advice."],
  ["Week 2", "Build and connect", "I connect your tools and build each workflow on your real documents. You see drafts as they are ready."],
  ["Week 3", "Train and hand over", "One 90-minute session with your staff, recorded. Each workflow is checked against the list we agreed."],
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
        title="How it works: a call, a three-week setup, then you decide"
        lead="You start with a free 20-minute call. If it fits, I set up Claude for your team on a three-week plan, counted from payment and access, then check in weekly for 30 days. You can stop after any step."
        actions={<><CallLink /><SecondaryLink href="#process">See the four steps</SecondaryLink></>}
        visual={<EngagementGantt />}
        fit="full"
      />

      <section className="agency-wrap agency-section hiw-process" id="process" aria-labelledby="hiw-process-heading">
        <div className="hiw-intro">
          <p className="kicker">Four steps</p>
          <h2 id="hiw-process-heading" data-reveal>The four steps, from first call to a team that uses it.</h2>
          <p className="section-lead">You see the scope and the price in writing first. Full numbers are on the <Link className="underline underline-offset-4" href="/pricing">pricing page</Link>.</p>
        </div>
        <ProcessTimeline />
        <p className="offer-fine">{OFFER_LIMITS} {CLAUDE_NOTE}</p>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="hiw-example-heading">
        <p className="kicker">The setup, week by week</p>
        <h2 id="hiw-example-heading" data-reveal>Three weeks, planned.</h2>
        <p className="section-lead">A plan, not a promise. Timing depends on access and when your staff can meet.</p>
        <ol className="hiw-example">
          {weeks.map(([step, title, text], i) => <li key={step} className="glass" data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}><h3><span>{step}</span>{title}</h3><p>{text}</p></li>)}
        </ol>
      </section>

      <section className="agency-wrap agency-section hiw-accept" aria-labelledby="hiw-accept-heading">
        <div>
          <p className="kicker">Checks &amp; handover</p>
          <h2 id="hiw-accept-heading" data-reveal>What “done” means, agreed before I start.</h2>
          <p className="section-lead">The second half of the price is due only when the workflows pass the checks in your written scope.</p>
        </div>
        <ol className="hiw-accept-grid">
          <li className="glass" data-reveal><span>A</span><h3>Checks agreed upfront</h3><p>Each workflow has a short list of real examples it must handle.</p></li>
          <li className="glass" data-reveal style={{ ["--d" as string]: "80ms" }}><span>B</span><h3>Your team tests it</h3><p>Staff run real work through it. I fix what fails.</p></li>
          <li className="glass" data-reveal style={{ ["--d" as string]: "160ms" }}><span>C</span><h3>Accounts in your name</h3><p>The workspace and every connection belong to your business.</p></li>
          <li className="glass" data-reveal style={{ ["--d" as string]: "240ms" }}><span>D</span><h3>Guides you keep</h3><p>A one-page guide per workflow and the session recording.</p></li>
        </ol>
      </section>

      <section className="hiw-support-band" id="support" aria-labelledby="hiw-support-heading">
        <div className="agency-wrap agency-section">
          <div className="hiw-support-head">
            <div>
              <p className="kicker">The monthly service</p>
              <h2 id="hiw-support-heading" data-reveal>I keep improving it for A$490 a month.</h2>
              <p className="section-lead">Optional, after the first 30 days. Cancel any month.</p>
            </div>
            <p className="hiw-support-price glass" data-reveal>A$490<small> a month</small></p>
          </div>
          <div className="hiw-support-grid">
            <section className="glass" data-reveal aria-labelledby="hiw-covered">
              <h3 id="hiw-covered">Covered each month</h3>
              <ul className="check-list">{covered.map(c => <li key={c}>{c}</li>)}</ul>
            </section>
            <section className="glass" data-reveal style={{ ["--d" as string]: "80ms" }} aria-labelledby="hiw-not-covered">
              <h3 id="hiw-not-covered">Quoted separately</h3>
              <ul className="cross-list">{notCovered.map(c => <li key={c}>{c}</li>)}</ul>
            </section>
          </div>
          <p className="hiw-support-note">Exact coverage is written into your agreement.</p>
        </div>
      </section>

      {/* The steps above print the ladder, so the Closing shows the community card beside the button. */}
      <Closing offer={false} placement="how-it-works-close" />
    </article>
  );
}
