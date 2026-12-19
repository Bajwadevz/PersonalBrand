import Link from "next/link";
import { agencyMeta, CallLink, Closing, SecondaryLink, TwoPaths } from "@/components/Agency";
import GlobalGridBackground from "@/components/GlobalGridBackground";
import HeroSystemMap from "@/components/pages/home/HeroSystemMap";
import "./home.css";
import PinnedProblems from "@/components/motion/PinnedProblems";
import CaseStudyCards from "@/components/CaseStudyCards";
import { communityServiceSchema, ladderServiceSchema } from "@/lib/offers";
import { SITE_ORIGIN } from "@/lib/site-identity";

// Five sections (site overhaul, 20 December 2026): hero, the problem, two ways to fix it, proof, the end step.
// The price ladder is printed once, in TwoPaths. Words, step names and prices: docs/journey/GLOSSARY.md.
// The organisation sentence is in the footer.
export const metadata = {
  ...agencyMeta("/", "AI automation agency for Australian businesses", "AI automation agency for Australian trades, clinics and builders: every enquiry answered, every quote chased, each job typed in once. Builds from A$3,500."),
  title: { absolute: "AI automation agency for Australian businesses | bajwaa.dev" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN }] },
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
        <p className="kicker h1-kicker"><span className="signal-dot" aria-hidden="true" /> For Australian trades, clinics and builders with 5 to 50 staff</p>
        <h1 className="home-h1"><span className="line"><span>Answer every enquiry.</span></span> <span className="line"><span>Chase every quote.</span></span> <span className="line"><span>Type it <em>once.</em></span></span></h1>
        <p className="lead">We set up the system that replies to every call, form and message, chases every quote and puts each job into ServiceM8, simPRO, Cliniko or Xero once, in accounts you own.</p>
        <div className="hero-cta hero-actions"><CallLink placement="hero" /><SecondaryLink href="/community">Or learn it yourself in the community</SecondaryLink></div>
        <p className="hero-note home-price-line">Free 20-minute call first. Every price is fixed in writing before you start.</p>
      </div>
      <HeroSystemMap />
    </section>

    {/* 2. The problem. */}
    <PinnedProblems />

    {/* 3. Two ways to fix it: have it built, or learn to do it yourself. */}
    <section className="agency-wrap agency-section" id="two-ways" aria-labelledby="two-ways-heading">
      <p className="kicker">Two ways to fix it</p>
      <h2 id="two-ways-heading" data-reveal>Have it built, or learn to do it yourself.</h2>
      <TwoPaths placement="home-paths" />
    </section>

    {/* 4. Proof: real case studies only, and who you talk to. */}
    <section className="agency-wrap agency-section ambient-zone" aria-labelledby="work-heading">
      <p className="kicker">Client work</p>
      <h2 id="work-heading" data-reveal>What we built for three businesses like yours.</h2>
      <CaseStudyCards />
      <p className="home-note" data-reveal>On the call you talk to Shahzaib Bajwa, the founder, who builds what you agree. <Link href="/about">About Shahzaib</Link></p>
      <Link className="work-link" href="/work">See all client work <span aria-hidden="true">↗</span></Link>
    </section>

    {/* 5. End step: the button, the call-back alternative and the free calculator. Both paths are already shown above. */}
    <Closing copy="Twenty minutes, free. You’ll know whether it is worth fixing." offer={false} community={false} placement="home-close" />
  </article>;
}
