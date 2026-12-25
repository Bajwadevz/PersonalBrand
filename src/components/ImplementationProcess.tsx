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
    summary: "Walk me through how your team works today and the software you use.",
    outcomes: ["Which three workflows to start with", "An honest yes or no"],
  },
  {
    title: "Team AI Setup",
    price: "A$3,500 fixed price",
    scope: "Planned over three weeks",
    Icon: Workflow,
    summary: "I set up Claude for your team, connect up to two tools and build three workflows on your real work.",
    outcomes: ["One recorded staff session", "A guide for each workflow"],
  },
  {
    title: "First 30 days",
    price: "Included",
    scope: "After the staff session",
    Icon: ClipboardList,
    summary: "A weekly check-in while your team uses it on real work.",
    outcomes: ["Workflows adjusted to fit", "Fixes on business days"],
  },
  {
    title: "Monthly improvement",
    price: "Optional, A$490 a month",
    scope: "Cancel any month",
    Icon: Headphones,
    summary: "One new workflow or improvement a month, or run it yourself with the guides.",
    outcomes: ["Staff questions answered", "Fixes when a tool changes"],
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
