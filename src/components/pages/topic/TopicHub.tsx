import Link from "next/link";
import type { ReactNode } from "react";
import { Closing, PageHero } from "@/components/Agency";
import { plainText } from "./inline";
import { hubPages, topicHubs, type HubKind } from "./registry";
import "./topic.css";

const origin = "https://bajwaa.dev";

/**
 * Intro and "which page fits you" rows for each hub. Rows are keyed by page slug and only show
 * once that page exists, so a new page (for example /integrations/myob) appears when its content lands.
 * Facts come from the topic pages themselves. Rules: docs/seo/writing-style-guide.md
 */
const hubGuides: Record<HubKind, { intro: string[]; rows: Record<string, [who: string, problem: string]> }> = {
  industry: {
    intro: [
      "We work with Australian trades, builders and clinics with roughly 5 to 50 staff. Most of the work comes back to a few problems: calls that go to voicemail while everyone is on the tools or with a patient, enquiries that wait until the evening, quotes nobody follows up, and job details typed twice into the job software and then into Xero or MYOB.",
      "Each industry page sets out the workflows we build for that kind of business, the software it usually runs, the price range in AUD and the cases where a build is not worth doing. Every build starts from the software you already pay for, such as ServiceM8, simPRO, Cliniko or Xero, and a person approves anything that sends money or messages a customer. We deliver every stage remotely across Australia. If your trade is not listed, the same patterns usually apply, and the free 20-minute call is the place to ask. The table below matches each page to the business it was written for.",
    ],
    rows: {
      "air-conditioning": ["Air conditioning and HVAC businesses", "Calls missed on roofs and in ceilings, and breakdowns sitting in the same queue as routine install quotes"],
      plumbing: ["Plumbing businesses with an on-call plumber", "Burst pipes and urgent jobs left in voicemail while you finish the job you are on"],
      electricians: ["Electrical contractors", "Calls missed on the job, quotes nobody follows up and paperwork chased before the invoice"],
      builders: ["Builders and renovators", "Enquiries lost between the first call, the site visit, the quote and the signed contract"],
      clinics: ["Clinics and allied health practices", "A front desk handling calls, recalls and no-shows from notes and memory"],
    },
  },
  integration: {
    intro: [
      "We connect the software Australian service businesses already pay for: job management such as ServiceM8 and simPRO, accounting such as Xero and MYOB, practice management such as Cliniko, and automation platforms such as n8n that join them up. Several of these products now include AI features of their own. Those features work on the data inside that one product, so the usual gap is the handover between two systems: an enquiry that has to become a job, a finished job that has to become an invoice, or an overdue invoice that needs a different follow-up for a different customer.",
      "Each page covers what the software already does on its own, where it stops, the workflows we add around it and what that costs in AUD. We check vendor features against the vendor's own pages and show the date of the check, because these products change often. If a built-in feature does the job, the page says so. The table below matches each page to the business it suits.",
    ],
    rows: {
      servicem8: ["Trades running jobs in ServiceM8", "Knowing what the Phone Agent, Office Agent and Automation add-on already do, and what still needs connecting"],
      simpro: ["Trade businesses running simPRO", "Calls and free-text enquiries from several places that still need sorting before they reach simPRO"],
      xero: ["Businesses invoicing in Xero", "Invoices retyped from the job software or CRM, and overdue invoices chased by hand"],
      myob: ["Businesses on MYOB", "Knowing what MYOB's own AI covers, and getting finished jobs into MYOB without retyping"],
      cliniko: ["Clinics running Cliniko", "Recalls, SMS replies and new patient enquiries handled by hand at the front desk"],
      n8n: ["Businesses choosing an automation platform", "Deciding between n8n, Make and Zapier, where to host it and what a build costs"],
    },
  },
};

/** Index page for one kind of topic page: hero, short intro, a card per page, closing. */
export default function TopicHub({ kind, h1, lead, heading, intro, note, empty, extraCard }: {
  kind: HubKind; h1: string; lead: string; heading: string; intro: string; note?: string; empty: ReactNode;
  /** One more card after the topic pages, such as the "any other business" card on /industries. */
  extraCard?: { href: string; title: string; copy: string };
}) {
  const hub = topicHubs[kind];
  const pages = hubPages(kind);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [{
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
        { "@type": "ListItem", position: 2, name: hub.name, item: origin + hub.path },
      ],
    }],
  };
  const headingId = `${kind}-pages`;
  const guideId = `${kind}-fit`;
  const guide = hubGuides[kind];

  return (
    <article className="agency topic-page topic-hub">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero kicker={hub.name} title={h1} lead={lead} />
      {pages.length > 0 && (
        <section className="agency-wrap agency-section topic-section" aria-labelledby={guideId}>
          <h2 id={guideId} data-reveal>Which page fits you</h2>
          {guide.intro.map((paragraph, i) => <p key={i} className="section-lead" data-reveal>{paragraph}</p>)}
          <div className="topic-table-card glass" data-reveal>
            <div className="topic-table-scroll" role="region" aria-labelledby={guideId} tabIndex={0}>
              <table className="stack-table" style={{ ["--cols" as string]: 3 }}>
                <thead><tr><th scope="col">Who it is for</th><th scope="col">The problem</th><th scope="col">The page</th></tr></thead>
                <tbody>
                  {pages.map(page => {
                    const [who, problem] = guide.rows[page.slug] ?? [plainText(page.name), plainText(page.summary)];
                    return (
                      <tr key={page.path}>
                        <th scope="row">{who}</th>
                        <td data-label="The problem">{problem}</td>
                        <td data-label="The page"><Link className="topic-a" href={page.path}>{plainText(page.name)}</Link></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
      <section className="agency-wrap agency-section topic-section" aria-labelledby={headingId}>
        <h2 id={headingId} data-reveal>{heading}</h2>
        <p className="section-lead" data-reveal>{intro}</p>
        {pages.length > 0 ? (
          <div className="topic-grid">
            {pages.map((page, i) => (
              <Link key={page.path} href={page.path} className="topic-hub-card glass" data-reveal style={{ ["--d" as string]: `${(i % 3) * 70}ms` }}>
                <h3>{plainText(page.name)}</h3>
                <p>{plainText(page.summary)}</p>
                <span className="topic-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
            {extraCard && (
              <Link href={extraCard.href} className="topic-hub-card glass" data-reveal style={{ ["--d" as string]: `${(pages.length % 3) * 70}ms` }}>
                <h3>{extraCard.title}</h3>
                <p>{extraCard.copy}</p>
                <span className="topic-arrow" aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        ) : (
          <p className="topic-empty glass">{empty}</p>
        )}
        {note && pages.length > 0 && <p className="topic-note">{note}</p>}
      </section>
      <Closing />
    </article>
  );
}
