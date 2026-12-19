import { cookies } from "next/headers";
import { pageMetadata } from "@/lib/page-metadata";
import CallbackForm from "@/components/CallbackForm";
import ContactForm from "@/components/ContactForm";
import Link from "next/link";
import { PageHero } from "@/components/Agency";
import BookingOptions from "@/components/inbound/BookingOptions";
import { agencyEmail } from "@/lib/discovery";
import { calendarEmbed, calendarLink } from "@/lib/lead-intake";
import { decodeCallReceipt } from "@/lib/scheduling";
import { PHONE, phoneHref } from "@/lib/site-identity";
import "./contact.css";

const title = "Book a free 20-minute call about AI and automation";
const description = "Book a free 20-minute call about one admin task, enquiry or quote follow-up in your Australian business. We confirm by email within one business day.";
export const metadata = pageMetadata("/contact", title, description);

const agenda = [
  ["Your process", "Who does the task, how often, and in which software."],
  ["Where it slows down", "The retyping, chasing and checking."],
  ["Is AI worth it here?", "An honest yes or no."],
  ["The next step", "If it is worth fixing, what the A$1,000 audit would cover."],
] as const;

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ status?: string; request?: string }> }) {
  const { status, request: kind } = await searchParams;
  const jar = await cookies();
  const receipt = jar.get("discovery-receipt")?.value;
  const successRequested = status === "saved" || status === "duplicate";
  // A success status only shows when the server set the matching short-lived receipt.
  const formState = successRequested && receipt !== status ? undefined : status;
  // A call-back form submitted without JavaScript returns here with request=callback.
  const callbackState = kind === "callback" && status ? formState : undefined;
  const request = !callbackState && formState === status && successRequested ? decodeCallReceipt(jar.get("discovery-request")?.value) : null;
  const calendar = calendarLink();
  const embed = calendarEmbed(calendar);
  const tel = phoneHref();

  return <div className="agency contact-page">
    <PageHero
      kicker="Free 20-minute call"
      title={<>Bring us one task that <em>eats your week.</em></>}
      lead="A 20-minute video call with Shahzaib Bajwa, the founder, who would build it. We look at one recurring task and tell you honestly whether AI or automation is worth it."
      actions={<>
        <a href="#enquiry" className="agency-button">Book a free 20-minute call <span aria-hidden="true">↓</span></a>
        <span className="hero-note">Free · 20 minutes · No sales sequence</span>
      </>}
      fit="audience"
    />

    <div className="agency-wrap discovery-layout" id="book">
      <div className="discovery-copy">
        <section aria-labelledby="agenda-title">
          <h2 id="agenda-title">What the 20 minutes covers</h2>
          <ol className="agenda">{agenda.map(([heading, copy]) => <li key={heading}><strong>{heading}</strong><span>{copy}</span></li>)}</ol>
        </section>
        <section aria-labelledby="bring-title">
          <h2 id="bring-title">What to bring</h2>
          <ul className="bring">
            <li>One task you’d like to stop doing by hand</li>
            <li>Roughly how long it takes each week</li>
            <li>The names of the tools involved (no logins needed)</li>
          </ul>
        </section>
      </div>
      <div className="discovery-actions">
        {callbackState !== undefined && <CallbackForm placement="contact" initialState={callbackState} />}
        {calendar && <BookingOptions calendar={calendar} embed={embed} />}
        <ContactForm initialState={callbackState === undefined ? formState : undefined} initialRequest={request} calendar={calendar} />
        <p className="contact-after">We reply within one business day to confirm a time. Prefer email? <a href={`mailto:${agencyEmail}?subject=Free%20call%20request`}>{agencyEmail}</a>{tel && <> Prefer to call? <a href={tel}>{PHONE}</a></>}</p>
        <p className="contact-after">Not ready for a call? <Link href="/community" data-cta="community-page" data-cta-placement="contact">Learn it yourself in the community</Link>, A$29 a month.</p>
      </div>
    </div>
  </div>;
}
