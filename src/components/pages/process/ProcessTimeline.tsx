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
    summary: "A short video call about how enquiries and quotes are handled today.",
    you: ["Tell us roughly how many quotes go out and who chases them"],
    we: ["Confirm we can connect to your software, and say plainly if it is not worth fixing"],
    get: ["An honest answer, and a written scope with the fixed price if it fits"],
  },
  {
    id: "implement",
    title: "Setup",
    price: "A$3,500 fixed price",
    timing: "Planned over three weeks from payment and access. Timing depends on your access and testing",
    summary: "We connect one form and one inbox to your software, then set up the replies and the three quote follow-ups.",
    you: ["Approve the wording, give access and test real examples. About two hours"],
    we: ["Build it, sweep the last 90 days of open quotes and test it against the agreed list"],
    get: ["A tested system in accounts you own, a guide and a staff session"],
    link: ["What setup includes", "/pricing#included"],
  },
  {
    id: "first-30-days",
    title: "First 30 days, run by us",
    price: "Included",
    timing: "The 30 days after it goes live",
    summary: "We watch it on real enquiries and quotes and adjust what needs adjusting.",
    you: ["Read the weekly list and call the quotes it flags"],
    we: ["Check it each week and fix faults on business days"],
    get: ["A weekly list of open quotes, and a count of enquiries acknowledged and follow-ups sent"],
  },
  {
    id: "support-step",
    title: "We keep running it",
    price: "Optional, A$490 a month",
    timing: "Monthly. Cancel any month",
    summary: "The same weekly check and list, for as long as you want it.",
    you: ["Tell us when something looks wrong"],
    we: ["Fix it when a tool or your data changes, and make one small improvement a month"],
    get: ["Someone accountable for the follow-up being done"],
    link: ["What the monthly service covers", "#support"],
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
