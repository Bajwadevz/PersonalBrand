import Link from "next/link";
import { FileText, KeyRound, ShieldCheck, Target, Video, CalendarClock, Ban } from "lucide-react";
import { agencyMeta, detailJsonLd, PageHero, CallLink, SecondaryLink, Closing, type Detail } from "@/components/Agency";
import FounderMark from "@/components/pages/about/FounderMark";
import { FOUNDER_ID, PERSON_SENTENCE, SITE_ORIGIN } from "@/lib/site-identity";
import "./about.css";

const detail: Detail = {
  path: "/about",
  title: "About Shahzaib Bajwa and bajwaa.dev",
  description: "Meet Shahzaib Bajwa, founder of bajwaa.dev, and how a software sales and computer science background shapes AI implementation for Australian teams.",
  label: "About the founder",
  heading: "Shahzaib Bajwa, founder of bajwaa.dev",
  lead: `${PERSON_SENTENCE} His background is in computer science and B2B software sales. You talk to him on the free call, and he builds what you agree.`,
  sections: [],
  links: [],
};

export const metadata = agencyMeta(detail.path, detail.title, detail.description);

const story = [
  ["Computer science", "A technical foundation: how systems, data and integrations fit together, and where they break."],
  ["B2B software sales", "Good customer conversations went quiet because a follow-up slipped between the inbox and the CRM."],
  ["Building the workflows", "I started connecting the tools myself, so the next step happened without someone retyping it."],
  ["bajwaa.dev", "Now I do the same for owner-run trades, clinics and builders with 5 to 50 staff, where an enquiry that waits until tonight can be a job lost."],
] as const;

const principles = [
  [Target, "Start with one process", "Fix one workflow properly before starting the next. Once it runs well, we choose the next one together."],
  [KeyRound, "Your accounts, your data", "Workflows are built in accounts your business owns. You keep the logins, the data and the automations after handover."],
  [ShieldCheck, "A human approves what matters", "We agree which actions need sign-off. Anything touching money, customers or records you can’t undo gets a review step."],
  [FileText, "Document everything", "Every workflow ships with documentation and a handover session, so your team can run it without me."],
  [Ban, "Say no when it isn’t worth it", "Some processes are cheaper to leave manual. If automation won’t pay for itself, I’ll tell you on the call."],
] as const;

const remote = [
  [CalendarClock, "Calls at an agreed time", "Booked in your time zone."],
  [FileText, "Decisions in writing", "Scope, owners and approvals are documented."],
  [Video, "Recorded handover", "Staff who miss it live can rewatch it."],
] as const;

// The software the audience runs and the site connects (footer, ORGANISATION_SENTENCE, integration pages).
const tools = ["ServiceM8", "simPRO", "Xero", "MYOB", "Cliniko", "HubSpot", "n8n", "Make"];

// The page is about the founder: ProfilePage points at the Person defined once in layout.tsx.
const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_ORIGIN}/about#profile`,
  url: `${SITE_ORIGIN}/about`,
  name: detail.title,
  inLanguage: "en-AU",
  mainEntity: { "@id": FOUNDER_ID },
  isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
};

export default function Page() {
  return (
    <article className="agency about-page">
      {detailJsonLd(detail)}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        kicker={detail.label}
        title={detail.heading}
        lead={detail.lead}
        actions={<><CallLink /><SecondaryLink href="/how-it-works">How it works</SecondaryLink></>}
        visual={<FounderMark />}
      />

      <section className="agency-wrap agency-section about-story" aria-labelledby="about-story">
        <div className="about-story-head">
          <p className="kicker">The short version</p>
          <h2 id="about-story" data-reveal>From the sales floor to the workflow.</h2>
        </div>
        <ol className="about-timeline">
          {story.map(([title, copy], i) => (
            <li key={title} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
              <span className="about-timeline-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-principles-band" aria-labelledby="about-principles">
        <div className="agency-wrap agency-section">
          <p className="kicker">Working principles</p>
          <h2 id="about-principles" data-reveal>Five rules every project follows.</h2>
          <ul className="about-principles">
            {principles.map(([Icon, title, copy], i) => (
              <li key={title} className="glass" data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
                <Icon aria-hidden="true" size={22} strokeWidth={1.75} />
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="agency-wrap agency-section about-remote" aria-labelledby="about-remote">
        <div>
          <p className="kicker">Remote, across Australia</p>
          <h2 id="about-remote" data-reveal>How we work with your team without an office.</h2>
          <p className="section-lead">bajwaa.dev works remotely across Australia, including <Link className="underline underline-offset-4" href="/ai-implementation-perth">businesses in Perth and WA</Link>. There is no shopfront to visit.</p>
        </div>
        <ul className="about-remote-list">
          {remote.map(([Icon, title, copy]) => (
            <li key={title} data-reveal>
              <span className="about-remote-icon"><Icon aria-hidden="true" size={18} strokeWidth={1.9} /></span>
              <div><h3>{title}</h3><p>{copy}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="agency-wrap agency-section about-tools" aria-labelledby="about-tools">
        <p className="kicker">Software we connect</p>
        <h2 id="about-tools" data-reveal>Built on what you already use.</h2>
        <ul className="about-tool-list">
          {tools.map(tool => <li key={tool}>{tool}</li>)}
        </ul>
        <p className="about-tools-note">The job, practice and accounting software our clients run. No partnership or reseller arrangement with any of them.</p>
      </section>

      <section className="agency-wrap agency-section about-community" aria-labelledby="about-community">
        <p className="kicker">Why there is a community</p>
        <h2 id="about-community" data-reveal>Owners should understand the AI they pay for.</h2>
        <p className="section-lead" data-reveal>Including mine. The bajwaa.dev Community is where I teach it, with the 7 Leaks checklist, text scripts that book jobs and answers in the members’ chat. A$29 a month. <Link className="underline underline-offset-4" href="/community">See what members get</Link>.</p>
      </section>

      {/* The community section above is the second path, so the Closing shows only the ladder card. */}
      <Closing title="Talk it through with me directly." copy="On a free 20-minute call you’ll speak with me, not a sales team. We’ll look at one process and decide whether automating it is worth it." community={false} placement="about-close" />
    </article>
  );
}
