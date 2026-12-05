import Link from "next/link";
import { Activity, ClipboardCheck, GitBranch, KeyRound, Layers3, PhoneCall, Users } from "lucide-react";
import { agencyMeta, CallLink, Closing, OfferPath } from "@/components/Agency";
import { insightGuides } from "@/lib/insight-guides";
import GlobalGridBackground from "@/components/GlobalGridBackground";
import HeroSystemMap from "@/components/pages/home/HeroSystemMap";
import ToolsStrip from "@/components/pages/home/ToolsStrip";
import SpotlightGroup from "@/components/pages/home/SpotlightGroup";
import "./home.css";
import PinnedProblems from "@/components/motion/PinnedProblems";
import CaseStudyCards from "@/components/CaseStudyCards";

// One story, in reading order: docs/journey/research/2026-12-05-messaging-and-story.md section 4.2.
// Words, step names and prices: docs/journey/GLOSSARY.md. The organisation sentence is in the footer.
export const metadata = {
  ...agencyMeta("/", "AI automation agency for Australian businesses", "AI automation agency for Australian small businesses. AI receptionists, enquiry follow-up and admin automation, delivered remotely. Builds from A$3,500."),
  title: { absolute: "AI automation agency for Australian businesses | bajwaa.dev" },
};

const systems = [
  ["AI receptionist", "Answers the calls you can’t take, or texts back the ones you miss. Booking requests land in your job software for your office to confirm.", "/solutions/ai-receptionist", PhoneCall, ["Call answering", "Missed-call text-back", "Urgent jobs flagged"]],
  ["Enquiry and quote follow-up", "Every enquiry gets an owner and a next step. Quotes are followed up on schedule.", "/solutions/lead-follow-up", GitBranch, ["One enquiry list", "Quote follow-ups", "CRM kept current"]],
  ["Admin automation", "Job and customer details entered once and carried to the job, the invoice and the report.", "/solutions/business-process-automation", Layers3, ["Quote to job", "Job to invoice", "Weekly reports"]],
] as const;

const promises = [
  "If a cheaper app or a setting in your software does the job, we tell you on the call.",
  "Every step has a fixed price or a fixed quote in writing before it starts. You can stop after any step.",
  "You keep the audit report whether or not you build with us.",
] as const;

const build = [
  [KeyRound, "Your accounts", "It runs in accounts your business owns. If you stop working with us, it keeps running."],
  [ClipboardCheck, "A person approves what matters", "Anything that sends money, writes to Xero or MYOB, or messages a customer in your name waits for a named person."],
  [Users, "Your team is trained to run it", "You get documentation and a handover session. We train the people who will use it."],
  [Activity, "Failures are caught", "Every run is logged. A failed step raises an alert instead of failing quietly."],
] as const;

const faq = [
  ["What happens on the free call?", "Twenty minutes on one task: how it runs now, the software it touches and how often it happens. If a cheaper app or a setting in your software would do it, we say so."],
  ["Do I have to do the audit?", "No. Most clients start with it because it shows what is worth building first. If you can already show us the workflow and name the systems, we quote the build directly."],
  ["How much does a build cost?", "From A$3,500 for one workflow across one or two systems. More systems, approvals or a phone answering assistant cost more. You get a fixed quote before any work starts."],
  ["What else will I pay each month?", "Software and usage are billed to you directly by each vendor. For one text-based workflow that is often under A$100 a month. Support from us is optional, from A$490 a month."],
  ["Do we have to change our software?", "Usually not. We start with what you already use and check your plan and access during the audit."],
  ["Who owns it after handover?", "Your business. It runs in your accounts, and the documentation stays with you."],
] as const;

const trades = [
  ["Air conditioning and HVAC", "/industries/air-conditioning"], ["Plumbers", "/industries/plumbing"], ["Electricians", "/industries/electricians"],
  ["Builders and renovators", "/industries/builders"], ["Clinics and allied health", "/industries/clinics"],
] as const;
const cities = [
  ["AI implementation for Perth and WA", "/ai-implementation-perth"], ["Sydney", "/ai-implementation-sydney"], ["Melbourne", "/ai-implementation-melbourne"],
  ["Brisbane", "/ai-implementation-brisbane"], ["Adelaide", "/ai-implementation-adelaide"],
] as const;
const guides = [
  ...insightGuides.slice(0, 3).map(guide => [guide.shortTitle, `/blog/${guide.slug}`] as const),
  ["Missed-call calculator", "/tools/missed-call-calculator"] as const,
  ["All insights", "/blog"] as const,
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://bajwaa.dev" }],
};

function Chips({ items }: { items: readonly (readonly [string, string])[] }) {
  return <ul className="home-chips">{items.map(([text, href]) => <li key={href}><Link href={href}>{text}</Link></li>)}</ul>;
}

