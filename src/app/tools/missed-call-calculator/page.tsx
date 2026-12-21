import Link from "next/link";
import { CallLink, Closing, PageHero, SecondaryLink } from "@/components/Agency";
import { pageMetadata } from "@/lib/page-metadata";
import MissedCallCalculator from "./MissedCallCalculator";
import { calculate, DEFAULT_COSTS, jobs, money, payback, PRESETS, WORKING_WEEKS } from "./model";
import "./calculator.css";

const path = "/tools/missed-call-calculator";
const title = "Missed call cost calculator for trades";
const description = "Work out what missed calls cost your trade business in AUD. Enter your own call numbers and job value to see revenue, gross profit and payback time.";

export const metadata = pageMetadata(path, title, description);

const sources = [
  { label: "Yellow Pages: air conditioning installation cost guide", url: "https://www.yellowpages.com.au/articles/air-conditioning/how-much-does-air-conditioning-installation-cost", date: "2026" },
  { label: "CHOICE: air conditioner installation and replacement costs", url: "https://www.choice.com.au/home-and-living/heating-and-cooling/air-conditioners/articles/air-conditioner-installation-and-replacement-costs", date: "April 2023" },
  { label: "ServiceTitan: Australian tradies market report", url: "https://www.servicetitan.com/blog/australian-tradies-market-report-2025", date: "June 2025" },
];

const method = [
  ["Jobs recovered per week", "Missed calls per week, multiplied by the share that are new job enquiries you could still win, multiplied by your booking rate."],
  ["Revenue per year", `Jobs recovered per week, multiplied by your average job value, multiplied by ${WORKING_WEEKS} working weeks.`],
  ["Gross profit per year", "Revenue per year multiplied by your gross margin."],
  ["Monthly gross profit after running cost", "Gross profit per year divided by 12, minus the monthly running cost."],
  ["Months to pay back the build", "Build cost divided by that monthly figure. If the monthly figure is zero or negative, the build does not pay back."],
] as const;

const examples = PRESETS.map(preset => ({ preset, result: calculate({ ...preset, ...DEFAULT_COSTS }) }));
const low = examples[0];
const exampleRows: [string, (e: (typeof examples)[number]) => string][] = [
  ["Missed calls per week", e => String(e.preset.calls)],
  ["Share that are new job enquiries", e => `${e.preset.share}%`],
  ["Booking rate", e => `${e.preset.booking}%`],
  ["Average job value", e => money(e.preset.jobValue)],
  ["Jobs recovered per week", e => jobs(e.result.jobsPerWeek)],
  [`Revenue per year (${WORKING_WEEKS} working weeks)`, e => money(e.result.revenuePerYear)],
  ["Gross profit per year", e => money(e.result.grossProfitPerYear)],
  ["Monthly gross profit after running cost", e => money(e.result.monthlyNet)],
  ["Months to pay back the build", e => payback(e.result.paybackMonths)],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [{
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bajwaa.dev/" },
      { "@type": "ListItem", position: 2, name: "Missed-call cost calculator", item: `https://bajwaa.dev${path}` },
    ],
  }],
};

