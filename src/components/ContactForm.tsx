"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { agencyEmail, anyTimeValue, heardFromOptions, teamSizes } from "@/lib/discovery";
import { firstCampaign, funnelEvent, leadSource } from "@/lib/funnel-events";
import { frequencies, systemOptions, type CallRequest } from "@/lib/scheduling";
import CallTimePicker from "./inbound/CallTimePicker";
import RequestReceived from "./inbound/RequestReceived";

const messages: Record<string, string> = {
  invalid: "Please check the form: your name, a valid email, a line about the task, a call time (any time, or 1 to 3 windows), your time zone and (if given) a full website address.",
  limited: "Too many requests in a short period. Please try again in ten minutes or email us directly.",
  unavailable: "We couldn’t confirm your request was received. Please try again, or email us directly so it isn’t lost.",
};
const known = new Set(["saved", "duplicate", ...Object.keys(messages)]);

export default function ContactForm({ initialState = "", initialRequest = null, calendar = null, title = "Request a free 20-minute call", kicker }: {
  initialState?: string; initialRequest?: CallRequest | null; calendar?: string | null; title?: string; kicker?: string;
}) {
  const [state, setState] = useState(known.has(initialState) ? initialState : "");
  const [request, setRequest] = useState<CallRequest | null>(initialRequest);
  const [timesError, setTimesError] = useState("");
  const started = useRef(false);
  const sending = useRef(false);
  const panel = useRef<HTMLDivElement>(null);
  const complete = state === "saved" || state === "duplicate";

  useEffect(() => {
    // Move focus to the outcome so keyboard and screen-reader users hear it.
    if (complete) panel.current?.querySelector<HTMLElement>("#request-received-title")?.focus();
    else if (messages[state]) panel.current?.querySelector<HTMLElement>(".enquiry-status")?.focus();
  }, [state, complete]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const data = new FormData(event.currentTarget);
    const times = data.getAll("times").map(String);
    if (times.length === 0) {
      setTimesError("Tap “Any time this week” or choose up to three time windows.");
      event.currentTarget.querySelector<HTMLInputElement>("input[name=times]")?.focus();
      return;
    }
    setTimesError("");
    sending.current = true;
    setState("sending");
    const fields = new URLSearchParams();
    for (const [key, value] of data) fields.append(key, String(value));
    for (const [key, value] of Object.entries(firstCampaign())) fields.set(key, value);
    const source = leadSource();
    if (source.from_cta) fields.set("from_cta", source.from_cta);
    if (source.from_page) fields.set("from_page", source.from_page);
    try {
      const response = await fetch("/api/leads", { method: "POST", headers: { Accept: "application/json" }, body: fields });
      const result = await response.json();
      const recognised = typeof result?.state === "string" && known.has(result.state);
      const unconfirmed = !response.ok && (result?.state === "saved" || result?.state === "duplicate");
      const status = recognised && !unconfirmed ? result.state : "unavailable";
      if (status === "saved" || status === "duplicate") {
        // "Any time this week" has no window to repeat back, so it is shown as its own line.
        setRequest({ anyTime: times.includes(anyTimeValue), times: times.filter(time => time !== anyTimeValue), timezone: String(data.get("timezone") ?? ""), timezoneOther: String(data.get("timezoneOther") ?? "").trim() });
      }
      setState(status);
      if (status === "saved") funnelEvent("lead_form_submit_success", leadSource());
      else if (status !== "duplicate") funnelEvent("lead_form_submit_error", { reason: status });
    } catch { setState("unavailable"); funnelEvent("lead_form_submit_error", { reason: "network" }); }
    finally { sending.current = false; }
  }

  return <div className="enquiry-panel" id="enquiry" ref={panel}>
    {complete && <RequestReceived duplicate={state === "duplicate"} request={request} calendar={calendar} />}
    {!complete && <>
      <p className="kicker">{kicker ?? (calendar ? "Or request a time" : "Request a call")}</p>
      <h2>{title}</h2>
      <p>Tell us when suits you and how quotes are handled today. Please leave out passwords, customer records and confidential files.</p>
      <div role="alert">{messages[state] && <p className="enquiry-status enquiry-error" tabIndex={-1}>{messages[state]} <a href={`mailto:${agencyEmail}?subject=Free%20call%20request`}>{agencyEmail}</a></p>}</div>
      <form action="/api/leads" method="post" onSubmit={submit} onFocus={() => {
        if (!started.current) { started.current = true; funnelEvent("lead_form_start"); }
      }}>
        <div className="enquiry-fields">
          <label>Your name<input required maxLength={100} autoComplete="name" name="name" /></label>
          <label>Email<input required type="email" maxLength={254} autoComplete="email" name="email" /></label>
        </div>
        <label>What happens now after an enquiry comes in or a quote goes out?<textarea required minLength={10} maxLength={2000} name="problem" rows={4}
          placeholder="For example, quotes go out from ServiceM8 and nobody chases them unless I remember." /></label>
        <CallTimePicker error={timesError} onChange={times => { if (times.length) setTimesError(""); }} />
        <label>How did you hear about us? (optional)<select name="heardFrom" defaultValue=""><option value="">Choose one</option>
          {heardFromOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        <details className="enquiry-more">
          <summary>Add detail (optional): your business, systems and how often</summary>
          <div className="enquiry-fields">
            <label>Company (optional)<input maxLength={150} autoComplete="organization" name="company" /></label>
            <label>Country or region (optional)<input maxLength={100} autoComplete="country-name" name="region" placeholder="Australia" /></label>
            <label>Approximate team size (optional)<select name="teamSize" defaultValue=""><option value="">Select a size</option>
              {teamSizes.map(value => <option key={value}>{value}</option>)}</select></label>
            <label>Website (optional)<input type="url" maxLength={500} autoComplete="url" name="website" placeholder="https://" /></label>
          </div>
          <fieldset className="chip-set">
            <legend>Which systems are involved?</legend>
            <div className="chips">{systemOptions.map(system => <label key={system} className="chip">
              <input type="checkbox" name="systems" value={system} /><span>{system}</span></label>)}</div>
          </fieldset>
          <fieldset className="chip-set">
            <legend>How often does this task happen?</legend>
            <div className="chips">{frequencies.map(([value, label]) => <label key={value} className="chip">
              <input type="radio" name="frequency" value={value} /><span>{label}</span></label>)}</div>
          </fieldset>
          <label>Other software (optional)<input maxLength={240} name="software" placeholder="For example, Tradify or Airtable" /></label>
        </details>
        <div hidden aria-hidden="true"><label>Fax<input name="fax" tabIndex={-1} autoComplete="off" /></label></div>
        <label className="enquiry-consent"><input required type="checkbox" value="yes" name="consent" /><span>I agree to be contacted about this request and have read the <Link href="/privacy">privacy notice</Link>.</span></label>
        {!calendar && <p className="request-note" id="request-note">This sends a <strong>request</strong>, not a confirmed booking. Shahzaib replies by email to confirm a time.</p>}
        <button type="submit" disabled={state === "sending"} aria-describedby={calendar ? undefined : "request-note"} className="agency-button">{state === "sending" ? "Sending…" : "Send my call request"}</button>
      </form>
    </>}
  </div>;
}
