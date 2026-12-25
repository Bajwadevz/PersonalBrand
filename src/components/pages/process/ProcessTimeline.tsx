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
    timing: "20 minutes. I aim to reply within one business day to confirm a time",
    summary: "A short video call about how your team works today.",
    you: ["Tell me what your team spends time on and what software you use"],
    we: ["Say plainly whether a setup is worth it for you"],
    get: ["An honest answer, and a written scope with the fixed price if it fits"],
  },
  {
    id: "implement",
    title: "Team AI Setup",
    price: "A$3,500 fixed price",
    timing: "Planned over three weeks from payment and access",
    summary: "I set up Claude, connect your tools, build three workflows and train your staff.",
    you: ["Choose the three workflows, give access and join one 90-minute session"],
    we: ["Set it up, build and test each workflow, and write the guides and the policy"],
    get: ["A working setup in accounts you own, and staff who have been shown how to use it"],
    link: ["What the setup includes", "/pricing#included"],
  },
  {
    id: "first-30-days",
    title: "First 30 days",
    price: "Included",
    timing: "The 30 days after the staff session",
    summary: "A weekly check-in while your team uses it on real work.",
    you: ["Tell me what is working and what is not"],
    we: ["Fix and adjust the workflows on business days"],
    get: ["Workflows that fit how your team really works"],
  },
  {
    id: "support-step",
    title: "I keep improving it",
    price: "Optional, A$490 a month",
    timing: "Monthly. Cancel any month",
    summary: "One new workflow or improvement a month, for as long as you want it.",
    you: ["Send requests and staff questions"],
    we: ["Build the next workflow and aim to answer within two Australian business days"],
    get: ["Someone to ask when a tool changes"],
    link: ["What the monthly service covers", "#support"],
  },
];

const columns = [["you", "What you do"], ["we", "What I do"], ["get", "What you get"]] as const;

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
