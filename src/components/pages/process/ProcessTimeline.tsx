import Link from "next/link";
import TimelineDriver from "./TimelineDriver";

type Phase = {
  id: string;
  title: string;
  price: string;
  timing: string;
  summary: string;
  you: string[];
  we: string[];
  get: string[];
  link?: [string, string];
};

const phases: Phase[] = [
  {
    id: "discover",
    title: "Free 20-minute call",
    price: "Free",
    timing: "20 minutes. We reply within one business day to confirm a time",
    summary: "A short video call about one recurring task that costs your team time.",
    you: ["Bring one task and the software it touches"],
    we: ["Say plainly if it is not worth fixing"],
    get: ["An honest answer and a clear next step"],
  },
  {
    id: "audit",
    title: "AI Operations Audit",
    price: "A$1,000 fixed price",
    timing: "About five business days once payment, intake and access are complete",
    summary: "One team and up to two workflows, ending in a written plan you keep either way.",
    you: ["Share examples and join two working sessions"],
    we: ["Map the handoffs and check what your software allows"],
    get: ["Workflow maps and a costed first build"],
    link: ["See the full audit scope", "/ai-operations-audit"],
  },
  {
    id: "implement",
    title: "Build",
    price: "From A$3,500",
    timing: "Fixed quote first, then usually 2 to 6 weeks",
    summary: "We build and test one agreed workflow inside the software you already use.",
    you: ["Approve the written scope and test real examples"],
    we: ["Build, connect and document it, with a human check where it matters"],
    get: ["A tested workflow running in accounts you own"],
  },
  {
    id: "support-step",
    title: "Support",
    price: "Optional, from A$490 a month",
    timing: "Monthly, after handover",
    summary: "Monitoring and fixes for the workflows in your agreement.",
    you: ["Tell us when something looks wrong"],
    we: ["Fix breakages when a tool or data changes"],
    get: ["Someone accountable for keeping it running"],
    link: ["What support covers", "#support"],
  },
];

const columns = [["you", "What you do"], ["we", "What we do"], ["get", "What you get"]] as const;

/** The definitive four-step process: a vertical line drawn by scroll with the active step highlighted. */
export default function ProcessTimeline() {
  return (
    <ol className="hiw-timeline" data-timeline aria-label="Engagement steps">
      <li className="hiw-rail" aria-hidden="true"><span /><TimelineDriver /></li>
      {phases.map((p, i) => (
        <li key={p.id} id={p.id} className="hiw-step" data-step>
          <div className="hiw-node" aria-hidden="true"><span>{String(i + 1).padStart(2, "0")}</span></div>
          <div className="hiw-step-body">
            <header className="hiw-step-head">
              <p className="hiw-step-n">Step {String(i + 1).padStart(2, "0")}</p>
              <h3>{p.title}</h3>
              <p className="hiw-step-summary">{p.summary}</p>
            </header>
            <dl className="hiw-meta">
              <div><dt>Price</dt><dd>{p.price}</dd></div>
              <div><dt>Timing</dt><dd>{p.timing}</dd></div>
            </dl>
            <div className="hiw-cols">
              {columns.map(([key, label]) => (
                <div key={key}>
                  <h4>{label}</h4>
                  <ul>{p[key].map(item => <li key={item}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
            {p.link && <Link className="hiw-step-link" href={p.link[1]}>{p.link[0]} <span aria-hidden="true">→</span></Link>}
          </div>
        </li>
      ))}
    </ol>
  );
}
