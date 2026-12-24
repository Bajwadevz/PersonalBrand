import Link from "next/link";
import { OfferPath } from "@/components/Agency";
import { renderInline, plainText } from "@/components/pages/topic/inline";
import { BUILD_UNIT, CLAUDE_NOTE, OFFER_LIMITS } from "@/lib/offers";
import "./pricing.css";

// Offer reset (25 December 2026). Every price and timing restates the glossary; nothing here is new.
const included = [
  "One enquiry form or page, and one inbox, connected to your job or customer software.",
  "An acknowledgement for every enquiry, in your wording.",
  "Three quote follow-ups on a schedule, which stop when the customer replies.",
  "Follow-ups go only to people who asked you for a quote, name your business and stop when asked. Nothing promotional is added.",
  "A sweep of open quotes from the last 90 days, with follow-ups drafted for your approval.",
  "A weekly list of open quotes and the ones that need a call.",
  "One staff session, a written guide and the first 30 days of running.",
] as const;
const notIncluded = [
  "Phone answering, ads, cold outreach or a full website.",
  "A second inbox or a second system (quoted as a change).",
  "Software subscriptions and usage fees, which you pay to each vendor.",
  "Writing or pricing your quotes.",
] as const;
const running = [
  "A weekly check that enquiries were acknowledged and follow-ups went out.",
  "Fixes when a connected tool changes a field, a limit or its API.",
  "Your weekly open-quote list.",
  "One small improvement a month.",
] as const;

/** The four priced steps, drawn as the offer path. */
export function PricePath() {
  return (
    <section className="agency-wrap agency-section" aria-labelledby="ladder-heading">
      <p className="kicker">The four steps</p>
      <h2 id="ladder-heading" data-reveal>Four steps. Two prices.</h2>
      <OfferPath />
      <p className="topic-note">All prices are in Australian dollars. No GST is charged while we are not GST registered.</p>
    </section>
  );
}

/** What setup includes, with the FAQ beside it from 1024px. */
export function IncludedAndFaq({ faq }: { faq: [string, string][] }) {
  return (
    <section className="agency-wrap agency-section price-audit-row" id="included" aria-labelledby="included-heading">
      <div className="price-audit glass" data-reveal>
        <span className="price-beam" data-ambient aria-hidden="true" />
        <p className="kicker">Setup</p>
        <h2 id="included-heading" className="price-audit-title">Enquiry and Quote Follow-Up</h2>
        <p className="price-step-price">A$3,500 fixed price</p>
        <p>Built in the software you already use. Planned over three weeks from payment and access. Timing depends on your access and testing.</p>
        <ul className="check-list">{included.map(item => <li key={item}>{item}</li>)}</ul>
        <h3>Not included</h3>
        <ul className="cross-list">{notIncluded.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="topic-note">{OFFER_LIMITS}</p>
      </div>
      <div>
        <h2 id="faq" data-reveal>Questions people ask</h2>
        <div className="agency-faq topic-faq">
          {faq.map(([q, a]) => <details key={q} open><summary>{plainText(q)}</summary><p>{renderInline(a)}</p></details>)}
        </div>
      </div>
    </section>
  );
}

/** The monthly service, and the other work we still take on. */
export function RunningAndOther() {
  return (
    <section className="agency-wrap agency-section" id="running" aria-labelledby="running-heading">
      <p className="kicker">After the first 30 days</p>
      <h2 id="running-heading" data-reveal>We keep running it, or you take over.</h2>
      <ul className="price-examples">
        <li className="glass" data-reveal>
          <h3>We run it</h3>
          <p className="price-step-price">A$490 a month</p>
          <ul className="check-list">{running.map(item => <li key={item}>{item}</li>)}</ul>
          <p>Cancel any month. Billing stops at the end of the month you have paid for. The system sends the messages. We check it weekly and fix faults on business days.</p>
        </li>
        <li className="glass" data-reveal style={{ ["--d" as string]: "80ms" }}>
          <h3>You run it</h3>
          <p className="price-step-price">A$0 a month to us</p>
          <p>Everything sits in accounts you own, with a written guide. You pay only your software vendors. Come back to us any time.</p>
        </li>
      </ul>
      <p className="topic-note">Need something else? Other builds start at A$3,500 for {BUILD_UNIT}. Not sure where to start? The <Link className="topic-a" href="/ai-operations-audit">AI Operations Audit</Link> is A$1,000 fixed price. See <Link className="topic-a" href="/ai-implementation">all eight areas</Link>.</p>
      <p className="topic-note">{CLAUDE_NOTE}</p>
    </section>
  );
}
