import Link from "next/link";
import { CallLink, Closing, PageHero, SecondaryLink } from "@/components/Agency";
import type { ReactNode } from "react";
import FlowDiagram from "@/components/FlowDiagram";
import type { TopicPage, TopicSection } from "@/lib/topic-pages";
import { headingIds, isExternalHref, plainText, renderInline, TextLink } from "./inline";
import { hubFor } from "./registry";
import { communityServiceSchema, ladderServiceSchema, offerSchema } from "@/lib/offers";
import { isoFromDisplayDate } from "@/lib/display-date";
import "./topic.css";

const origin = "https://bajwaa.dev";
const delay = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

/**
 * Shared template for industry, integration, solution and pricing pages.
 * Body copy goes through renderInline so [label](/path) links work. Headings, card titles
 * and labels are shown as plain text.
 */
// Industry pages name their own audience in the hero (round 2 spec 2d). Other kinds use FIT_AUDIENCE.
const INDUSTRY_FIT: Record<string, string> = {
  "air-conditioning": "For Australian air conditioning businesses with 5 to 50 staff, delivered remotely.",
  plumbing: "For Australian plumbing businesses with 5 to 50 staff, delivered remotely.",
  electricians: "For Australian electrical contractors with 5 to 50 staff, delivered remotely.",
  builders: "For Australian builders with 5 to 50 staff, delivered remotely.",
  clinics: "For Australian clinics with 5 to 50 staff, delivered remotely.",
};
// The enquiry pages send visitors who are not ready to talk to the free scorecard (spec 6b placements).
const SCORECARD_PAGES = ["/solutions/ai-receptionist", "/solutions/missed-call-text-back"];
const CALCULATOR_PAGES = ["/industries/air-conditioning", "/industries/plumbing", "/industries/electricians", "/industries/builders"];
const notReadyFor = (page: TopicPage) => page.kind === "pricing" ? false as const
  : SCORECARD_PAGES.includes(page.path) ? "scorecard" as const
  : CALCULATOR_PAGES.includes(page.path) ? "calculator" as const
  : "checklist" as const;

/**
 * `after` renders straight after the short answer (the pricing page uses it for its ladder, examples and comparison).
 * `secondary` replaces the hero's second link. With `faqInAfter` the visible FAQ is rendered by `after`
 * (the FAQPage schema is still built here from page.faq).
 */
