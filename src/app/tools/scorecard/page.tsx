import type { Metadata } from "next";
import { Closing, PageHero } from "@/components/Agency";
import ScorecardClient from "@/components/pages/scorecard/ScorecardClient";
import ScorecardResult from "@/components/pages/scorecard/ScorecardResult";
import { callLabel } from "@/lib/call-label";
import { pageMetadata } from "@/lib/page-metadata";
import { BAND_TEXT, hasAnyAnswer, MAX_SCORE, OVER_50_NOTE, parseAnswers, scoreAnswers, scoredQuestions } from "@/lib/scorecard";
import { SITE_ORIGIN } from "@/lib/site-identity";
import "@/components/pages/scorecard/scorecard.css";

const path = "/tools/scorecard";
const title = "AI readiness scorecard: find your enquiry leaks";
const description = "Nine tap questions, a score out of 14 and your top two enquiry leaks on screen. Free, no email needed, with the scoring rule published.";

type Params = Record<string, string | string[] | undefined>;

// Result URLs (any q param) are noindex; the empty scorecard is indexable (round 2 spec 6b).
export async function generateMetadata({ searchParams }: { searchParams: Promise<Params> }): Promise<Metadata> {
  const params = await searchParams;
  const base = pageMetadata(path, title, description);
  return hasAnyAnswer(params) ? { ...base, robots: { index: false, follow: true } } : base;
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Free tools", item: `${SITE_ORIGIN}/tools` },
        { "@type": "ListItem", position: 3, name: "Enquiry Leak Scorecard", item: `${SITE_ORIGIN}${path}` },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_ORIGIN}${path}#webpage`,
      url: `${SITE_ORIGIN}${path}`,
      name: title,
      description,
      inLanguage: "en-AU",
      isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
      publisher: { "@id": `${SITE_ORIGIN}/#organisation` },
    },
  ],
};

export default async function ScorecardPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const answers = parseAnswers(params);
  const result = answers ? scoreAnswers(answers) : null;
  const label = callLabel();
  return (
    <article className="agency scorecard-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        kicker="Free tool · no email needed"
        title="Find your enquiry leaks in 3 minutes"
        lead="Nine tap questions. You get a score out of 14, your top two enquiry leaks and one suggested next step, on this screen. Nothing is emailed or stored, and the scoring rule is published below."
        actions={<a href="#scorecard" className="agency-button" data-cta="scorecard-start" data-cta-placement="scorecard-hero">Start the scorecard <span aria-hidden="true">↓</span></a>}
      />

      <section className="agency-wrap agency-section scorecard-wrap" id="scorecard" aria-label="Enquiry Leak Scorecard">
        {result
          ? <>
              <ScorecardResult result={result} callLabel={label} />
              <p className="scorecard-again"><a href={`${path}#scorecard`}>Start again</a></p>
            </>
          : hasAnyAnswer(params)
            ? <><p className="scorecard-error" role="alert">Please answer all nine questions to see your score.</p><ScorecardClient callLabel={label} /></>
            : <ScorecardClient callLabel={label} />}
      </section>

      <section className="agency-wrap agency-section scorecard-rule" aria-labelledby="rule-heading">
        <h2 id="rule-heading" data-reveal>How the score works</h2>
        <p>Questions 1 to 7 each score 0, 1 or 2 points: the first answer is 0, the middle answer 1 and the last answer 2. Your score is the total, from 0 to {MAX_SCORE}. Questions 8 and 9 are about fit and are not scored.</p>
        <p>Your top two leaks are the two lowest-scoring questions. When two questions score the same, the earlier question comes first.</p>
        <p>The band is checked in this order:</p>
        <ol className="check-list">
          <li><strong>Band C</strong>, a score of 11 to 14, or a team of just you: “{BAND_TEXT.c}”</li>
          <li><strong>Band A</strong>, a score of 0 to 6 with 5 to 50 staff: “{BAND_TEXT.a}” With more than 50 staff, Band A adds: “{OVER_50_NOTE}”</li>
          <li><strong>Band B</strong>, everything else: “{BAND_TEXT.b}”</li>
        </ol>
        <p>The seven leaks: {scoredQuestions.map(q => q.leak.replace(/^The /, "the ")).join(", ").replace(/, ([^,]*)$/, " and $1")}.</p>
      </section>

      <Closing notReady={false} offer={false} placement="scorecard-close" />
    </article>
  );
}
