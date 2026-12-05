import Link from "next/link";
import "./not-ready.css";

const links = {
  calculator: {
    cta: "not-ready-calculator",
    href: "/tools/missed-call-calculator",
    label: "Work out what missed calls cost you",
    note: "A free calculator. Use your own numbers; no email needed.",
  },
  checklist: {
    cta: "not-ready-checklist",
    href: "/blog/ai-operations-audit-checklist-australia",
    label: "Read the AI Operations Audit checklist",
    note: "What to gather first, and what a good audit should answer.",
  },
} as const;

/**
 * The "not ready yet" step that sits beside the free 20-minute call. Both links always
 * show; `variant` puts the one that matches the page first (the calculator on trades and
 * receptionist pages, the checklist elsewhere). `placement` is a short analytics label
 * sent with cta_click as data-cta-placement, for example "contact", "blog" or "topic".
 */
export default function NotReady({ variant = "checklist", placement }: { variant?: "calculator" | "checklist"; placement: string }) {
  const order = variant === "calculator" ? [links.calculator, links.checklist] : [links.checklist, links.calculator];
  const id = `not-ready-${placement}`;
  return <aside className="not-ready" aria-labelledby={id}>
    <h2 id={id}>Not ready to talk yet?</h2>
    <p>Start on your own. There is nothing to sign up for.</p>
    <ul>
      {order.map(link => <li key={link.cta}>
        <Link href={link.href} data-cta={link.cta} data-cta-placement={placement}>{link.label} <span aria-hidden="true">→</span></Link>
        <span>{link.note}</span>
      </li>)}
    </ul>
  </aside>;
}
