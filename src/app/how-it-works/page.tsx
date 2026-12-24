import Link from "next/link";
import { agencyMeta, CallLink, Closing, PageHero, SecondaryLink } from "@/components/Agency";
import EngagementGantt from "@/components/pages/process/EngagementGantt";
import ProcessTimeline from "@/components/pages/process/ProcessTimeline";
import { ladderServiceSchema } from "@/lib/offers";
import { SITE_ORIGIN } from "@/lib/site-identity";
import "./how-it-works.css";

export const metadata = agencyMeta(
  "/how-it-works",
  "How it works: free call, setup, then we run it",
  "A free 20-minute call, setup for A$3,500 fixed, planned over three weeks, the first 30 days included, then A$490 a month if we keep running it.",
);

const covered = [
  "A weekly check that enquiries were acknowledged and follow-ups went out",
  "Fixes when a connected tool changes its fields, limits or API",
  "Your weekly open-quote list, and one small improvement a month",
];
const notCovered = [
  "New workflows or integrations (quoted as a change)",
  "Rebuilding after you replace a core system",
  "Software subscriptions and usage fees",
];

const example = [
  ["01 · Free call", "The gap is named", "An air conditioning installer sends quotes most days. The owner chases them at night when he remembers. On the call we agree it is worth fixing."],
  ["02 · Setup", "The follow-up is built", "The website form and the office inbox are connected to the job software. Each quote gets three follow-ups in the owner’s wording, and they stop when the customer replies."],
  ["03 · First 30 days", "It runs on real quotes", "Open quotes from the last 90 days are swept first. Each week the owner gets a list of what is open and which ones need a call."],
  ["04 · We run it", "It keeps running", "When the job software changes a field, we catch it in the weekly check, fix it and flag anything missed."],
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
        title="How it works: a free call, setup, then we run it"
        lead="You start with a free 20-minute call. If it fits, we set up enquiry and quote follow-up in the software you already use, run it for the first 30 days, then keep running it or hand it to your team. You can stop after any step."
        actions={<><CallLink /><SecondaryLink href="#process">See the four steps</SecondaryLink></>}
        visual={<EngagementGantt />}
        fit="full"
      />

      <section className="agency-wrap agency-section hiw-process" id="process" aria-labelledby="hiw-process-heading">
        <div className="hiw-intro">
          <p className="kicker">Four steps</p>
          <h2 id="hiw-process-heading" data-reveal>The four steps, from first call to every quote followed up.</h2>
          <p className="section-lead">You see the scope and the fixed price before each step. Full numbers are on the <Link className="underline underline-offset-4" href="/pricing">pricing page</Link>.</p>
        </div>
        <ProcessTimeline />
      </section>

      {/* Round 2 spec 5.4: one illustrative example through all four steps. Words only, no client and no figures. */}
      <section className="agency-wrap agency-section" aria-labelledby="hiw-example-heading">
        <p className="kicker">Example, illustrative</p>
        <h2 id="hiw-example-heading" data-reveal>One example, start to finish.</h2>
        <p className="section-lead">Quote follow-up for an installer, followed through each step. The business and details are made up to show the shape of the work.</p>
        <ol className="hiw-example">
          {example.map(([step, title, text], i) => <li key={step} className="glass" data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}><h3><span>{step}</span>{title}</h3><p>{text}</p></li>)}
        </ol>
      </section>

      <section className="agency-wrap agency-section hiw-accept" aria-labelledby="hiw-accept-heading">
        <div>
          <p className="kicker">Acceptance &amp; handover</p>
          <h2 id="hiw-accept-heading" data-reveal>What “done” means, agreed before we start.</h2>
          <p className="section-lead">Setup starts only after you approve a written scope with acceptance tests. The second half of the price is due when it passes them.</p>
        </div>
        <ol className="hiw-accept-grid">
          <li className="glass" data-reveal><span>A</span><h3>Acceptance tests agreed upfront</h3><p>A repeat enquiry makes no duplicate. Follow-ups stop on a reply. Nothing is sent in wording you have not approved.</p></li>
          <li className="glass" data-reveal style={{ ["--d" as string]: "80ms" }}><span>B</span><h3>Your team tests real examples</h3><p>We fix defects found against the tests before launch.</p></li>
          <li className="glass" data-reveal style={{ ["--d" as string]: "160ms" }}><span>C</span><h3>Accounts stay in your name</h3><p>Everything runs in accounts your business owns.</p></li>
          <li className="glass" data-reveal style={{ ["--d" as string]: "240ms" }}><span>D</span><h3>Handover your team can use</h3><p>Documentation and a session on monitoring and fixing a failed task.</p></li>
        </ol>
      </section>

      <section className="hiw-support-band" id="support" aria-labelledby="hiw-support-heading">
        <div className="agency-wrap agency-section">
          <div className="hiw-support-head">
            <div>
              <p className="kicker">The monthly service</p>
              <h2 id="hiw-support-heading" data-reveal>We keep running it for A$490 a month.</h2>
              <p className="section-lead">Optional, after the first 30 days. Cancel any month. New work is quoted separately.</p>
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
          <p className="hiw-support-note">The system sends the messages. We check it weekly and fix faults on business days. Exact coverage is written into your agreement.</p>
        </div>
      </section>

      {/* The steps above print the ladder, so the Closing shows the community card beside the button. */}
      <Closing offer={false} placement="how-it-works-close" />
    </article>
  );
}
