import Link from "next/link";
import CallbackForm from "@/components/CallbackForm";
import { agencyMeta, DetailPage, type Detail } from "@/components/Agency";
import { CityFactsCard, CityFaq, CityPrices, CitySources, CityTable, OtherCities, type CitySource } from "@/components/pages/city/CityParts";

const detail: Detail = {
  path: "/ai-implementation-melbourne",
  title: "Melbourne AI automation agency and consultant",
  description: "A remote AI agency and consultant for Melbourne businesses with 5 to 50 staff: quote follow-up, CRM and calls. A$1,000 audit, builds from A$3,500.",
  label: "Melbourne and Victoria",
  heading: "An AI agency and AI consultant for Melbourne businesses, delivered remotely.",
  lead: "We help Melbourne builders, trades, clinics and service firms stop losing work between the first enquiry and the signed quote. Everything runs over video calls on Melbourne time, from a business with no Melbourne office.",
  sections: [
    ["Why the first project is usually small", "One workflow, one or two systems, tested on your real enquiries. It is cheaper to find out what works on a single quote process than to plan an AI strategy for the whole business."],
    ["What you own at the end", "The automation runs in accounts registered to your business. If you stop working with us, it keeps running, and the documentation explains how to change it."],
    ["What happens on the free call", "We ask how one process runs today, which software it touches and how often it happens. If a setting in your existing software covers it, we tell you that and the call ends there."],
  ],
  links: [
    ["AI for builders", "/industries/builders"],
    ["Case study: construction CRM", "/work/construction-crm"],
    ["ServiceM8: what is built in and what to add", "/integrations/servicem8"],
    ["AI receptionist", "/solutions/ai-receptionist"],
    ["AI for clinics", "/industries/clinics"],
    ["Cliniko AI and automation", "/integrations/cliniko"],
    ["Xero automation", "/integrations/xero"],
    ["Christmas and January call cover", "/blog/christmas-january-call-cover-australia"],
    ["Pricing", "/pricing"],
  ],
};

export const metadata = agencyMeta(detail.path, detail.title, detail.description);

const areas = [
  ["Melbourne City", "40,685", "35% in the CBD (West)"],
  ["Wyndham", "31,682", "24% in Tarneit, Mount Cottrell and surrounds"],
  ["Boroondara", "25,543", "Hawthorn and Balwyn lead"],
  ["Whittlesea and Wallan", "23,141", "Epping and Thomastown lead"],
  ["Monash", "22,906", "Mount Waverley, Oakleigh and Huntingdale lead"],
];

const faq = [
  ["Can AI answer our phones in Victoria?", "Yes, an AI receptionist can answer, take details and pass urgent calls to a person. Recording is covered in Victoria by the Surveillance Devices Act 1999, consent rules differ between states, and callers from interstate may be covered by their own state’s law. Every system we build tells callers they are recorded and speaking with an AI. We are not lawyers, so get advice for your situation."],
  ["What times are calls, given you are not in Melbourne?", "We have no Melbourne office and do not do site visits, so every call is on video, booked on weekdays between 9am and 5pm Melbourne time. Melbourne is on AEST (UTC+10), moving to AEDT (UTC+11) for daylight saving from 4 October 2026 to 4 April 2027."],
  ["Is there Victorian government help with AI for a small business?", "The federal Digital Solutions program offers low-cost one-on-one digital advice, including on AI, and in Victoria it is delivered by the Melbourne Innovation Centre. We found no Victorian state grant open for AI or digital adoption on 3 December 2026."],
] as const;

const sources: CitySource[] = [
  { publisher: "Australian Small Business and Family Enterprise Ombudsman", title: "Location of Australia’s small businesses: regional and metropolitan areas", date: "February 2024 (data at 30 June 2023)", href: "https://www.asbfeo.gov.au/sites/default/files/2024-04/Small%20Businesses%20in%20Regional%20and%20Metropolitan%20Areas%202024%20update.pdf" },
  { publisher: "Australian Small Business and Family Enterprise Ombudsman", title: "Location of Australia’s small businesses by state and territory", date: "February 2024 (data at 30 June 2023)", href: "https://www.asbfeo.gov.au/sites/default/files/2024-03/Location%20of%20Australia%E2%80%99s%20small%20businesses%20by%20state%20and%20territory.pdf" },
  { publisher: "NSW Government", title: "Daylight saving (lists the states that observe it and the 2026 to 2027 dates)", date: "viewed 1 December 2026", href: "https://www.nsw.gov.au/living-in-nsw/daylight-saving" },
  { publisher: "Victorian Legislation", title: "Surveillance Devices Act 1999 (Vic), version 048", date: "in force from 10 December 2025, viewed 3 December 2026", href: "https://www.legislation.vic.gov.au/in-force/acts/surveillance-devices-act-1999" },
  { publisher: "business.gov.au", title: "Digital Solutions: providers by state", date: "viewed 3 December 2026", href: "https://business.gov.au/digitalsolutions" },
  { publisher: "bajwaa.dev", title: "Google Ads monthly search volume for searches made from inside Melbourne, and Google Trends interest by state", date: "collected 1 December 2026", note: "Pulled through third-party keyword tools. Search volume shows interest, not the number of customers a vendor has." },
];

