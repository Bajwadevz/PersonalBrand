import Link from "next/link";
import { COMMUNITY_URL } from "@/lib/site-identity";
import { MAX_SCORE, type Result } from "@/lib/scorecard";

/**
 * The result panel, shared by the client stepper and the no-JS server render. No hooks and no
 * server-only imports: the call label comes in as a prop from the page.
 */
export default function ScorecardResult({ result, callLabel, headingId = "scorecard-result-title", focusable = false }: {
  result: Result; callLabel: string; headingId?: string; focusable?: boolean;
}) {
  const call = (primary: boolean) => <Link key="call" href="/contact#book" className={primary ? "agency-button" : "hero-secondary"} data-cta="call" data-cta-placement={`scorecard-${result.band}`}>{callLabel} <span aria-hidden="true">{primary ? "↗" : "→"}</span></Link>;
  const calculator = (primary: boolean) => <Link key="calc" href="/tools/missed-call-calculator" className={primary ? "agency-button" : "hero-secondary"} data-cta="missed-call-calculator" data-cta-placement={`scorecard-${result.band}`}>Work out what missed calls cost <span aria-hidden="true">→</span></Link>;
  const actions = result.band === "a"
    ? [call(true), <Link key="enq" href="/ai-implementation#enquiries" className="hero-secondary" data-cta="areas-enquiries" data-cta-placement="scorecard-a">See how we fix enquiries <span aria-hidden="true">→</span></Link>]
    : result.band === "c"
      ? [<a key="community" href={COMMUNITY_URL} target="_blank" rel="noopener noreferrer" className="agency-button" data-cta="community" data-cta-placement="scorecard-c">Join the community <span aria-hidden="true">↗</span><span className="sr-only"> (opens Whop in a new tab)</span></a>, calculator(false)]
      : [calculator(true), call(false)];
  return (
    <div className="scorecard-result glass">
      <p className="kicker">Your result</p>
      <h2 id={headingId} tabIndex={focusable ? -1 : undefined}>
        <span className="scorecard-score">{result.score}<small> / {MAX_SCORE}</small></span>
        <span className="scorecard-band">Band {result.band.toUpperCase()}. {result.bandText}</span>
      </h2>
      {result.note && <p className="scorecard-note">{result.note}</p>}
      <h3>Your top two enquiry leaks</h3>
      <ol className="scorecard-leaks">
        {result.leaks.map(leak => <li key={leak.leak}><strong>{leak.leak}.</strong> {leak.line}</li>)}
      </ol>
      <h3>Suggested next step</h3>
      <div className="hero-actions scorecard-actions">{actions}</div>
    </div>
  );
}
