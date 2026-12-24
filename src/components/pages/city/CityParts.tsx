import Link from "next/link";
import type { ReactNode } from "react";
import "./city.css";

/**
 * Small shared pieces for the remote city pages (/ai-implementation-{city}).
 * The copy on each page is written for that city; only the frames are shared.
 */

export const cityPages = [
  ["Perth", "/ai-implementation-perth"],
  ["Sydney", "/ai-implementation-sydney"],
  ["Melbourne", "/ai-implementation-melbourne"],
  ["Brisbane", "/ai-implementation-brisbane"],
  ["Adelaide", "/ai-implementation-adelaide"],
] as const;

/** "Other cities we work with remotely" line, linking every city page except the current one. */
export function OtherCities({ current }: { current: string }) {
  const others = cityPages.filter(([, href]) => href !== current);
  return (
    <p className="city-others">
      Other cities we work with remotely:{" "}
      {others.map(([name, href], i) => (
        <span key={href}>
          <Link href={href}>{name}</Link>
          {i < others.length - 2 ? ", " : i === others.length - 2 ? " and " : "."}
        </span>
      ))}
    </p>
  );
}

/** A static card for the hero: three sourced numbers about the city's small businesses. */
export function CityFactsCard({ title, facts, source }: { title: string; facts: [string, string][]; source: string }) {
  return (
    <div className="city-facts glass">
      <p className="city-facts-title">{title}</p>
      <dl>
        {facts.map(([value, label]) => (
          <div key={label}>
            <dt>{value}</dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
      <p className="city-facts-source">{source}</p>
    </div>
  );
}

/** A plain table with a first column of row headers. */
export function CityTable({ label, columns, rows }: { label: string; columns: string[]; rows: ReactNode[][] }) {
  return (
    <div className="city-table glass" role="region" aria-label={label} tabIndex={0}>
      <table className="stack-table" style={{ ["--cols" as string]: columns.length }}>
        <thead>
          <tr>{columns.map(c => <th key={c} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>{row.map((cell, c) => c === 0 ? <th key={c} scope="row">{cell}</th> : <td key={c} data-label={columns[c]}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const prices = [
  ["Free", "Free 20-minute call", "How enquiries and quotes are handled today, the software involved and an honest yes or no."],
  ["A$3,500 fixed price", "Setup of Enquiry and Quote Follow-Up", "One form and one inbox connected, replies and three quote follow-ups in wording you approve, tested and running in accounts you own. Planned over three weeks from payment and access. The first 30 days of running are included."],
  ["A$490 a month", "We keep running it (optional)", "A weekly check, fixes when a connected tool changes, your weekly open-quote list and one small improvement a month. Cancel any month."],
  ["From A$3,500", "Other builds", "One workflow across one or two systems, quoted in writing first. If the scope is unclear, the AI Operations Audit is A$1,000 fixed price."],
] as const;

/** The four published prices, in AUD, with a city-specific lead sentence. */
export function CityPrices({ id, lead }: { id: string; lead: string }) {
  return (
    <section className="city-band" aria-labelledby={id}>
      <div className="agency-wrap agency-section">
        <p className="kicker">Pricing in AUD</p>
        <h2 id={id} data-reveal>What it costs.</h2>
        <p className="section-lead">{lead}</p>
        <ul className="deliverable-grid">
          {prices.map(([price, title, copy], i) => (
            <li key={title} data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
              <span className="offer-price">{price}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ul>
        <p className="city-note">Software and usage costs (an automation platform, AI model usage and, for phone work, numbers, SMS and call minutes) are billed to you directly by each vendor. For one text-based workflow that is often under A$100 a month. <Link href="/pricing">See the full pricing breakdown</Link>.</p>
      </div>
    </section>
  );
}

/** FAQ section plus its FAQPage JSON-LD. */
export function CityFaq({ path, id, kicker, heading, items, after }: { path: string; id: string; kicker: string; heading: string; items: readonly (readonly [string, string])[]; after?: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `https://bajwaa.dev${path}#${id}`,
    url: `https://bajwaa.dev${path}`,
    mainEntity: items.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
  };
  return (
    <section className="agency-wrap agency-section" aria-labelledby={id}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <p className="kicker">{kicker}</p>
      <h2 id={id} data-reveal>{heading}</h2>
      <div className="agency-faq">
        {items.map(([q, a]) => <details key={q} open><summary>{q}</summary><p>{a}</p></details>)}
      </div>
      {after}
    </section>
  );
}

export type CitySource = { publisher: string; title: string; date: string; href?: string; note?: string };

/** Sources list: publisher, title, date, and a link where one exists. */
export function CitySources({ id, items }: { id: string; items: CitySource[] }) {
  return (
    <section className="agency-wrap city-sources" aria-labelledby={id}>
      <h2 id={id}>Sources</h2>
      <ol>
        {items.map(s => (
          <li key={s.title}>
            {s.publisher}, {s.href ? <a href={s.href} rel="noopener" target="_blank">{s.title}</a> : s.title}, {s.date}.{s.note ? ` ${s.note}` : ""}
          </li>
        ))}
      </ol>
    </section>
  );
}
