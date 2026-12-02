import Link from "next/link";
import { Closing, PageHero, SecondaryLink, CallLink } from "@/components/Agency";
import { pageMetadata } from "@/lib/page-metadata";
import "@/components/pages/topic/topic.css";

export const metadata = pageMetadata(
  "/tools",
  "Free calculators for trades and small teams",
  "Two free calculators for Australian businesses: what missed calls cost a trade business, and what automating a task could save your team. No sign-up.",
);

const origin = "https://bajwaa.dev";

const tools = [
  {
    href: "/tools/missed-call-calculator",
    title: "Missed call cost calculator for trades",
    copy: "Enter your missed calls, booking rate and average job value to see the revenue, gross profit and payback time in AUD. Built for air conditioning, plumbing, electrical and other trade businesses.",
  },
  {
    href: "/tools/roi-calculator",
    title: "Automation ROI calculator",
    copy: "Enter your team size, hourly rate and the hours a week a task takes by hand to estimate the time and money automation could give back, before you decide whether to build anything.",
  },
] as const;

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: origin },
    { "@type": "ListItem", position: 2, name: "Tools", item: `${origin}/tools` },
  ],
};

export default function ToolsPage() {
  return (
    <article className="agency topic-page topic-hub">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <PageHero
        kicker="Free tools"
        title="Free calculators for trades and small teams"
        lead="Two calculators that put your own numbers on a problem before you spend anything on fixing it. They run in your browser, need no account and do not store what you type."
        actions={<><CallLink /><SecondaryLink href="#calculators">Open a calculator</SecondaryLink></>}
      />
      <section className="agency-wrap agency-section topic-section" id="calculators" aria-labelledby="calculators-heading">
        <h2 id="calculators-heading" data-reveal>Pick a calculator</h2>
        <p className="section-lead" data-reveal>Both start from your own numbers, and you can change every input. If the result says a fix is not worth it, that is a useful answer too.</p>
        <div className="topic-grid">
          {tools.map((tool, i) => (
            <Link key={tool.href} href={tool.href} className="topic-hub-card glass" data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
              <h3>{tool.title}</h3>
              <p>{tool.copy}</p>
              <span className="topic-arrow" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
        <p className="topic-note">Want the result checked against your real call or job data? <Link className="topic-a" href="/solutions/ai-receptionist">See how an AI receptionist handles missed calls</Link> or <Link className="topic-a" href="/ai-operations-audit">see what the A$1,000 audit covers</Link>.</p>
      </section>
      <Closing />
    </article>
  );
}
