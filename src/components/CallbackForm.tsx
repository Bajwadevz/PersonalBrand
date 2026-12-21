"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { agencyEmail, callbackLimits, cleanPhone } from "@/lib/discovery";
import { firstCampaign, leadSource, funnelEvent } from "@/lib/funnel-events";
import "@/app/contact/contact.css";

const messages: Record<string, string> = {
  invalid: "Please check the form: your name, a phone number we can call (for example 0412 345 678) and 10 to 300 characters on what you need help with.",
  limited: "Too many requests in a short period. Please try again in ten minutes or email us directly.",
  unavailable: "We couldn’t confirm your request was received. Please try again, or email us directly so it isn’t lost.",
};
const known = new Set(["saved", "duplicate", ...Object.keys(messages)]);
const mailto = `mailto:${agencyEmail}?subject=Call-back%20request`;

/**
 * Short "call me back" request: name, phone and one line. Posts to the same intake as
 * the discovery form (kind=callback), so storage, delivery and the CRM hand-off are shared.
 * `placement` is a short non-personal label for analytics, for example "topic" or "blog".
 */
export default function CallbackForm({ placement, initialState = "" }: { placement: string; initialState?: string }) {
  const [state, setState] = useState(known.has(initialState) ? initialState : "");
  const [phoneError, setPhoneError] = useState("");
  const [holdHeight, setHoldHeight] = useState<number>();
  const started = useRef(false);
  const sending = useRef(false);
  const panel = useRef<HTMLDivElement>(null);
  const complete = state === "saved" || state === "duplicate";
  const [needMin, needMax] = callbackLimits.need;

  useEffect(() => {
    // Move focus to the outcome so keyboard and screen-reader users hear it.
    if (complete) panel.current?.querySelector<HTMLElement>("#callback-received-title")?.focus();
    else if (messages[state]) panel.current?.querySelector<HTMLElement>(".enquiry-status")?.focus();
  }, [state, complete]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!cleanPhone(String(data.get("phone") ?? ""))) {
      setPhoneError("Enter a phone number we can call, for example 0412 345 678 or +61 412 345 678.");
      form.querySelector<HTMLInputElement>("input[name=phone]")?.focus();
      return;
    }
    setPhoneError("");
    sending.current = true;
    setState("sending");
    const fields = new URLSearchParams();
    for (const [key, value] of data) fields.append(key, String(value));
    for (const [key, value] of Object.entries(firstCampaign())) fields.set(key, value);
    const source = leadSource();
    if (source.from_cta) fields.set("from_cta", source.from_cta);
    if (source.from_page) fields.set("from_page", source.from_page);
    try {
      const response = await fetch("/api/leads?kind=callback", { method: "POST", headers: { Accept: "application/json" }, body: fields });
      const result = await response.json();
      const recognised = typeof result?.state === "string" && known.has(result.state);
      const unconfirmed = !response.ok && (result?.state === "saved" || result?.state === "duplicate");
      const status = recognised && !unconfirmed ? result.state : "unavailable";
      // Keep the panel at its current height so the shorter confirmation does not move the page.
      if (status === "saved" || status === "duplicate") setHoldHeight(panel.current?.offsetHeight);
      setState(status);
      if (status === "saved") funnelEvent("callback_form_submit_success", { placement, page: window.location.pathname });
      else if (status !== "duplicate") funnelEvent("callback_form_submit_error", { placement, reason: status });
    } catch { setState("unavailable"); funnelEvent("callback_form_submit_error", { placement, reason: "network" }); }
    finally { sending.current = false; }
  }

  return <div className="enquiry-panel callback-panel" id="callback" ref={panel} style={holdHeight ? { minHeight: holdHeight } : undefined}>
    {complete ? <div className="request-received callback-received">
      <p className="kicker">{state === "duplicate" ? "Already received" : "Request received"}</p>
      <h2 tabIndex={-1} id="callback-received-title">{state === "duplicate" ? "We already have this request" : "We’ll call you back"}</h2>
      <p>Shahzaib reads your note, then rings the number you gave. We aim to call within one business day (AEST/AWST). That’s a target, not a guarantee.</p>
      <p>If we miss you, we’ll try again. If you left an email address, we’ll also email you to find a better time.</p>
      <p>No call after a business day, or need to change something? Email <a href={mailto}>{agencyEmail}</a>.</p>
    </div> : <div className="callback-inner">
      <div className="callback-intro">
        <p className="kicker">Free 20-minute call</p>
        <h2 id="callback-title">Rather we call you?</h2>
        <p>Leave your number and a line about what you need help with. We aim to call back within one business day (AEST/AWST).</p>
      </div>
      <div className="callback-body">
        <div role="alert">{messages[state] && <p className="enquiry-status enquiry-error" tabIndex={-1}>{messages[state]} <a href={mailto}>{agencyEmail}</a></p>}</div>
        <form action="/api/leads?kind=callback" method="post" aria-labelledby="callback-title" onSubmit={submit} onFocus={() => {
          if (!started.current) { started.current = true; funnelEvent("callback_form_start", { placement }); }
        }}>
          <input type="hidden" name="kind" value="callback" />
          <div className="enquiry-fields">
            <label>Your name<input required maxLength={callbackLimits.name} autoComplete="name" name="name" /></label>
            <label>Phone number
              <input required type="tel" inputMode="tel" maxLength={callbackLimits.phone} autoComplete="tel" name="phone" placeholder="0412 345 678"
                aria-invalid={phoneError ? true : undefined} aria-describedby={phoneError ? "callback-phone-error" : undefined}
                onChange={() => { if (phoneError) setPhoneError(""); }} />
            </label>
          </div>
          {phoneError && <p className="field-error" id="callback-phone-error">{phoneError}</p>}
          <label>What do you need help with?<input required minLength={needMin} maxLength={needMax} name="problem"
            placeholder="For example, we miss calls while we are out on jobs" /></label>
          <label>Email (optional)<input type="email" maxLength={callbackLimits.email} autoComplete="email" name="email" /></label>
          <div hidden aria-hidden="true"><label>Fax<input name="fax" tabIndex={-1} autoComplete="off" /></label></div>
          <label className="enquiry-consent"><input required type="checkbox" value="yes" name="consent" /><span>I agree to be contacted about this request and have read the <Link href="/privacy">privacy notice</Link>.</span></label>
          <button type="submit" disabled={state === "sending"} className="agency-button">{state === "sending" ? "Sending…" : "Call me back"}</button>
        </form>
      </div>
    </div>}
  </div>;
}
