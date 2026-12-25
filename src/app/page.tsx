import Link from "next/link";
import { agencyMeta, CallLink, Closing, KnowBest, OfferPath, SecondaryLink } from "@/components/Agency";
import GlobalGridBackground from "@/components/GlobalGridBackground";
import HeroSystemMap from "@/components/pages/home/HeroSystemMap";
import "./home.css";
import PinnedProblems from "@/components/motion/PinnedProblems";
import CaseStudyCards from "@/components/CaseStudyCards";
import { FounderPhoto, FounderRow } from "@/components/brand/Founder";
import { CLAUDE_NOTE, communityServiceSchema, HOME_H1, ladderServiceSchema, SETUP_INCLUDES } from "@/lib/offers";
import { SITE_ORIGIN } from "@/lib/site-identity";

// Zero-based rethink (25 December 2026, offer-reset/DECISION-2.md): one offer, one button, first person.
// Hero, why AI has not stuck, the four priced steps, what the price buys, proof, learn, founder, the end step.
// Text budget: under 500 words in the page body. Words, step names and prices: docs/journey/GLOSSARY.md.
export const metadata = {
  ...agencyMeta("/", "AI setup and staff training for Australian small businesses", "I set up Claude for your team, connect it to your software, build your first three workflows and train your staff. A$3,500 fixed. Free 20-minute call first."),
  title: { absolute: "AI set up for your team, fixed price | bajwaa.dev" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` }] },
    ladderServiceSchema("/"),
    communityServiceSchema(),
  ],
};

const neverPromised = [
  "Hours saved or revenue.",
  "Output with no mistakes. Your staff check what AI writes.",
  "A tool that replaces your people.",
] as const;

export default function Home() {
  return <article className="agency">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

    {/* 1. Hero. Text renders fully at first paint; only the dot, underline and map animate. */}
    <section className="agency-hero">
      <GlobalGridBackground />
      <div className="agency-wrap hero-content hero-seq">
        <p className="kicker h1-kicker"><span className="signal-dot" aria-hidden="true" /> For Australian businesses with 5 to 50 staff</p>
        <h1 className="home-h1">{HOME_H1.lines.map(line => <span key={line}><span className="line"><span>{line}</span></span>{" "}</span>)}<span className="line"><span><em>{HOME_H1.em}</em>{HOME_H1.tail}</span></span></h1>
        <p className="lead">I set up Claude for your business, connect it to the software you use, build your first three workflows and train your staff.</p>
        <div className="hero-cta hero-actions"><CallLink placement="hero" /><SecondaryLink href="/pricing#included">See what is included</SecondaryLink></div>
        <p className="hero-note home-price-line">A$3,500 fixed for my work. Your Claude subscription is extra, paid to Anthropic. Free 20-minute call first.</p>
        <FounderRow />
      </div>
      <HeroSystemMap />
    </section>

    {/* 2. Why AI has not stuck: four situations, one setup. */}
    <PinnedProblems />

    {/* 3. The four priced steps: the offer path. */}
    <section className="agency-wrap agency-section home-how" id="steps" aria-labelledby="steps-heading">
      <p className="kicker">How it works</p>
      <h2 id="steps-heading" data-reveal>Four steps. Two prices.</h2>
      <OfferPath />
      <p className="offer-fine">Prices are in Australian dollars. No GST is charged while I am not GST registered. <Link className="underline underline-offset-4" href="/pricing">Full pricing</Link></p>
    </section>

    {/* 4. What the fixed price buys, and what is never promised. */}
    <section className="agency-wrap agency-section" aria-labelledby="own-heading">
      <p className="kicker">Team AI Setup</p>
      <h2 id="own-heading" data-reveal>One fixed price. Here is what it buys.</h2>
      <div className="own-grid">
        <section className="glass" data-reveal aria-labelledby="own-yes"><h3 id="own-yes">What you get</h3><ul className="check-list">{SETUP_INCLUDES.map(item => <li key={item}>{item}</li>)}</ul></section>
        <section className="glass" data-reveal style={{ ["--d" as string]: "80ms" }} aria-labelledby="own-no"><h3 id="own-no">What I never promise</h3><ul className="cross-list">{neverPromised.map(item => <li key={item}>{item}</li>)}</ul></section>
      </div>
      <p className="offer-fine">Your Claude subscription is billed to you by Anthropic. {CLAUDE_NOTE}</p>
    </section>

    {/* 5. Proof: real case studies only, then who I know best. */}
    <section className="agency-wrap agency-section ambient-zone" aria-labelledby="work-heading">
      <p className="kicker">Past work</p>
      <h2 id="work-heading" data-reveal>Systems I built for three Australian businesses.</h2>
      <CaseStudyCards />
      <KnowBest />
      <Link className="work-link" href="/work">See all past work <span aria-hidden="true">↗</span></Link>
    </section>

    {/* 6. Learn: the second door, for people who want the skill themselves. */}
    <section className="agency-wrap agency-section" id="learn" aria-labelledby="learn-heading">
      <p className="kicker">Not buying yet</p>
      <h2 id="learn-heading" data-reveal>Learn it yourself, free.</h2>
      <div className="learn-doors">
        <section className="glass" data-reveal><h3>I run a business</h3><p>See each step of the setup and what your team does in it.</p><Link href="/how-it-works" data-cta="learn-owner" data-cta-placement="home-learn">See how it works <span aria-hidden="true">→</span></Link></section>
        <section className="glass" data-reveal style={{ ["--d" as string]: "80ms" }}><h3>I want the skill myself</h3><p>Guides, a prompt library and free tools, in plain English.</p><Link href="/community" data-cta="learn-self" data-cta-placement="home-learn">Start learning <span aria-hidden="true">→</span></Link></section>
      </div>
    </section>

    {/* 7. Founder strip on the blueprint band. The photo slot renders nothing until a photo exists. */}
    <section className="blueprint-band" aria-labelledby="founder-heading">
      <div className="agency-wrap agency-section founder-strip">
        <FounderPhoto size="md" />
        <div>
          <p className="kicker">Who does the work</p>
          <h2 id="founder-heading" className="sr-only">Who does the work</h2>
          <p className="section-lead" data-reveal>I’m Shahzaib Bajwa. I do the setup myself, in your accounts, and I run the staff session.</p>
          <Link href="/about" data-cta="about" data-cta-placement="home-founder">About me <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>

    {/* 8. End step: the one button and the message alternative. */}
    <Closing offer={false} community={false} notReady={false} placement="home-close" />
  </article>;
}
