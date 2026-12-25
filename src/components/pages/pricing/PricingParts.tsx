import Link from "next/link";
import { OfferPath } from "@/components/Agency";
import { renderInline, plainText } from "@/components/pages/topic/inline";
import { BUILD_UNIT, CLAUDE_NOTE, OFFER_LIMITS, SETUP_INCLUDES } from "@/lib/offers";
import "./pricing.css";

// Zero-based rethink (25 December 2026). Every price and timing restates the glossary; nothing here is new.
const notIncluded = [
  "Your Claude subscription, billed to you by Anthropic.",
  "More than 10 staff, three workflows or two connected tools (quoted before you pay).",
  "Custom software, websites, ads or phone answering.",
] as const;
const running = [
  "One new workflow or one improvement each month.",
  "Staff questions. I aim to answer within two Australian business days.",
  "Fixes when Claude or a connected tool changes.",
  "A short monthly note on what changed.",
] as const;

/** The four priced steps, drawn as the offer path. */
export function PricePath() {
  return (
    <section className="agency-wrap agency-section" aria-labelledby="ladder-heading">
      <p className="kicker">The four steps</p>
      <h2 id="ladder-heading" data-reveal>Four steps. Two prices.</h2>
      <OfferPath />
      <p className="topic-note">Prices are in Australian dollars. No GST is charged while I am not GST registered.</p>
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
        <h2 id="included-heading" className="price-audit-title">Team AI Setup</h2>
        <p className="price-step-price">A$3,500 fixed price</p>
        <p>Planned over three weeks from payment and access. Half to start, half when the three workflows pass the checks we agree. The first 30 days of weekly check-ins are included.</p>
        <ul className="check-list">{SETUP_INCLUDES.map(item => <li key={item}>{item}</li>)}</ul>
        <h3>Not included</h3>
        <ul className="cross-list">{notIncluded.map(item => <li key={item}>{item}</li>)}</ul>
        <p className="topic-note">{OFFER_LIMITS}</p>
      </div>
      <div>
        <h2 id="faq" data-reveal>Questions people ask</h2>
        <div className="agency-faq topic-faq">
          {faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{plainText(q)}</summary><p>{renderInline(a)}</p></details>)}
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
      <h2 id="running-heading" data-reveal>I keep improving it, or you take over.</h2>
      <ul className="price-examples">
        <li className="glass" data-reveal>
          <h3>I keep improving it</h3>
          <p className="price-step-price">A$490 a month</p>
          <ul className="check-list">{running.map(item => <li key={item}>{item}</li>)}</ul>
          <p>Cancel any month. Billing stops at the end of the month you have paid for.</p>
        </li>
        <li className="glass" data-reveal style={{ ["--d" as string]: "80ms" }}>
          <h3>You run it</h3>
          <p className="price-step-price">A$0 a month to me</p>
          <p>Everything sits in accounts you own, with the guides and the recording. You pay only your software vendors.</p>
        </li>
      </ul>
      <p className="topic-note">Need something custom? Other builds start at A$3,500 for {BUILD_UNIT}. Not sure where to start? The <Link className="topic-a" href="/ai-operations-audit">AI Operations Audit</Link> is A$1,000 fixed price. See <Link className="topic-a" href="/ai-implementation">all eight areas</Link>.</p>
      <p className="topic-note">{CLAUDE_NOTE}</p>
    </section>
  );
}