export default function Home() {
  return <article className="agency">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

    {/* 1. Hero. Text renders fully at first paint; only the dot, underline and map animate. */}
    <section className="agency-hero">
      <GlobalGridBackground />
      <div className="agency-wrap hero-content hero-seq">
        <h1 className="home-h1"><span className="kicker h1-kicker"><span className="signal-dot" aria-hidden="true" /> AI automation agency for Australian businesses with 5 to 50 staff</span><span className="sr-only">: </span><span className="line"><span>Answer every enquiry.</span></span> <span className="line"><span>Chase every quote.</span></span> <span className="line"><span>Type it <em>once.</em></span></span></h1>
        <p className="lead">We set up AI receptionists, enquiry follow-up and admin automation in ServiceM8, simPRO, Xero, HubSpot and the tools you already use.</p>
        <div className="hero-cta"><CallLink placement="hero" /></div>
        <p className="hero-note home-price-line">Free 20-minute call. A$1,000 audit. Builds from A$3,500. Stop after any step.</p>
        <Link className="hero-process-link" href="#how-it-works">How it works, step by step <span aria-hidden="true">↓</span></Link>
      </div>
      <HeroSystemMap />
    </section>

    {/* 2. Software. */}
    <ToolsStrip />

    {/* 3. Where work goes missing. */}
    <PinnedProblems />

    {/* 4. What we set up. */}
    <section className="agency-wrap agency-section capability-section ambient-zone" aria-labelledby="setup-heading">
      <p className="kicker">What we set up</p>
      <h2 id="setup-heading" data-reveal>Three systems. Each one fixes a step above.</h2>
      <SpotlightGroup className="cap-grid home-spot">{systems.map(([title, copy, url, Icon, tags], i) => <Link key={url} href={url} className="glass" data-spot data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}><span className="home-cap-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><Icon size={28} aria-hidden="true" /><h3>{title}</h3><p>{copy}</p><ul className="home-cap-tags">{tags.map(t => <li key={t}>{t}</li>)}</ul><span aria-hidden="true">↗</span></Link>)}</SpotlightGroup>
      <p className="home-note">Want an <Link href="/ai-implementation">AI consultant</Link> to scope it before anything is built? That is the audit, step 2 below. Need your CRM kept current on its own? See <Link href="/solutions/crm-automation">CRM automation</Link>.</p>
    </section>

    {/* 5. Proof. */}
    <section className="agency-wrap agency-section ambient-zone" aria-labelledby="work-heading">
      <p className="kicker">Client work</p>
      <h2 id="work-heading" data-reveal>What we built for three businesses like yours.</h2>
      <p className="section-lead" data-reveal>An air conditioning business, a construction business and a clinic. Client names are not published. We show what changed in words, and figures only where a client has shared them.</p>
      <CaseStudyCards />
      <Link className="work-link" href="/work">See all client work <span aria-hidden="true">↗</span></Link>
    </section>

    {/* 6. How it works, with prices. */}
    <section className="agency-wrap agency-section home-how" id="how-it-works" aria-labelledby="how-heading">
      <p className="kicker">How it works</p>
      <h2 id="how-heading" data-reveal>Four steps. A fixed price before each one.</h2>
      <OfferPath />
      <p className="home-note" data-reveal>Most clients start with the audit. If you can already show us the workflow and name the systems, we quote the build directly.</p>
      <div className="home-promises" data-reveal>
        <h3>What you can count on</h3>
        <ul className="check-list">{promises.map(p => <li key={p}>{p}</li>)}</ul>
      </div>
      <div className="inline-actions home-how-actions">
        <CallLink placement="how-it-works" />
        <Link href="/how-it-works">See every step <span aria-hidden="true">→</span></Link>
        <Link href="/pricing">Full pricing and running costs <span aria-hidden="true">→</span></Link>
      </div>
    </section>

    {/* 7. How we build. */}
    <section className="agency-wrap agency-section" aria-labelledby="trust-heading">
      <p className="kicker">How we build</p>
      <h2 id="trust-heading" data-reveal>Built to be run by your team, not by us.</h2>
      <div className="trust-grid home-trust">{build.map(([Icon, title, copy], i) => <section key={title} className="trust-item" data-reveal style={{ ["--d" as string]: `${(i % 2) * 80}ms` }}><Icon size={22} aria-hidden="true" /><h3>{title}</h3><p>{copy}</p></section>)}</div>
      <Link className="work-link" href="/how-it-works#support">See what support covers <span aria-hidden="true">↗</span></Link>
    </section>

    {/* 8. Who you talk to. Facts only from /about. */}
    <section className="agency-wrap agency-section home-who" aria-labelledby="who-heading">
      <p className="kicker">Who you talk to</p>
      <h2 id="who-heading" data-reveal>You talk to Shahzaib, the founder.</h2>
      <p className="section-lead" data-reveal>Shahzaib founded bajwaa.dev after working in B2B software sales, where good customer conversations went quiet between the inbox and the CRM. He runs the free call. Everything is done remotely across Australia.</p>
      <Link className="work-link" href="/about">About Shahzaib <span aria-hidden="true">↗</span></Link>
    </section>

    {/* 9. Questions. */}
    <section className="agency-wrap agency-section" aria-labelledby="faq-heading">
      <p className="kicker">Common questions</p>
      <h2 id="faq-heading" data-reveal>Before you book.</h2>
      <div className="agency-faq home-faq">{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>

    {/* 10. Close. */}
    <Closing offer={false} placement="home-close" />

    {/* 11. Where we work and what to read: linked chip rows, no paragraphs. */}
    <section className="agency-wrap detail-list home-links" aria-label="Trades, places and guides">
      <section>
        <h2>Trades we work with</h2>
        <div><p>Each page shows the workflows, the software and the cost for that trade.</p><Chips items={trades} /></div>
      </section>
      <section>
        <h2>AI implementation across Australia, remotely</h2>
        <div><p>No office visits. Calls are booked in your time zone, including Perth time.</p><Chips items={cities} /></div>
      </section>
      <section>
        <h2>Read before you book</h2>
        <div><p>Comparing agencies first? Read <Link href="/blog/how-to-choose-ai-automation-agency-australia">how to choose an AI automation agency</Link> in Australia.</p><Chips items={guides} /></div>
      </section>
    </section>
  </article>;
}
