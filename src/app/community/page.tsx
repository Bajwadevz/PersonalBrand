import Link from "next/link";
import { Closing, COMMUNITY_COMING, CommunityButton, PageHero, SecondaryLink } from "@/components/Agency";
import { pageMetadata } from "@/lib/page-metadata";
import { communityServiceSchema } from "@/lib/offers";
import { SITE_ORIGIN } from "@/lib/site-identity";

// The second path: the bajwaa.dev Community on Whop (A$29 a month). List only what members get today,
// in glossary wording (docs/journey/GLOSSARY.md, "Community"). No member counts, no scarcity, no countdowns.
export const metadata = pageMetadata(
  "/community",
  "Community for Australian owners learning AI",
  "Learn to use AI in your own trade, clinic or building business, starting with enquiries and quotes. Scripts, a checklist and a members' chat. A$29 a month.",
);

const included = [
  "The 7 Leaks checklist: seven places enquiries slip through, with a check for each.",
  "10 text scripts that book jobs.",
  "A members' chat where you can ask how to set it up in your own software.",
  "Answers to your questions within two Australian business days.",
] as const;

// What a member does in a week. Describes how the items above are used; it sets no new timetable.
const week = [
  ["Pick one leak", "Start with one item from the 7 Leaks checklist, such as the missed call, the closed office or the forgotten quote."],
  ["Use a script", "Copy the text script that fits, change it to suit your business, and set it up in the software you already use."],
  ["Ask in the chat", "Post what you tried and which software you run. Questions get an answer within two Australian business days."],
  ["Move to the next one", "Once one leak is fixed, go back to the checklist and pick the next."],
] as const;

/**
 * FAQ. The cancel and refund answers are Shahzaib's to write, so they are not invented here:
 * an empty answer is not rendered.
 * TODO(Shahzaib): write the exact cancel steps on Whop and the refund rule, then fill in CANCEL_ANSWER and REFUND_ANSWER.
 */
const CANCEL_ANSWER = "";
const REFUND_ANSWER = "";
const faq = ([
  ["Is it done for you?", "No. The community is for owners who want to learn it and set it up themselves. If you want it built and running for you, book the free 20-minute call instead."],
  ["How much time does it take each week?", "There is no set amount and nothing is due each week. You choose which item to work on and when."],
  ["Do I need to be technical?", "No. The scripts and the checklist are written for owners and office managers, and you can ask in the chat when you get stuck."],
  ["Who answers the questions?", "Shahzaib Bajwa, the founder of bajwaa.dev, who builds these systems for clients."],
  ["Which software does it cover?", "The checklist and scripts do not depend on one product. Say which phone, form and job software you use, and the answer is written for that setup."],
  ["How do I cancel?", CANCEL_ANSWER],
  ["Can I get a refund?", REFUND_ANSWER],
] as [string, string][]).filter(([, answer]) => answer.trim() !== "");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN },
        { "@type": "ListItem", position: 2, name: "Community", item: `${SITE_ORIGIN}/community` },
      ],
    },
    communityServiceSchema(),
  ],
};

export default function CommunityPage() {
  return (
    <article className="agency">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        kicker="bajwaa.dev Community"
        title="Get confident with AI in your business, starting with your enquiries"
        lead="The bajwaa.dev Community is where owners and managers of Australian trades, clinics and builders learn to use AI in their own business, with scripts, a checklist and answers from the person who builds these systems. A$29 a month on Whop, cancel any time."
        actions={<>
          <CommunityButton placement="community-hero" />
          <SecondaryLink href="#included">See what members get</SecondaryLink>
        </>}
      />
      <div className="agency-wrap detail-list">
        <section data-reveal>
          <h2>Who the community is for</h2>
          <p>Owners and managers of Australian trades, clinics and builders who get more calls, forms and messages than the team can answer quickly, and want to understand and use AI themselves. It also suits owners with fewer than 5 staff who are not ready to pay for a build.</p>
          <p>Who it is not for: owners who want it built and running for them. Book the free call for that instead.</p>
        </section>
        <section data-reveal>
          <h2>Why learn AI on your own business</h2>
          <p>AI is easier to judge once you have used it on a real problem. Members start with enquiries and quotes, because that is where the checklist starts, and fix one leak at a time in the software they already run. Owners who understand the tools make better calls on what to automate, what to leave alone and what is worth paying someone to build.</p>
        </section>
        <section id="included" data-reveal>
          <h2>What members get today</h2>
          <ul className="check-list">{included.map(item => <li key={item}>{item}</li>)}</ul>
          <p>The seven leaks the checklist covers: the missed call, the slow form reply, the closed office, the routing gap, the booking handoff, the forgotten quote and the invisible lead.</p>
          <p><strong>Coming:</strong> {COMMUNITY_COMING}</p>
        </section>
        <section data-reveal>
          <h2>How a week in the community works</h2>
          <ol className="check-list">{week.map(([title, copy]) => <li key={title}><strong>{title}.</strong> {copy}</li>)}</ol>
        </section>
        <section data-reveal>
          <h2>Free before you join</h2>
          <p>You do not need to be a member to use the <Link href="/tools/missed-call-calculator">missed-call calculator</Link>, the other <Link href="/tools">free calculators</Link> or the <Link href="/blog">guides</Link>. They are free for everyone.</p>
        </section>
        <section data-reveal>
          <h2>When you want it built instead</h2>
          <p>If you decide you would rather have it done, that path starts with the free 20-minute call, then the AI Operations Audit at A$1,000 fixed price, then a build from A$3,500. Membership is not required for a build. <Link href="/pricing">See pricing</Link>.</p>
        </section>
        <section data-reveal>
          <h2>Questions people ask about the community</h2>
          <div className="agency-faq">
            {faq.map(([q, a]) => <details key={q} open><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>
      </div>
      {/* This page is the community path, so the Closing shows only the "Have it built" action. */}
      <Closing offer={false} community={false} notReady={false} placement="community-close" />
    </article>
  );
}
