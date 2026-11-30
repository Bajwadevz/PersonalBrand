import Link from "next/link";
import type { ReactNode } from "react";
import { Closing, PageHero } from "@/components/Agency";
import { plainText } from "./inline";
import { hubPages, topicHubs, type HubKind } from "./registry";
import "./topic.css";

const origin = "https://bajwaa.dev";

/** Index page for one kind of topic page: hero, short intro, a card per page, closing. */
export default function TopicHub({ kind, h1, lead, heading, intro, note, empty }: {
  kind: HubKind; h1: string; lead: string; heading: string; intro: string; note?: string; empty: ReactNode;
}) {
  const hub = topicHubs[kind];
  const pages = hubPages(kind);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [{
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: origin },
        { "@type": "ListItem", position: 2, name: hub.name, item: origin + hub.path },
      ],
    }],
  };
  const headingId = `${kind}-pages`;

  return (
    <article className="agency topic-page topic-hub">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero kicker={hub.name} title={h1} lead={lead} />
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