export default function Page() {
  return (
    <DetailPage
      detail={detail}
      visual={<CityFactsCard
        title="Greater Melbourne small businesses"
        facts={[["550,957", "small businesses (0 to 19 staff)"], ["43,626", "of them employ 5 to 19 people"], ["10,001", "fewer than a year earlier, the only capital to fall"]]}
        source="ASBFEO, February 2024, data at 30 June 2023."
      />}
      after={<>
        <CityFaq
          path={detail.path}
          id="melbourne-faq"
          kicker="Melbourne FAQs"
          heading="What Melbourne owners ask first."
          items={faq}
          after={<>
            <p className="city-note">More detail: <Link href="/blog/ai-call-recording-laws-australia">AI call recording laws in Australia, state by state</Link>.</p>
            <OtherCities current={detail.path} />
          </>}
        />
        <CitySources id="melbourne-sources" items={sources} />
        <div className="agency-wrap callback-wrap">
          <CallbackForm placement="melbourne" />
        </div>
      </>}
    >
      <section className="agency-wrap agency-section" aria-labelledby="melbourne-answer">
        <p className="kicker">AI agency for Melbourne</p>
        <h2 id="melbourne-answer" data-reveal>What we do for Melbourne businesses.</h2>
        <p className="section-lead">bajwaa.dev is a small AI automation agency and consultancy that works with Melbourne businesses remotely. The usual first project is the gap between an enquiry and a decision: calls that go to voicemail, quotes nobody follows up and details typed into three systems. We connect the software you already use, add AI where a repetitive judgement call slows staff down, and keep a person approving anything that matters. A free 20-minute call tells you if it is worth doing.</p>
        <p className="section-lead">To be plain about it: no Melbourne office, no local staff, no site visits. If you want an agency you can drop in on in Richmond or Collingwood, choose a local one. If video calls suit you, the price and the process are the same as for any Australian client.</p>
      </section>

      <section className="city-band" aria-labelledby="melbourne-mix">
        <div className="agency-wrap agency-section">
          <p className="kicker">Melbourne’s business mix</p>
          <h2 id="melbourne-mix" data-reveal>Where Melbourne’s small businesses are, and what fills their week.</h2>
          <div className="city-prose">
            <p>Greater Melbourne had <strong>550,957 small businesses</strong> at 30 June 2023, 79% of Victoria’s. <strong>43,626 employed 5 to 19 people</strong> and another 11,920 businesses employed 20 to 99. Three of the five areas in Australia with the most small businesses were in Greater Melbourne: Melbourne City, Wyndham and Boroondara.</p>
            <p>Melbourne was also the only capital where small business numbers fell that year, by 10,001 (1.8%). The Ombudsman named construction, administrative and support services, and other services (personal, repair and maintenance businesses) as the main contributors. For the builders and trades still trading, that is a reason to look hard at the work that slips through: enquiries that are never answered and quotes that are never chased.</p>
          </div>
          <CityTable
            label="Greater Melbourne areas with the most small businesses, 30 June 2023"
            columns={["Area", "Small businesses", "Where they cluster"]}
            rows={areas}
          />
        </div>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="melbourne-software">
        <p className="kicker">Software</p>
        <h2 id="melbourne-software" data-reveal>The software Melbourne businesses research.</h2>
        <div className="city-prose">
          <p>Searches made from inside Melbourne each month include about 5,400 for Cliniko, 3,600 for ServiceM8, 1,900 each for simPRO and AroFlo, and 4,400 for n8n. Google Trends puts Victoria second only to NSW for interest in Cliniko. Searches for “ai receptionist” from inside Melbourne (260 a month) match Sydney’s. Search volume shows interest, not how many businesses use a tool.</p>
          <p>For a Melbourne builder or trade, the usual pairing is a job tool (ServiceM8, simPRO, AroFlo or Tradify) with Xero or MYOB, sometimes with HubSpot for the sales side. For clinics it is Cliniko with Xero. If you run ServiceM8, check its own quote follow-up feature first: our <Link href="/integrations/servicem8">ServiceM8 page</Link> covers what is built in and what is worth adding. For clinics, our <Link href="/integrations/cliniko">Cliniko page</Link> does the same for reminders, recalls and the AI receptionists that connect to Cliniko, and our <Link href="/integrations/xero">Xero automation page</Link> covers invoices and payments.</p>
          <p>Builders and clinics are the two groups we hear from most in Melbourne. Start with <Link href="/industries/builders">AI for builders and renovators</Link> or <Link href="/industries/clinics">AI for clinics and allied health</Link>.</p>
        </div>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="melbourne-rules">
        <p className="kicker">Victorian rules and programs</p>
        <h2 id="melbourne-rules" data-reveal>Victorian rules and programs to know first.</h2>
        <div className="city-prose">
          <p>Call recording in Victoria is covered by the <a href="https://www.legislation.vic.gov.au/in-force/acts/surveillance-devices-act-1999">Surveillance Devices Act 1999</a>. Consent rules for recording differ between states, so a business that takes calls from interstate customers should get advice for its situation before any system records calls. We are not lawyers. Every system we build announces the recording and the AI at the start of the call.</p>
          <p>The federal <a href="https://business.gov.au/digitalsolutions">Digital Solutions</a> program offers businesses with fewer than 20 full-time staff up to 5 hours of one-on-one digital advice for a small fee, plus free workshops, with AI as one of its topics. In Victoria it is delivered by the Melbourne Innovation Centre.</p>
          <p>We found no Victorian state grant open for AI or digital adoption by small businesses when we checked on 3 December 2026. Check Business Victoria before you plan around one.</p>
        </div>
      </section>

      <section className="city-band" aria-labelledby="melbourne-after-hours">
        <div className="agency-wrap agency-section">
          <p className="kicker">After hours</p>
          <h2 id="melbourne-after-hours" data-reveal>After-hours and overflow calls in Melbourne.</h2>
          <div className="city-prose">
            <p>Melbourne’s summer close-down falls inside daylight saving, on AEDT (UTC+11). If you shut for a few weeks over Christmas, enquiries for next year’s work still arrive while you are away. If nobody will be answering, our <Link href="/blog/christmas-january-call-cover-australia">Christmas and January call cover guide</Link> compares a Melbourne answering service, an AI receptionist and missed-call text-back, with prices checked on 3 December 2026 and closure message scripts. Check Victoria’s own public holiday list for the dates.</p>
            <p>For overflow the rest of the year, when the front desk or the office is on another call, our <Link href="/solutions/ai-receptionist">AI receptionist page</Link> explains how calls are answered, sorted and passed to a person.</p>
          </div>
        </div>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="melbourne-example">
        <p className="kicker">Worked example</p>
        <h2 id="melbourne-example" data-reveal>Quote follow-up for a Melbourne renovation builder.</h2>
        <p className="section-lead">An example with stated assumptions, not a client result. The numbers that matter are yours.</p>
        <div className="city-example">
          <span className="city-tag">Worked example · assumptions</span>
          <h3>Every quote gets a follow-up on day 3 and day 10, until the client answers</h3>
          <ul>
            <li><strong>Quotes sent a month:</strong> 20</li>
            <li><strong>Average accepted job:</strong> A$12,000</li>
            <li><strong>Current win rate:</strong> 25%, so 5 jobs a month</li>
            <li><strong>Gross margin:</strong> 20%</li>
            <li><strong>Assumed lift from consistent follow-up:</strong> 1 extra job every 2 months (0.5 a month)</li>
            <li><strong>Running costs:</strong> A$50 a month</li>
          </ul>
          <ol>
            <li>One extra job is worth A$12,000 × 20% = <strong>A$2,400 gross profit</strong>.</li>
            <li>At 0.5 extra jobs a month: 0.5 × A$2,400 = A$1,200 a month, or <strong>A$14,400 a year</strong>.</li>
            <li>Year one cost without support: A$3,500 + (A$50 × 12) = <strong>A$4,100</strong>.</li>
            <li>Break-even: A$4,100 ÷ A$2,400 = 1.7, so <strong>2 extra jobs in the first year</strong> cover the cost.</li>
          </ol>
          <p>We cannot promise any extra wins. Measure your win rate for a month or two first. If you already win most quotes, or you ring every client yourself, the lift will be smaller and the build may not pay.</p>
        </div>
      </section>

      <section className="city-band" aria-labelledby="melbourne-remote">
        <div className="agency-wrap agency-section">
          <p className="kicker">Remote delivery</p>
          <h2 id="melbourne-remote" data-reveal>Working together from a distance.</h2>
          <div className="city-prose">
            <p>Melbourne shares Sydney’s clock: AEST (UTC+10), and AEDT (UTC+11) during daylight saving from 4 October 2026 to 4 April 2027. You pick up to three weekday slots between 9am and 5pm Melbourne time on the booking form, and we aim to confirm one within a business day.</p>
            <p>The free call and the audit sessions are on video with screen share, so we can watch how a quote actually moves through your inbox and software. The build happens in your accounts with access you grant and can remove. Testing uses real enquiries from your business, and handover is a recorded session plus written steps, so a site supervisor who could not join can watch it later.</p>
          </div>
        </div>
      </section>

      <CityPrices id="melbourne-pricing" lead="Melbourne businesses pay the same as every other Australian client. The total is confirmed in writing before work starts." />

      <section className="agency-wrap agency-section" aria-labelledby="melbourne-not">
        <p className="kicker">Honest limits</p>
        <h2 id="melbourne-not" data-reveal>When this is not worth it.</h2>
        <ul className="city-not">
          <li>You send fewer than about 8 quotes a month. A reminder in your calendar does the same job for free.</li>
          <li>Your job software already follows up quotes. ServiceM8’s Automation add-on, for example, sends quote follow-ups by email or SMS. Use it before paying for a build.</li>
          <li>Most of your work comes from repeat clients who ring you directly. There is little to follow up.</li>
          <li>You need an agency in the room, or one that also runs your ads and website. We do neither.</li>
        </ul>
      </section>
    </DetailPage>
  );
}
