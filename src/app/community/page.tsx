import Link from "next/link";
import { Closing, CommunityButton, PageHero, SecondaryLink } from "@/components/Agency";
import { pageMetadata } from "@/lib/page-metadata";
import { CLAUDE_NOTE, communityServiceSchema, LEARN_PROMISE } from "@/lib/offers";
import { FounderRow } from "@/components/brand/Founder";
import { SITE_ORIGIN } from "@/lib/site-identity";

// The learning path (zero-based rethink, 25 December 2026): the second door. Free material first, for anyone who
// wants the skill themselves, then the members' room on Whop (A$29 a month). List only what exists today, in
// glossary wording (docs/journey/GLOSSARY.md, "Community"). No member counts, no scarcity, no countdowns.
// Text budget: under 550 words in the page body.
export const metadata = pageMetadata(
  "/community",
  "Learn to use AI at work: free guides, tools and a members' room",
  "Free plain-English guides, a prompt library and tools on using AI in real work, written by Shahzaib Bajwa. The members' room is A$29 a month.",
);

// Round 2 spec 5.6: each item carries a status tag. Nothing "From January 2027" is listed as available today.
const included = [
  ["Today", "A members' chat where you can ask about using AI in any part of your work."],
  ["Today", "Answers to your questions within two Australian business days."],
  ["Today", "The 7 Leaks checklist and 10 text scripts that book jobs, written for owners."],
  ["From January 2027", "Build-along breakdowns."],
] as const;

const freePath = [
  ["01", "Start with the basics", "What AI is good at in a small business, and what to leave alone.", "/blog/ai-use-cases-small-business-australia", "Read the guide"],
  ["02", "Copy a prompt", "Prompts for real office jobs, ready to paste and change.", "/tools/prompt-library", "Open the prompt library"],
  ["03", "Find your first workflow", "Answer a few questions and see which job to set up first.", "/tools/workflow-finder", "Try the workflow finder"],
] as const;

/**
 * FAQ. Cancel and refund answers approved by Shahzaib on 22 Dec 2026. Never write "no refunds" (ACL).
 * An empty answer is not rendered.
 */
const CANCEL_ANSWER = "Cancel in your Whop account at any time. You stop being charged and keep access until the end of the month you have paid for.";
const REFUND_ANSWER = "Your rights under the Australian Consumer Law always apply. If something is not working, message us and we will sort it out.";
const faq = ([
  ["Is it done for you?", "No. This page is for people who want to learn it themselves. If you want it set up for your team, request the free 20-minute call instead."],
  ["Do I need to be technical?", "No. The guides are written in plain English, and you can ask in the chat when you get stuck."],
  ["Who answers the questions?", "I do. Shahzaib Bajwa, the founder of bajwaa.dev."],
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
        lead="Plain-English guides and tools on using AI, including Claude, in real work. I write them from what I build and test. No email needed."
        actions={<>
          <Link href="#start" className="agency-button" data-cta="learn-start" data-cta-placement="community-hero">Start free <span aria-hidden="true">↓</span></Link>
          <SecondaryLink href="#included">See the members’ room</SecondaryLink>
        </>}
      >
        <FounderRow />
      </PageHero>
      <section className="agency-wrap agency-section" id="start" aria-labelledby="start-heading">
        <p className="kicker">Free, no email needed</p>
        <h2 id="start-heading" data-reveal>Three steps to start.</h2>
        <ol className="offer-path offer-path-three" aria-label="The free learning path">
          {freePath.map(([n, title, text, href, label], i) => <li key={n} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
            <Link href={href} data-cta="learn-path" data-cta-placement={`community-path-${n}`}>
              <span className="offer-step">{n}</span>
              <span className="offer-label">{title}</span>
              <span className="offer-detail">{text}</span>
              <span className="offer-more">{label} <span aria-hidden="true">→</span></span>
            </Link>
          </li>)}
        </ol>
        <p className="offer-fine">More in the <Link className="underline underline-offset-4" href="/blog">guides</Link> and the <Link className="underline underline-offset-4" href="/tools">free tools</Link>. {CLAUDE_NOTE}</p>
      </section>
      <section className="agency-wrap agency-section" id="included" aria-labelledby="room-heading">
        <p className="kicker">The members’ room</p>
        <h2 id="room-heading" data-reveal>Ask your own questions. A$29 a month.</h2>
        <div className="own-grid">
          <section className="glass" data-reveal aria-labelledby="room-get">
            <h3 id="room-get">What members get</h3>
            <ul className="check-list">{included.map(([status, item]) => <li key={item}><span className={status === "Today" ? "status-tag" : "status-tag status-tag-soon"}>{status}</span> {item}</li>)}</ul>
          </section>
          <section className="glass" data-reveal style={{ ["--d" as string]: "80ms" }} aria-labelledby="room-who">
            <h3 id="room-who">Who it is for</h3>
            <p>Owners, managers and staff who want to use AI themselves. The ready-made material is written for owners.</p>
            <p>Hosted on Whop. Cancel any time.</p>
            <p><CommunityButton placement="community-room" /></p>
          </section>
        </div>
      </section>
      <section className="agency-wrap agency-section" aria-labelledby="learn-faq-heading">
        <h2 id="learn-faq-heading" data-reveal>Questions people ask</h2>
        <div className="agency-faq">
          {faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
        <p className="offer-fine">Want it set up for your team instead? That starts with a free 20-minute call, then A$3,500 fixed. <Link className="underline underline-offset-4" href="/pricing">See pricing</Link></p>
      </section>
      {/* This page is the community path, so the Closing shows only the "Have it built" action. */}
      <Closing offer={false} community={false} notReady={false} placement="community-close" />
    </article>
  );
}
