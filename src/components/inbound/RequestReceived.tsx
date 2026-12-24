import Link from "next/link";
import { agencyEmail } from "@/lib/discovery";
import { callTimeLabel, timeZoneLabel, type CallRequest } from "@/lib/scheduling";

/** Success state shared by the JavaScript and no-JavaScript paths. */
export default function RequestReceived({ duplicate = false, request, calendar }: { duplicate?: boolean; request?: CallRequest | null; calendar?: string | null }) {
  const zone = request && (request.timezone === "Other" ? request.timezoneOther || "your time zone" : timeZoneLabel(request.timezone));
  return <div className="request-received">
    <p className="kicker">{duplicate ? "Already received" : "Request received"}</p>
    <h2 tabIndex={-1} id="request-received-title">{duplicate ? "We already have this request" : "Your call request is in"}</h2>
    {request && request.times.length > 0 && <div className="received-times">
      <p>You asked for a call at one of these times ({zone}):</p>
      <ul>{request.times.map(time => <li key={time}>{callTimeLabel(time)}</li>)}</ul>
    </div>}
    {request?.anyTime && request.times.length === 0 && <div className="received-times">
      <p>You said any time this week suits ({zone}).</p>
    </div>}
    <h3>What happens next</h3>
    <ol className="next-steps">
      <li>Shahzaib reads your note himself.</li>
      <li>We aim to reply within one business day (AEST/AWST) to confirm a time with a video-call link, or suggest another time if yours do not work.</li>
      <li>On the 20-minute call we look at your enquiries and quotes together. If it fits, you get a written scope and the fixed price; if not, we’ll tell you that too.</li>
    </ol>
    <p>To get the most from the call, note how often the task happens, roughly how long it takes and which tools it touches.</p>
    <p>Curious what comes after the call? <Link href="/pricing#included" data-cta="confirmation-pricing">See what the A$3,500 setup includes</Link>.</p>
    {calendar && <p>Prefer to lock in a time now? <a href={calendar} data-discovery-calendar target="_blank" rel="noopener noreferrer">Pick a time on the calendar</a>.</p>}
    <p>No reply after a business day, or need to change something? Email <a href={`mailto:${agencyEmail}?subject=Free%20call%20request`}>{agencyEmail}</a>.</p>
  </div>;
}
