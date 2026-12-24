import Link from "next/link";
import { Closing, CommunityButton, PageHero, SecondaryLink } from "@/components/Agency";
import { pageMetadata } from "@/lib/page-metadata";
import { CLAUDE_NOTE, COMMUNITY_PROMISE, communityServiceSchema, LEARN_PROMISE } from "@/lib/offers";
import { FounderRow } from "@/components/brand/Founder";
import { SITE_ORIGIN } from "@/lib/site-identity";

// The learning path (offer reset, 25 December 2026): free material first, for owners and for people who want
// the skill themselves, then the members' room on Whop (A$29 a month). List only what exists today, in glossary
// wording (docs/journey/GLOSSARY.md, "Community"). No member counts, no scarcity, no countdowns.
export const metadata = pageMetadata(
  "/community",
  "Learn to use AI at work: free guides and a members' room",
  "Free guides, calculators and a scorecard on using AI in real work, for owners and for people learning it themselves. The members' room is A$29 a month.",
);

// Round 2 spec 5.6: each item carries a status tag. Nothing "From January 2027" is listed as available today.
const included = [
  ["Today", "The 7 Leaks checklist: seven places enquiries slip through, with a check for each."],
  ["Today", "10 text scripts that book jobs."],
  ["Today", "A members' chat where you can ask about using AI and automation in any part of your business and how to set it up in your own software."],
  ["Today", "Answers to your questions within two Australian business days."],
  ["From January 2027", "Build-along breakdowns."],
] as const;

const whyJoin = [
  "You learn on your own business, not a course example.",
  "Answers within two Australian business days from the person who builds these systems.",
  "It costs less than a build, and you decide what is worth paying someone to do.",
] as const;

// What a member does in a week. Describes how the items above are used; it sets no new timetable.
const week = [
  ["Pick one leak", "Start with one item from the 7 Leaks checklist, such as the missed call, the closed office or the forgotten quote."],
  ["Use a script", "Copy the text script that fits, change it to suit your business, and set it up in the software you already use."],
  ["Ask in the chat", "Post what you tried and which software you run. Questions get an answer within two Australian business days."],
  ["Move to the next one", "Once one leak is fixed, go back to the checklist and pick the next."],
  ["Ask about another part of the business", "Quotes, admin or reporting: post the task and the software you use in the chat."],
] as const;

/**
 * FAQ. Cancel and refund answers approved by Shahzaib on 22 Dec 2026. Never write "no refunds" (ACL).
 * An empty answer is not rendered.
 */
const CANCEL_ANSWER = "Cancel in your Whop account at any time. You stop being charged and keep access until the end of the month you have paid for.";
const REFUND_ANSWER = "Your rights under the Australian Consumer Law always apply. If something is not working, message us and we will sort it out.";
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
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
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
        kicker="Learn"
        title={LEARN_PROMISE}
        lead="Plain-English guides and tools on using AI, including Claude, in real business work. Written by Shahzaib, who builds these systems for clients. Start free. Join the members’ room when you want answers to your own questions."
        actions={<>
          <Link href="#start" className="agency-button" data-cta="learn-start" data-cta-placement="community-hero">Start free <span aria-hidden="true">↓</span></Link>
          <SecondaryLink href="#included">See the members’ room</SecondaryLink>
        </>}
      >
        <FounderRow />
      </PageHero>
      <section className="agency-wrap agency-section" id="start" aria-labelledby="start-heading">
        <p className="kicker">Free, no email needed</p>
        <h2 id="start-heading" data-reveal>Pick where you are starting from.</h2>
        <div className="learn-doors">
          <section className="glass" data-reveal>
            <h3>I run a business</h3>
            <p>See where enquiries and quotes slip, and what it costs.</p>
            <ul>
              <li><Link href="/tools/scorecard" data-cta="learn-owner" data-cta-placement="community-doors">Take the Enquiry Leak Scorecard <span aria-hidden="true">→</span></Link></li>
              <li><Link href="/tools/missed-call-calculator">Work out what missed calls cost <span aria-hidden="true">→</span></Link></li>
              <li><Link href="/how-it-works">Or have it done for you <span aria-hidden="true">→</span></Link></li>
            </ul>
          </section>
          <section className="glass" data-reveal style={{ ["--d" as string]: "80ms" }}>
            <h3>I want to learn it myself</h3>
            <p>For people who want to learn it and set it up themselves, whether or not you own the business.</p>
            <ul>
              <li><Link href="/blog" data-cta="learn-self" data-cta-placement="community-doors">Read the guides <span aria-hidden="true">→</span></Link></li>
              <li><Link href="/tools">Use the free tools <span aria-hidden="true">→</span></Link></li>
              <li><Link href="#included">Ask your own questions in the members’ room <span aria-hidden="true">→</span></Link></li>
            </ul>
          </section>
        </div>
        <p className="offer-fine">{CLAUDE_NOTE}</p>
      </section>
      <div className="agency-wrap detail-list">
        <section id="included" data-reveal>
          <h2>The members’ room: {COMMUNITY_PROMISE.charAt(0).toLowerCase()}{COMMUNITY_PROMISE.slice(1)}</h2>
          <p>The bajwaa.dev Community on Whop is A$29 a month, cancel any time. The ready-made material is written for owners and starts with enquiries. The chat takes questions about using AI in any part of your work.</p>
          <p><CommunityButton placement="community-room" /></p>
        </section>
        <section data-reveal>
          <h2>Why join</h2>
          <ul className="check-list">{whyJoin.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
        <section data-reveal>
          <h2>Who the community is for</h2>
          <p>Owners, managers and staff of Australian businesses who want to understand and use AI themselves, including owners with fewer than 5 staff who are not ready to pay for a setup. Trades, clinics and builders will find the most ready-made material.</p>
          <p>Who it is not for: owners who want it built and running for them. Book the free call for that instead.</p>
        </section>
        <section data-reveal>
          <h2>Why learn AI on your own business</h2>
          <p>AI is easier to judge once you have used it on a real problem. Members start with enquiries, because that is where the checklist starts, and fix one leak at a time in the software they already run. Owners who understand the tools make better calls on what to automate, what to leave alone and what is worth paying someone to build.</p>
          <p>I answer the questions in the chat myself. If something you ask about is worth building properly, I will say so, and if it is not, I will say that too.</p>
        </section>
        <section data-reveal>
          <h2>What members get today</h2>
          <ul className="check-list">{included.map(([status, item]) => <li key={item}><span className={status === "Today" ? "status-tag" : "status-tag status-tag-soon"}>{status}</span> {item}</li>)}</ul>
          <p>The seven leaks the checklist covers: the missed call, the slow form reply, the closed office, the routing gap, the booking handoff, the forgotten quote and the invisible lead.</p>
        </section>
        <section data-reveal>
          <h2>How a week in the community works</h2>
          <ol className="check-list">{week.map(([title, copy]) => <li key={title}><strong>{title}.</strong> {copy}</li>)}</ol>
        </section>
        <section data-reveal>
          <h2>Free before you join</h2>
          <p>You do not need to be a member to take the <Link href="/tools/scorecard">Enquiry Leak Scorecard</Link>, use the <Link href="/tools/missed-call-calculator">missed-call calculator</Link> and the other <Link href="/tools">free tools</Link>, or read the <Link href="/blog">guides</Link>. They are free for everyone.</p>
        </section>
        <section data-reveal>
          <h2>When you want it done instead</h2>
          <p>If you decide you would rather have it done, that path starts with the free 20-minute call, then setup for A$3,500 fixed, then A$490 a month if we keep running it. Membership is not required. <Link href="/pricing">See pricing</Link>.</p>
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
