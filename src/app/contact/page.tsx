import { cookies } from "next/headers";
import { pageMetadata } from "@/lib/page-metadata";
import CallbackForm from "@/components/CallbackForm";
import ContactForm from "@/components/ContactForm";
import Link from "next/link";
import { PageHero } from "@/components/Agency";
import { FounderRow } from "@/components/brand/Founder";
import { callLabel, callMode } from "@/lib/call-label";
import BookingOptions from "@/components/inbound/BookingOptions";
import { agencyEmail } from "@/lib/discovery";
import { calendarEmbed, calendarLink } from "@/lib/lead-intake";
import { decodeCallReceipt } from "@/lib/scheduling";
import { ORGANISATION_ID, PHONE, phoneHref, SITE_ORIGIN } from "@/lib/site-identity";
import "./contact.css";

const title = "Free 20-minute call about your enquiries and quotes";
const description = "A free 20-minute video call with Shahzaib about how your Australian business handles enquiries and quotes, and an honest answer on whether to fix it.";
export const metadata = pageMetadata("/contact", title, description);

const agenda = [
  ["Your enquiries", "Where they arrive and who answers them."],
  ["Your quotes", "How many go out, and who chases them."],
  ["Your software", "We confirm we can connect to it before you pay anything."],
  ["The next step", "If it fits, a written scope and the fixed price. If not, an honest no."],
] as const;

// ContactPage and its breadcrumb. No dateModified: the page shows no date.
const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Free 20-minute call", item: `${SITE_ORIGIN}/contact` },
      ],
    },
    {
      "@type": "ContactPage",
      "@id": `${SITE_ORIGIN}/contact#webpage`,
      url: `${SITE_ORIGIN}/contact`,
      name: title,
      description,
      inLanguage: "en-AU",
      isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
      about: { "@id": ORGANISATION_ID },
    },
  ],
};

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
  const mode = callMode(calendar);
  // Round 2 spec 5.8: what happens next, worded for the mode the page is in.
  const next = mode === "book"
    ? ["Pick a time.", "You get a confirmation.", "Twenty minutes on video."]
    : ["Send your request.", "Shahzaib replies within one business day to confirm a time.", "Twenty minutes on video."];

  return <div className="agency contact-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd).replace(/</g, "\\u003c") }} />
    <PageHero
      kicker="Free 20-minute call"
      title={<>Find out where your quotes <em>go quiet.</em></>}
      lead="A free 20-minute video call with Shahzaib Bajwa, the founder, who would build it. We look at how enquiries and quotes are handled today. You get an honest answer on whether it is worth fixing."
      actions={<>
        <a href={mode === "book" ? "#book" : "#enquiry"} className="agency-button" data-cta="contact-hero" data-call-mode={mode}>{callLabel(false, mode)} <span aria-hidden="true">↓</span></a>
        <span className="hero-note">Free · 20 minutes · No follow-up emails unless you ask</span>
      </>}
      fit="audience"
    >
      <FounderRow />
      <ol className="next-steps contact-next" aria-label="What happens next">{next.map(step => <li key={step}>{step}</li>)}</ol>
    </PageHero>

    <div className="agency-wrap discovery-layout" id="book">
      <div className="discovery-copy">
        <section aria-labelledby="agenda-title">
          <h2 id="agenda-title">What the 20 minutes covers</h2>
          <ol className="agenda">{agenda.map(([heading, copy]) => <li key={heading}><strong>{heading}</strong><span>{copy}</span></li>)}</ol>
        </section>
        <section aria-labelledby="bring-title">
          <h2 id="bring-title">What to bring</h2>
          <ul className="bring">
            <li>Roughly how many quotes you send a month</li>
            <li>Who follows them up today, if anyone</li>
            <li>The names of the software involved (no logins needed)</li>
          </ul>
        </section>
      </div>
      <div className="discovery-actions">
        {callbackState !== undefined && <CallbackForm placement="contact" initialState={callbackState} />}
        {calendar && <BookingOptions calendar={calendar} embed={embed} />}
        <ContactForm initialState={callbackState === undefined ? formState : undefined} initialRequest={request} calendar={calendar}
          {...(calendar ? { title: "No time that suits? Ask for your own times", kicker: "Or request a time" } : {})} />
        <p className="contact-after">We reply within one business day to confirm a time. Prefer email? <a href={`mailto:${agencyEmail}?subject=Free%20call%20request`}>{agencyEmail}</a>{tel && <> Prefer to call? <a href={tel}>{PHONE}</a></>}</p>
        <p className="contact-after">Not ready for a call? <Link href="/community" data-cta="community-page" data-cta-placement="contact">Learn it yourself</Link>, free to start.</p>
      </div>
    </div>
  </div>;
}
