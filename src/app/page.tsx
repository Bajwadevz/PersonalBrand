import Link from "next/link";
import type { ReactNode } from "react";
import { agencyMeta, CallLink, Closing, OfferPath } from "@/components/Agency";
import GlobalGridBackground from "@/components/GlobalGridBackground";
import HeroSystemMap from "@/components/pages/home/HeroSystemMap";
import "./home.css";
import PinnedProblems from "@/components/motion/PinnedProblems";
import CaseStudyCards from "@/components/CaseStudyCards";

// One story, in reading order (owner brief, 20 December 2026): hero, the problem, how it works,
// the price ladder, proof, the community, the end step. Long copy lives on the linked pages.
// Words, step names and prices: docs/journey/GLOSSARY.md. The organisation sentence is in the footer.
export const metadata = {
  ...agencyMeta("/", "AI automation agency for Australian businesses", "AI automation agency for Australian small businesses. AI receptionists, enquiry follow-up and admin automation, delivered remotely. Builds from A$3,500."),
  title: { absolute: "AI automation agency for Australian businesses | bajwaa.dev" },
};

// How it works: the first three steps. Support is optional and sits on the price ladder.
const steps: [string, ReactNode][] = [
  ["Free 20-minute call", <>Bring one task that eats your week. We look at how it runs now and the software it touches. If a cheaper app or a setting in your software would do it, we say so.</>],
  ["AI Operations Audit", <>Want an <Link href="/ai-implementation">AI consultant</Link> to scope it before anything is built? We map up to two workflows and write a costed plan. You keep it either way. <Link href="/ai-operations-audit">See what the audit includes</Link>.</>],
  ["Build", <>We set it up in your accounts and train your team: an <Link href="/solutions/ai-receptionist">AI receptionist</Link>, <Link href="/solutions/lead-follow-up">enquiry and quote follow-up</Link>, or <Link href="/solutions/business-process-automation">admin automation</Link>. Usually 2 to 6 weeks.</>],
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://bajwaa.dev" }],
};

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
      </div>
      <HeroSystemMap />
    </section>

    {/* 2. The problem. */}
    <PinnedProblems />

    {/* 3. How it works: the free call, then the audit, then the build. */}
    <section className="agency-wrap agency-section" id="how-it-works" aria-labelledby="how-heading">
      <p className="kicker">How it works</p>
      <h2 id="how-heading" data-reveal>A free call, a written plan, then the build.</h2>
      <ol className="trust-grid home-steps">
        {steps.map(([title, copy], i) => <li key={title} className="trust-item glass" data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
          <span className="home-step-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </li>)}
      </ol>
    </section>

    {/* 4. The price ladder. */}
    <section className="agency-wrap agency-section home-how" aria-labelledby="price-heading">
      <p className="kicker">What it costs</p>
      <h2 id="price-heading" data-reveal>A fixed price before each step.</h2>
      <OfferPath compact />
      <p className="home-note" data-reveal>Most clients start with the audit. If you can already show us the workflow and name the systems, we quote the build directly. <Link href="/pricing">Full pricing and running costs</Link>.</p>
    </section>

    {/* 5. Proof: real case studies only. */}
    <section className="agency-wrap agency-section ambient-zone" aria-labelledby="work-heading">
      <p className="kicker">Client work</p>
      <h2 id="work-heading" data-reveal>What we built for three businesses like yours.</h2>
      <CaseStudyCards />
      <Link className="work-link" href="/work">See all client work <span aria-hidden="true">↗</span></Link>
    </section>

    {/* 6. The low-commitment option. */}
    <section className="agency-wrap agency-section" aria-labelledby="community-heading">
      <p className="kicker">Want to learn it first?</p>
      <h2 id="community-heading" data-reveal>Join the community.</h2>
      <p className="section-lead" data-reveal>A checklist, text scripts and a members’ chat for owners who want AI to answer and book their enquiries. Build-along breakdowns start in January 2027. A$29 a month, cancel any time.</p>
      <Link className="work-link" href="/community">See what members get <span aria-hidden="true">↗</span></Link>
    </section>

    {/* 7. End step: the button, the call-back alternative and the not-ready links. */}
    <Closing offer={false} placement="home-close" />
  </article>;
}