export default function Page() {
  return (
    <article className="agency mcc-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        kicker="Free calculator"
        title="Missed-call cost calculator for trades"
        lead="Enter how many calls you miss, how many of those are real jobs and what a job is worth. You get the revenue and gross profit at stake, and whether a system that answers those calls would pay for itself."
        actions={<><CallLink /><SecondaryLink href="#how-we-work-it-out">How we work it out</SecondaryLink></>}
      />

      <section className="agency-wrap agency-section" aria-labelledby="calculator">
        <h2 id="calculator">Put in your own numbers</h2>
        <p className="section-lead">The second example, about as good as a person answering live, is loaded to start. Treat it as a ceiling, not a forecast. Change any field and the result updates as you type.</p>
        <MissedCallCalculator />
        <div className="mcc-next">
          <Link href="/contact#book" className="agency-button" data-cta="tool-result-call" data-cta-placement="missed-call-calculator">Bring this number to a free 20-minute call <span aria-hidden="true">↗</span></Link>
          <Link className="mcc-a" href="/blog/ai-operations-audit-checklist-australia" data-cta="not-ready-checklist" data-cta-placement="missed-call-calculator">Not ready to talk? Read the AI Operations Audit checklist</Link>
        </div>
      </section>

      <section className="agency-wrap agency-section mcc-split" aria-labelledby="what-it-does">
        <h2 id="what-it-does" data-reveal>What the calculator does</h2>
        <div className="mcc-copy">
          <p>It estimates what unanswered calls cost a trade or service business over a year, in Australian dollars. It then shows how long a system that answers or texts back those callers would take to pay for itself.</p>
          <p>We built it around the sums in our <Link className="mcc-a" href="/work/hvac-enquiry-response-system">air conditioning enquiry response case study</Link>. The same maths works for plumbers, electricians and any business that books jobs by phone. If the numbers stack up for you, the <Link className="mcc-a" href="/solutions/ai-receptionist">AI receptionist page</Link> explains what we would set up.</p>
        </div>
      </section>

      <section className="agency-wrap agency-section mcc-split" aria-labelledby="how-we-work-it-out">
        <h2 id="how-we-work-it-out" data-reveal>How we work it out</h2>
        <div className="mcc-copy">
          <dl className="mcc-method">
            {method.map(([term, definition]) => <div key={term}><dt>{term}</dt><dd>{definition}</dd></div>)}
          </dl>
          <div className="mcc-table glass">
            <div className="mcc-table-scroll" role="region" aria-label="Worked examples" tabIndex={0}>
              <table>
                <thead>
                  <tr><th scope="col">Worked examples</th>{examples.map(e => <th key={e.preset.name} scope="col">{e.preset.name}</th>)}</tr>
                </thead>
                <tbody>
                  {exampleRows.map(([label, value]) => (
                    <tr key={label}><th scope="row">{label}</th>{examples.map(e => <td key={e.preset.name}>{value(e)}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mcc-note">Worked examples, not client results. Each uses a {DEFAULT_COSTS.margin}% gross margin, a {money(DEFAULT_COSTS.build)} build and {money(DEFAULT_COSTS.running)} a month in running cost. These are the three examples you can load in the calculator.</p>
        </div>
      </section>

      <section className="agency-wrap agency-section mcc-split" aria-labelledby="read-it-honestly">
        <h2 id="read-it-honestly" data-reveal>Read the result honestly</h2>
        <div className="mcc-copy">
          <p>The share of missed calls that are new jobs, and your booking rate, are your own estimates. There is no published Australian measurement of how many calls trade businesses miss, so we do not give you a figure to trust. Check your phone log for a fortnight and use what you find.</p>
          <p>At low call volumes the system does not pay for itself. In the cautious example, {low.preset.calls} missed calls a week on {money(low.preset.jobValue)} jobs leaves you about {money(Math.abs(low.result.monthlyNet))} a month worse off after running costs. A simple missed-call text-back may be all you need.</p>
        </div>
      </section>

      <section className="agency-wrap agency-section mcc-split" aria-labelledby="the-costs">
        <h2 id="the-costs" data-reveal>Where the cost figures come from</h2>
        <div className="mcc-copy">
          <p>The running cost of {money(DEFAULT_COSTS.running)} a month is our support plan at A$490 a month plus roughly A$400 a year of AI and phone usage, which is about A$33 a month. The build cost of {money(DEFAULT_COSTS.build)} is where our implementation pricing starts. If you have a quote, use those figures.</p>
          <p>The example job values are assumptions set against published Australian installation price guides. The {DEFAULT_COSTS.margin}% gross margin is the top of the 21 to 30% range that the largest group of tradies reported in a 2025 Australian survey. Both are listed under Sources. Use your own margin if you know it.</p>
        </div>
      </section>

      <section className="agency-wrap agency-section mcc-split" aria-labelledby="sources">
        <h2 id="sources" data-reveal>Sources</h2>
        <ul className="mcc-sources">
          {sources.map(source => (
            <li key={source.url}><a className="mcc-a" href={source.url} rel="noopener" target="_blank">{source.label}</a> <span>({source.date})</span></li>
          ))}
        </ul>
      </section>

      <Closing />
    </article>
  );
}
