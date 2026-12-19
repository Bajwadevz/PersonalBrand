import Link from "next/link";
import { Closing, PageHero, SecondaryLink } from "@/components/Agency";
import { pageMetadata } from "@/lib/page-metadata";
import { COMMUNITY_URL, SITE_ORIGIN } from "@/lib/site-identity";

// The low-commitment option: a paid members' community on Whop. List only what members get today.
export const metadata = pageMetadata(
  "/community",
  "Community for Australian service businesses",
  "A members' community for Australian trades, clinics and builders who want AI to answer and book their enquiries. A$29 a month, cancel any time.",
);

const included = [
  "The 7 Leaks checklist: seven places enquiries slip through, with a check for each.",
  "10 text scripts that book jobs.",
  "A members' chat where you can ask how to set it up in your own software.",
  "Answers to your questions within two Australian business days.",
] as const;

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN },
    { "@type": "ListItem", position: 2, name: "Community", item: `${SITE_ORIGIN}/community` },
  ],
};

export default function CommunityPage() {
  return (
    <article className="agency">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <PageHero
        kicker="bajwaa.dev community"
        title="Learn to answer and book every enquiry with AI"
        lead="A members' community for Australian service businesses that want to set it up themselves, or understand it before paying anyone to build it. A$29 a month, cancel any time."
        actions={<>
          <a href={COMMUNITY_URL} target="_blank" rel="noopener noreferrer" className="agency-button" data-cta="community" data-cta-placement="community-hero">Join the community <span aria-hidden="true">↗</span></a>
          <SecondaryLink href="#included">See what members get</SecondaryLink>
        </>}
      />
      <div className="agency-wrap detail-list">
        <section data-reveal>
          <h2>Who it is for</h2>
          <p>Owners and managers of Australian service businesses: trades, clinics and builders. You get more calls, forms and messages than your team can answer quickly, and you want AI to answer them and book the job.</p>
          <p>Who it is not for: owners who want it built and running for them. Book the free call for that instead.</p>
        </section>
        <section id="included" data-reveal>
          <h2>What members get</h2>
          <ul className="check-list">{included.map(item => <li key={item}>{item}</li>)}</ul>
          <p><strong>Coming:</strong> build-along breakdowns, starting January 2027.</p>
          <p>Free for everyone, no membership needed: the <Link href="/tools/missed-call-calculator">missed-call calculator</Link> and the other tools on this site.</p>
        </section>
        <section data-reveal>
          <h2>A$29 a month</h2>
          <p>Cancel any time. Membership and payment are handled on Whop. If you would rather we build it for you, book the free call below instead.</p>
        </section>
      </div>
      <Closing offer={false} placement="community-close" />
    </article>
  );
}
