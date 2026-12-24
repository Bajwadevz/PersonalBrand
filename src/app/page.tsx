import Link from "next/link";
import { agencyMeta, CallLink, Closing, KnowBest, OfferPath, SecondaryLink } from "@/components/Agency";
import GlobalGridBackground from "@/components/GlobalGridBackground";
import HeroSystemMap from "@/components/pages/home/HeroSystemMap";
import "./home.css";
import PinnedProblems from "@/components/motion/PinnedProblems";
import CaseStudyCards from "@/components/CaseStudyCards";
import { FounderPhoto, FounderRow } from "@/components/brand/Founder";
import { CLAUDE_NOTE, communityServiceSchema, HOME_H1, ladderServiceSchema, OFFER_LIMITS } from "@/lib/offers";
import { SITE_ORIGIN } from "@/lib/site-identity";

// Offer reset (25 December 2026, offer-reset/DECISION.md): one buyer, one result, one button.
// Hero, where jobs go missing, the four priced steps, what we own, proof, learn, founder, the end step.
// Words, step names and prices: docs/journey/GLOSSARY.md. The organisation sentence is in the footer.
export const metadata = {
  ...agencyMeta("/", "Enquiry and quote follow-up for Australian businesses", "Every enquiry gets a reply and every quote gets followed up. Set up in your software for A$3,500 fixed, then run for you. Free 20-minute call first."),
  title: { absolute: "Enquiry and quote follow-up, done for you | bajwaa.dev" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` }] },
    ladderServiceSchema("/"),
    communityServiceSchema(),
  ],
};

const weOwn = [
  "Every enquiry through your form and inbox is acknowledged and logged.",
  "Every open quote is followed up on schedule until yes, no or stop.",
  "Follow-ups go only to people who asked you for a quote, name your business and stop when asked.",
  "A weekly list of what is still open and what needs a call.",
  "You approve the wording. Nothing goes out in your name without it.",
] as const;
const neverPromised = [
  "Replies from your customers.",
  "Jobs won or revenue.",
  "A person watching your inbox live. The system sends, we check it weekly.",
] as const;

export default function Home() {
  return <article className="agency">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

    {/* 1. Hero. Text renders fully at first paint; only the dot, underline and map animate. */}
    <section className="agency-hero">
      <GlobalGridBackground />
      <div className="agency-wrap hero-content hero-seq">
        <p className="kicker h1-kicker"><span className="signal-dot" aria-hidden="true" /> For Australian businesses that quote for work, 5 to 50 staff</p>
        <h1 className="home-h1">{HOME_H1.lines.map(line => <span key={line}><span className="line"><span>{line}</span></span>{" "}</span>)}<span className="line"><span><em>{HOME_H1.em}</em>{HOME_H1.tail}</span></span></h1>
        <p className="lead">Enquiries through your website form and email get an acknowledgement. Quotes get three follow-ups. We set it up in the software you already use, then run it for you.</p>
        <div className="hero-cta hero-actions"><CallLink placement="hero" /><SecondaryLink href="/pricing">See the price</SecondaryLink></div>
        <p className="hero-note home-price-line">A$3,500 to set up, fixed. Then A$490 a month, or run it yourself. Free 20-minute call first.</p>
        <p className="hero-note">{OFFER_LIMITS}</p>
        <FounderRow />
      </div>
      <HeroSystemMap />
    </section>

    {/* 2. Where jobs go missing: four moments between the enquiry and the answer. */}
    <PinnedProblems />

    {/* 3. The four priced steps: the offer path. */}
    <section className="agency-wrap agency-section home-how" id="steps" aria-labelledby="steps-heading">
      <p className="kicker">How it works</p>
      <h2 id="steps-heading" data-reveal>Four steps. Two prices.</h2>
      <OfferPath />
      <p className="offer-fine">All prices are in Australian dollars. No GST is charged while we are not GST registered. <Link className="underline underline-offset-4" href="/pricing">Full pricing</Link></p>
    </section>

    {/* 4. What we own, and what we never promise. */}
    <section className="agency-wrap agency-section" aria-labelledby="own-heading">
      <p className="kicker">What you can count on</p>
      <h2 id="own-heading" data-reveal>We own the follow-up. You keep the customer.</h2>
      <div className="own-grid">
        <section className="glass" data-reveal aria-labelledby="own-yes"><h3 id="own-yes">What we own</h3><ul className="check-list">{weOwn.map(item => <li key={item}>{item}</li>)}</ul></section>
        <section className="glass" data-reveal style={{ ["--d" as string]: "80ms" }} aria-labelledby="own-no"><h3 id="own-no">What we never promise</h3><ul className="cross-list">{neverPromised.map(item => <li key={item}>{item}</li>)}</ul></section>
      </div>
      <p className="offer-fine">{CLAUDE_NOTE} Read more about <Link className="underline underline-offset-4" href="/solutions/lead-follow-up">AI lead follow-up</Link> or copy our <Link className="underline underline-offset-4" href="/blog/quote-follow-up-automation-tradies">quote follow-up templates</Link>.</p>
    </section>

    {/* 5. Proof: real case studies only, then who we know best. */}
    <section className="agency-wrap agency-section ambient-zone" aria-labelledby="work-heading">
      <p className="kicker">Client work</p>
      <h2 id="work-heading" data-reveal>Related work for three Australian businesses.</h2>
      <CaseStudyCards />
      <KnowBest />
      <Link className="work-link" href="/work">See all client work <span aria-hidden="true">↗</span></Link>
    </section>

    {/* 6. Learn: free first, for owners and for people who want the skill themselves. */}
    <section className="agency-wrap agency-section" id="learn" aria-labelledby="learn-heading">
      <p className="kicker">Not buying yet</p>
      <h2 id="learn-heading" data-reveal>Learn it free first.</h2>
      <div className="learn-doors">
        <section className="glass" data-reveal><h3>I run a business</h3><p>Find where your enquiries slip in 3 minutes. No email needed.</p><Link href="/tools/scorecard" data-cta="learn-owner" data-cta-placement="home-learn">Take the Enquiry Leak Scorecard <span aria-hidden="true">→</span></Link></section>
        <section className="glass" data-reveal style={{ ["--d" as string]: "80ms" }}><h3>I want to learn it myself</h3><p>Guides and tools on using AI in real work, written in plain English.</p><Link href="/community" data-cta="learn-self" data-cta-placement="home-learn">Start learning <span aria-hidden="true">→</span></Link></section>
      </div>
    </section>

    {/* 7. Founder strip on the blueprint band. The photo slot renders nothing until a photo exists. */}
    <section className="blueprint-band" aria-labelledby="founder-heading">
      <div className="agency-wrap agency-section founder-strip">
        <FounderPhoto size="md" />
        <div>
          <p className="kicker">Who builds it</p>
          <h2 id="founder-heading" className="sr-only">Who builds it</h2>
          <p className="section-lead" data-reveal>I’m Shahzaib Bajwa. I founded bajwaa.dev. I set it up myself, in your accounts, and I’m the one who checks it each week.</p>
          <Link href="/about" data-cta="about" data-cta-placement="home-founder">About Shahzaib <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>

    {/* 8. End step: the one button and the call-back alternative. The steps and the learn path are shown above. */}
    <Closing copy="Twenty minutes, free. You’ll know whether it is worth fixing." offer={false} community={false} notReady="scorecard" placement="home-close" />
  </article>;
}
