import Link from "next/link";
import { agencyMeta, CallLink, Closing, KnowBest, SecondaryLink, TwoPaths } from "@/components/Agency";
import GlobalGridBackground from "@/components/GlobalGridBackground";
import HeroSystemMap from "@/components/pages/home/HeroSystemMap";
import "./home.css";
import PinnedProblems from "@/components/motion/PinnedProblems";
import CaseStudyCards from "@/components/CaseStudyCards";
import { FounderPhoto, FounderRow } from "@/components/brand/Founder";
import { communityServiceSchema, HOME_H1, ladderServiceSchema } from "@/lib/offers";
import { SITE_ORIGIN } from "@/lib/site-identity";

// Round 2 (20 December 2026, spec 5.1): hero, where AI fits, proof, two ways to start, founder strip, the end step.
// The price ladder is printed once, in TwoPaths. Words, step names and prices: docs/journey/GLOSSARY.md.
// The organisation sentence is in the footer.
export const metadata = {
  ...agencyMeta("/", "AI automation agency for Australian businesses", "We put AI to work in your business one workflow at a time: enquiries, quotes, bookings, invoices, reports and staff questions. Free 20-minute call first."),
  title: { absolute: "AI automation agency for Australian businesses | bajwaa.dev" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` }] },
    ladderServiceSchema("/"),
    communityServiceSchema(),
  ],
};

export default function Home() {
  return <article className="agency">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

    {/* 1. Hero. Text renders fully at first paint; only the dot, underline and map animate. */}
    <section className="agency-hero">
      <GlobalGridBackground />
      <div className="agency-wrap hero-content hero-seq">
        <p className="kicker h1-kicker"><span className="signal-dot" aria-hidden="true" /> AI implementation for Australian businesses with 5 to 50 staff</p>
        <h1 className="home-h1">{HOME_H1.lines.map(line => <span key={line}><span className="line"><span>{line}</span></span>{" "}</span>)}<span className="line"><span><em>{HOME_H1.em}</em>{HOME_H1.tail}</span></span></h1>
        <p className="lead">We find the task that eats your week, whether that is enquiries, quotes, bookings, invoices, reports or staff questions. Then we build AI into the software you already use and hand it over tested, in accounts you own.</p>
        <div className="hero-cta hero-actions"><CallLink placement="hero" /><SecondaryLink href="/ai-implementation">See what we implement</SecondaryLink></div>
        <p className="hero-note home-price-line">Free 20-minute call first. Audit A$1,000 fixed, builds from A$3,500. Every price is fixed in writing.</p>
        <FounderRow />
      </div>
      <HeroSystemMap />
    </section>

    {/* 2. Where AI fits: four places the week goes missing. */}
    <PinnedProblems />

    {/* 3. Proof: real case studies only, then who we know best. */}
    <section className="agency-wrap agency-section ambient-zone" aria-labelledby="work-heading">
      <p className="kicker">Client work</p>
      <h2 id="work-heading" data-reveal>What we built for three Australian businesses.</h2>
      <CaseStudyCards />
      <KnowBest />
      <Link className="work-link" href="/work">See all client work <span aria-hidden="true">↗</span></Link>
    </section>

    {/* 4. Two ways to start: have it built, or learn to do it yourself. */}
    <section className="agency-wrap agency-section" id="two-ways" aria-labelledby="two-ways-heading">
      <p className="kicker">Two ways to start</p>
      <h2 id="two-ways-heading" data-reveal>Have it built, or learn to do it yourself.</h2>
      <TwoPaths placement="home-paths" />
    </section>

    {/* 5. Founder strip on the blueprint band. The photo slot renders nothing until a photo exists. */}
    <section className="blueprint-band" aria-labelledby="founder-heading">
      <div className="agency-wrap agency-section founder-strip">
        <FounderPhoto size="md" />
        <div>
          <p className="kicker">Who builds it</p>
          <h2 id="founder-heading" className="sr-only">Who builds it</h2>
          <p className="section-lead" data-reveal>I’m Shahzaib Bajwa. I founded bajwaa.dev and I build the workflows myself, in your accounts, and hand them over so your team can run them without me.</p>
          <Link href="/about" data-cta="about" data-cta-placement="home-founder">About Shahzaib <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>

    {/* 6. End step: the button, the call-back alternative and the free scorecard. Both paths are already shown above. */}
    <Closing copy="Twenty minutes, free. You’ll know whether it is worth fixing." offer={false} community={false} notReady="scorecard" placement="home-close" />
  </article>;
}