export default function TopicPageView({ page, after, secondary, faqInAfter = false }: { page: TopicPage; after?: ReactNode; secondary?: ReactNode; faqInAfter?: boolean }) {
  const hub = hubFor(page.kind);
  const url = origin + page.path;
  const ids = headingIds(page.sections.map(section => section.heading), ["faq", "sources", "related", "main-content"]);
  const tableAt = page.sections.findIndex(section => section.type === "table");
  const hasFaq = page.faq.length > 0;

  const crumbs = [
    { name: "Home", item: `${origin}/` },
    ...(hub ? [{ name: hub.name, item: origin + hub.path }] : []),
    { name: plainText(page.name), item: url },
  ];
  const graph: object[] = [{
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
  }];
  // dateModified is the "Facts checked" date printed at the foot of the page, the same date the sitemap uses.
  const checked = isoFromDisplayDate(page.checked);
  graph.push({
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en-AU",
    isPartOf: { "@id": `${origin}/#website` },
    publisher: { "@id": `${origin}/#organisation` },
    ...(checked ? { dateModified: checked } : {}),
  });
  if (page.kind === "pricing") {
    graph.push(ladderServiceSchema(page.path), communityServiceSchema());
  } else {
    graph.push({
      "@type": "Service",
      name: page.title,
      description: page.description,
      url,
      provider: { "@id": `${origin}/#organisation` },
      areaServed: { "@type": "Country", name: "Australia" },
      serviceType: "AI implementation",
      // The Closing band on every topic page shows the build price, so the schema carries it too.
      offers: offerSchema.build,
    });
  }
  if (hasFaq) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      url,
      mainEntity: page.faq.map(([question, answer]) => ({
        "@type": "Question",
        name: plainText(question),
        acceptedAnswer: { "@type": "Answer", text: plainText(answer) },
      })),
    });
  }
  const jsonLd = { "@context": "https://schema.org", "@graph": graph };

  const showHubLink = hub && !page.kicker.toLowerCase().startsWith(hub.name.toLowerCase());

  return (
    <article className="agency topic-page" data-kind={page.kind}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        kicker={showHubLink ? <><Link href={hub.path}>{hub.name}</Link> · {plainText(page.kicker)}</> : plainText(page.kicker)}
        title={plainText(page.h1)}
        lead={renderInline(page.lead)}
        actions={<>
          <CallLink />
          {secondary ?? (tableAt >= 0
            ? <SecondaryLink href={`#${ids[tableAt]}`}>See the numbers</SecondaryLink>
            : hasFaq && <SecondaryLink href="#faq">Questions people ask</SecondaryLink>)}
        </>}
        fit="full"
        fitText={page.kind === "industry" ? INDUSTRY_FIT[page.slug] : undefined}
      />

      {page.answer.length > 0 && (
        <section className="agency-wrap topic-answer-wrap" aria-label="Short answer">
          <div className="topic-answer glass">
            <p className="kicker">Short answer</p>
            {page.answer.map((paragraph, i) => <p key={i}>{renderInline(paragraph)}</p>)}
          </div>
        </section>
      )}

      {after}

      {page.sections.map((section, i) => <SectionView key={ids[i]} section={section} id={ids[i]} />)}

      {hasFaq && !faqInAfter && (
        <section className="agency-wrap agency-section topic-section" aria-labelledby="faq">
          <h2 id="faq" data-reveal>Questions people ask</h2>
          <div className="agency-faq topic-faq">
            {page.faq.map(([question, answer], i) => (
              <details key={i} open><summary>{plainText(question)}</summary><p>{renderInline(answer)}</p></details>
            ))}
          </div>
        </section>
      )}

      <div className="agency-wrap topic-foot">
        <section aria-labelledby="sources">
          <h2 id="sources">Sources</h2>
          {page.sources.length > 0 && (
            <ul className="topic-sources">
              {page.sources.map((source, i) => (
                <li key={i}>
                  <a className="topic-a" href={source.url} rel="noopener" target="_blank">{source.label}</a>
                  {source.date && <span> ({source.date})</span>}
                </li>
              ))}
            </ul>
          )}
          <p className="topic-checked">Facts checked {page.checked}.</p>
        </section>
        {page.related.length > 0 && (
          <nav aria-labelledby="related">
            <h2 id="related">Related pages</h2>
            <ul className="topic-related">
              {page.related.map(link => (
                <li key={link.href}><TextLink href={link.href}>{plainText(link.label)}</TextLink></li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      {/* Round 2: one end step per page. The call-back form lives on /contact, city pages and the pricing Closing link. */}
      {/* The pricing page prints the ladder and both paths above, so its Closing is the button and the call-back link only. */}
      <Closing notReady={notReadyFor(page)} offer={page.kind !== "pricing"} community={page.kind !== "pricing"} />
    </article>
  );
}

function SectionView({ section, id }: { section: TopicSection; id: string }) {
  const heading = <h2 id={id} data-reveal>{plainText(section.heading)}</h2>;
  const intro = "intro" in section && section.intro ? <p className="section-lead" data-reveal>{renderInline(section.intro)}</p> : null;
  const shell = `agency-wrap agency-section topic-section topic-${section.type}`;

  switch (section.type) {
    case "prose":
      return (
        <section className={`${shell} topic-split`} aria-labelledby={id}>
          <div>{heading}</div>
          <div className="topic-copy">{section.paragraphs.map((paragraph, i) => <p key={i}>{renderInline(paragraph)}</p>)}</div>
        </section>
      );
    case "list":
      return (
        <section className={`${shell} topic-split`} aria-labelledby={id}>
          <div>{heading}{intro}</div>
          <ul className="topic-bullets">{section.items.map((item, i) => <li key={i}>{renderInline(item)}</li>)}</ul>
        </section>
      );
    case "cards":
      return (
        <section className={shell} aria-labelledby={id}>
          {heading}{intro}
          <ul className="topic-grid">
            {section.items.map((item, i) => (
              <li key={i} className="topic-card glass" data-reveal style={delay((i % 3) * 70)}>
                <h3>{plainText(item.title)}</h3>
                <p>{renderInline(item.copy)}</p>
              </li>
            ))}
          </ul>
        </section>
      );
    case "workflows":
      return (
        <section className={shell} aria-labelledby={id}>
          {heading}{intro}
          <div className="topic-workflows">
            {section.items.map((item, i) => (
              <article key={i} className="topic-workflow glass" data-reveal>
                <div className="topic-workflow-copy">
                  <span className="topic-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{plainText(item.title)}</h3>
                  <p>{renderInline(item.copy)}</p>
                </div>
                <FlowDiagram steps={item.flow.map(plainText)} label={`${plainText(item.title)} workflow`} />
              </article>
            ))}
          </div>
        </section>
      );
    case "table":
      return (
        <section className={shell} aria-labelledby={id}>
          {heading}{intro}
          <div className="topic-table-card glass" data-reveal>
            <div className="topic-table-scroll" role="region" aria-labelledby={id} tabIndex={0}>
              <table className="stack-table" style={{ ["--cols" as string]: section.columns.length }}>
                <thead>
                  <tr>{section.columns.map((column, i) => <th key={i} scope="col">{plainText(column) || <span className="sr-only">Item</span>}</th>)}</tr>
                </thead>
                <tbody>
                  {section.rows.map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, c) => c === 0
                        ? <th key={c} scope="row">{renderInline(cell)}</th>
                        : <td key={c} data-label={plainText(section.columns[c] ?? "")}>{renderInline(cell)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          {section.note && <p className="topic-note">{renderInline(section.note)}</p>}
        </section>
      );
    case "links":
      return (
        <section className={shell} aria-labelledby={id}>
          {heading}{intro}
          <div className="topic-grid">
            {section.links.map((link, i) => {
              const external = isExternalHref(link.href);
              const inner = <>
                <span className="topic-link-label">{plainText(link.label)}</span>
                {link.note && <span className="topic-link-note">{plainText(link.note)}</span>}
                <span className="topic-arrow" aria-hidden="true">{external ? "↗" : "→"}</span>
              </>;
              return external
                ? <a key={i} href={link.href} rel="noopener" target="_blank" className="topic-link-card glass" data-reveal style={delay((i % 3) * 70)}>{inner}</a>
                : <Link key={i} href={link.href} className="topic-link-card glass" data-reveal style={delay((i % 3) * 70)}>{inner}</Link>;
            })}
          </div>
        </section>
      );
    default: {
      const unknown: never = section;
      return unknown;
    }
  }
}
