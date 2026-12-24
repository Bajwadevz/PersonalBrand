import Link from "next/link";
import { ClipboardList, Headphones, MessagesSquare, Workflow } from "lucide-react";
import { CallLink } from "./Agency";
import ScrollProgress from "./motion/ScrollProgress";

// The four steps of the core offer (docs/journey/GLOSSARY.md), in the same words as OFFER_STEPS.
const phases = [
  {
    title: "Free 20-minute call",
    price: "Free",
    scope: "20 minutes",
    Icon: MessagesSquare,
    summary: "Walk us through how enquiries and quotes are handled today, and the software involved.",
    outcomes: ["We confirm we can connect to your software", "An honest yes or no"],
  },
  {
    title: "Setup",
    price: "A$3,500 fixed price",
    scope: "Planned over three weeks",
    Icon: Workflow,
    summary: "We connect one form and one inbox, then set up the replies and three quote follow-ups in wording you approve.",
    outcomes: ["Tested against a list we agree first", "A guide and a staff session"],
  },
  {
    title: "First 30 days, run by us",
    price: "Included",
    scope: "After it goes live",
    Icon: ClipboardList,
    summary: "We check it each week on real enquiries and quotes and fix what needs fixing.",
    outcomes: ["A weekly list of open quotes", "Faults fixed on business days"],
  },
  {
    title: "We keep running it",
    price: "Optional, A$490 a month",
    scope: "Cancel any month",
    Icon: Headphones,
    summary: "The same weekly check and list for as long as you want it, or run it yourself with the guide.",
    outcomes: ["Fixes when a connected tool changes", "One small improvement a month"],
  },
];

export default function ImplementationProcess({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className="blueprint-band process-band" id="implementation-process" aria-labelledby="process-heading">
      <div className="agency-wrap agency-section">
        <p className="kicker">How it works</p>
        <h2 id="process-heading" data-reveal>From first call to working system.</h2>
        <p className="section-lead">Start with one process. See the scope and price at each step before you decide to proceed.</p>
        <ol className="process-grid" role="list" data-progress-root>
          <li className="process-track" aria-hidden="true"><span /><ScrollProgress steps={phases.length} /></li>
          {phases.map(({ title, price, scope, Icon, summary, outcomes }, index) => (
            <li className="process-step glass-blueprint" key={title}>
              <div className="process-step-marker"><Icon size={21} aria-hidden="true" /><span>Step {index + 1}</span></div>
              <h3>{title}</h3>
              <p className="process-price">{price}</p>
              <p className="process-scope">{scope}</p>
              <p>{summary}</p>
              {detailed && <ul>{outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}</ul>}
            </li>
          ))}
        </ol>
        <div className="process-next" data-reveal>
          <div>
            <h3>What happens on the first call?</h3>
            <p>Bring one task that slows your team down. We’ll talk through it and agree on a next step.</p>
          </div>
          <div className="process-actions">
            <CallLink />
            <Link href={detailed ? "/ai-operations-audit" : "/how-it-works"}>
              {detailed ? "See the audit scope" : "See the full process"} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
