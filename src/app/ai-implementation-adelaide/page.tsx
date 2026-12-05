import Link from "next/link";
import CallbackForm from "@/components/CallbackForm";
import { agencyMeta, DetailPage, type Detail } from "@/components/Agency";
import CityClock from "@/components/pages/city/CityClock";
import { CityFaq, CityPrices, CitySources, CityTable, OtherCities, type CitySource } from "@/components/pages/city/CityParts";

const detail: Detail = {
  path: "/ai-implementation-adelaide",
  title: "Adelaide AI consultant and AI automation",
  description: "A remote AI consultant for Adelaide and South Australian businesses with 5 to 50 staff, booked on Adelaide time. A$1,000 audit, builds from A$3,500.",
  label: "Adelaide and South Australia",
  heading: "AI consultant and AI agency for Adelaide businesses, working remotely on Adelaide time.",
  lead: "We help Adelaide trades, builders and service businesses cut the admin between the job and the invoice, using the job software and accounts they already have. It is all done over video calls. We have no office in Adelaide or South Australia.",
  sections: [
    ["Small first, then decide", "The first build is one workflow across one or two systems. If it does what the audit said it would, you can add the next one. If not, you have spent A$3,500, not a year’s budget."],
    ["Regional South Australia works the same way", "A contractor in Mount Gambier, Murray Bridge or Port Lincoln works with us exactly as an Adelaide one does. 23% of South Australia’s small businesses are outside Greater Adelaide."],
    ["Your accounts, your data", "We build in accounts registered to your business, with access you can remove at any time. Nothing depends on a login that belongs to us."],
  ],
  links: [
    ["Business process automation", "/solutions/business-process-automation"],
    ["AI for builders", "/industries/builders"],
    ["n8n, Make or Zapier for Australian businesses", "/blog/n8n-vs-make-vs-zapier-australia"],
    ["AI for electricians", "/industries/electricians"],
    ["simPRO AI and automation", "/integrations/simpro"],
    ["Xero automation", "/integrations/xero"],
    ["Christmas and January call cover", "/blog/christmas-january-call-cover-australia"],
    ["Case study: construction CRM", "/work/construction-crm"],
    ["Pricing", "/pricing"],
  ],
};

export const metadata = agencyMeta(detail.path, detail.title, detail.description);

const industries = [
  ["Construction", "16.6%"],
  ["Rental, hiring and real estate services", "12.5%"],
  ["Agriculture, forestry and fisheries", "11.0%"],
  ["Professional, scientific and technical services", "10.4%"],
  ["Retail trade, accommodation and food services", "9.8%"],
];

const faq = [
  ["How does the half-hour time difference work?", "You book in Adelaide time and we work to it, over video, because we have no Adelaide office and do not visit sites. The booking form offers weekday slots from 9am to 5pm in your own time zone. Adelaide is on ACST (UTC+9:30), and ACDT (UTC+10:30) during daylight saving from 4 October 2026 to 4 April 2027, so it stays half an hour behind Sydney and Melbourne all year."],
  ["Can an AI receptionist record calls in South Australia?", "Recording is covered in South Australia by the Surveillance Devices Act 2016, and consent rules differ between states, so get advice for your situation before you record. Every phone system we build tells callers at the start that the call is recorded and that they are speaking with an AI, so they can ask for a person. We are not lawyers."],
  ["Is the SA AI Capability Pilot Program open?", "Not for new businesses when we checked on 3 December 2026. Its current intake is full and it has a waitlist. It offers 9 hours of support to adopt AI for South Australian small and family businesses, so it is worth joining the waitlist before you pay anyone, including us."],
  ["We would rather work with someone in Adelaide. Where do we look?", "The South Australian Government runs an AI Capability Directory that lists South Australian AI organisations by category and sector. It is a sensible place to start if a local provider matters to you."],
] as const;

const sources: CitySource[] = [
  { publisher: "Australian Small Business and Family Enterprise Ombudsman", title: "Location of Australia’s small businesses by state and territory", date: "February 2024 (data at 30 June 2023)", href: "https://www.asbfeo.gov.au/sites/default/files/2024-03/Location%20of%20Australia%E2%80%99s%20small%20businesses%20by%20state%20and%20territory.pdf" },
  { publisher: "Government of South Australia, Office for Small and Family Business", title: "South Australia’s Small Business Strategy 2023 to 2030", date: "2023", href: "https://business.sa.gov.au/file/downloads/south-australias-small-business-strategy-2023-2030" },
  { publisher: "Government of South Australia", title: "AI Capability Directory SA", date: "viewed 1 December 2026", href: "https://aidirectory.statedevelopment.sa.gov.au/" },
  { publisher: "NSW Government", title: "Daylight saving (lists the states that observe it and the 2026 to 2027 dates)", date: "viewed 1 December 2026", href: "https://www.nsw.gov.au/living-in-nsw/daylight-saving" },
  { publisher: "South Australian Legislation", title: "Surveillance Devices Act 2016 (SA)", date: "current version, viewed 3 December 2026", href: "https://www.legislation.sa.gov.au/lz?path=%2FC%2FA%2FSURVEILLANCE%20DEVICES%20ACT%202016" },
  { publisher: "business.gov.au", title: "AI Capability Pilot Program (SA)", date: "intake full, waitlist open, viewed 3 December 2026", href: "https://business.gov.au/grants-and-programs/ai-capability-pilot-program-sa" },
  { publisher: "business.gov.au", title: "Digital Solutions: providers by state", date: "viewed 3 December 2026", href: "https://business.gov.au/digitalsolutions" },
  { publisher: "SafeWork SA", title: "Public holidays", date: "2026 to 2027 dates, viewed 3 December 2026", href: "https://www.safework.sa.gov.au/resources/public-holidays" },
  { publisher: "bajwaa.dev", title: "Google Ads monthly search volume for searches made from inside Adelaide and Sydney, and Google Trends interest by state", date: "collected 1 December 2026", note: "Pulled through third-party keyword tools. Search volume shows interest, not the number of customers a vendor has." },
];

export default function Page() {
  return (
    <DetailPage
      detail={detail}
      visual={<CityClock
        zone="Australia/Adelaide"
        city="Adelaide"
        compareZone="Australia/Sydney"
        compareShort="Syd / Melb"
        compareName="Sydney and Melbourne"
        fallback={{ label: "ACST (UTC+9:30)", day: "Daylight saving (ACDT) from October to April.", caption: "Sydney and Melbourne are half an hour ahead of Adelaide all year, including during daylight saving." }}
        closing="We book Adelaide calls in Adelaide hours."
      />}
      after={<>
        <CityFaq
          path={detail.path}
          id="adelaide-faq"
          kicker="Adelaide FAQs"
          heading="Questions Adelaide owners ask before a call."
          items={faq}
          after={<>
            <p className="city-note">More detail: <Link href="/blog/ai-call-recording-laws-australia">AI call recording laws in Australia, state by state</Link>.</p>
            <OtherCities current={detail.path} />
          </>}
        />
        <CitySources id="adelaide-sources" items={sources} />
        <div className="agency-wrap callback-wrap">
          <CallbackForm placement="adelaide" />
        </div>
      </>}
    >
      <section className="agency-wrap agency-section" aria-labelledby="adelaide-answer">
        <p className="kicker">AI automation agency for Adelaide</p>
        <h2 id="adelaide-answer" data-reveal>What an AI consultant does for an Adelaide business.</h2>
        <p className="section-lead">bajwaa.dev is an AI automation agency that works with Adelaide and South Australian businesses remotely. We look at one recurring job in your week, such as chasing job notes before invoicing or following up quotes, and connect the software you already use so most of it happens on its own. A person approves anything that sends money or messages a customer. The 20-minute call is free, the audit is A$1,000 fixed price and builds start from A$3,500.</p>
        <p className="section-lead">We do not have an Adelaide office or anyone on the ground in South Australia, and we do not do site visits. If you would rather work with a local firm, the South Australian Government’s AI Capability Directory lists them.</p>
      </section>

      <section className="city-band" aria-labelledby="adelaide-mix">
        <div className="agency-wrap agency-section">
          <p className="kicker">Adelaide’s business mix</p>
          <h2 id="adelaide-mix" data-reveal>What Adelaide’s small businesses do all week.</h2>
          <div className="city-prose">
            <p>South Australia had <strong>155,221 small businesses</strong> at 30 June 2023, and 76% of them (118,344) were in Greater Adelaide. <strong>11,095 employed 5 to 19 people</strong> and another 2,982 businesses employed 20 to 99. The Adelaide areas with the most small businesses were Adelaide City (12,024), Onkaparinga (9,845, including McLaren Vale and Aldinga), Charles Sturt (9,527), Salisbury (8,684) and the Adelaide Hills (7,342).</p>
            <p>The state’s Small Business Strategy puts construction first by number of small businesses, with rental, hiring and real estate second and agriculture third. These are state figures, so agriculture includes the regions, though Greater Adelaide itself takes in McLaren Vale and the Adelaide Hills. The same strategy reports that South Australia has the second highest small business survival rate in the country: 55.1% of those that started in 2016-17 or 2017-18 were still trading in 2020-21, against 51.9% nationally.</p>
            <p>For a 10 to 30 person contractor, the week usually goes on scheduling crews, closing out jobs and getting invoices out. The bottleneck is often the step between “job done” and “invoice sent”, when the office is waiting on notes, photos or a materials list from the field.</p>
          </div>
          <CityTable
            label="South Australia’s top five small business industries"
            columns={["Industry", "Share of SA small businesses"]}
            rows={industries}
          />
        </div>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="adelaide-software">
        <p className="kicker">Software</p>
        <h2 id="adelaide-software" data-reveal>Adelaide leans further towards simPRO and AroFlo.</h2>
        <div className="city-prose">
          <p>From inside Adelaide each month there are about 1,000 searches for ServiceM8, 720 for AroFlo, 480 for simPRO and 1,300 for Cliniko. AroFlo searches are 72% of ServiceM8’s in Adelaide (720 ÷ 1,000), against 43% in Sydney (1,900 ÷ 4,400). Google Trends also shows simPRO taking a larger share of interest in South Australia than in NSW, Queensland or Western Australia. Search volume shows interest, not how many businesses use a tool.</p>
          <p>So an Adelaide project is more likely than most to start from simPRO or AroFlo, paired with Xero or MYOB. What they connect to depends on your plan and the vendor’s current integrations, so the audit checks your account before anything is quoted. Our <Link href="/integrations/simpro">simPRO page</Link> covers what the simPRO group’s own AI now does across simPRO and AroFlo, and our <Link href="/integrations/xero">Xero automation page</Link> covers getting jobs invoiced. For the automation layer we compare Make, n8n and Zapier in <Link href="/blog/n8n-vs-make-vs-zapier-australia">this guide</Link>.</p>
          <p>Construction is South Australia’s biggest small business group, so the pages most Adelaide owners start with are <Link href="/industries/builders">AI for builders and renovators</Link> and <Link href="/industries/electricians">AI for electricians</Link>.</p>
        </div>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="adelaide-rules">
        <p className="kicker">South Australian rules and programs</p>
        <h2 id="adelaide-rules" data-reveal>South Australian rules and programs to know first.</h2>
        <div className="city-prose">
          <p>Call recording in South Australia is covered by the <a href="https://www.legislation.sa.gov.au/lz?path=%2FC%2FA%2FSURVEILLANCE%20DEVICES%20ACT%202016">Surveillance Devices Act 2016</a>. Consent rules for recording differ between states, so get advice for your situation before any system records calls. We are not lawyers. Every system we build announces the recording and the AI at the start of the call.</p>
          <p>The state’s <a href="https://business.gov.au/grants-and-programs/ai-capability-pilot-program-sa">AI Capability Pilot Program</a> offers South Australian small and family businesses 9 hours of support to adopt AI, through an AI build day, one-on-one coaching and ongoing guidance. When we checked on 3 December 2026 the current intake was full and a waitlist was open. Join it before paying anyone, including us.</p>
          <p>The federal <a href="https://business.gov.au/digitalsolutions">Digital Solutions</a> program offers businesses with fewer than 20 full-time staff up to 5 hours of one-on-one digital advice for a small fee, plus free workshops. In South Australia business.gov.au lists Adelaide Business Hub as the provider.</p>
        </div>
      </section>

      <section className="city-band" aria-labelledby="adelaide-after-hours">
        <div className="agency-wrap agency-section">
          <p className="kicker">After hours</p>
          <h2 id="adelaide-after-hours" data-reveal>After-hours and overflow calls in Adelaide.</h2>
          <div className="city-prose">
            <p>South Australia’s public holidays over the break include two part-days, from 7pm to midnight on Christmas Eve and on New Year’s Eve, as well as Christmas Day, Proclamation Day on 26 December with an additional day on Monday 28 December, and New Year’s Day. Adelaide is on ACDT (UTC+10:30) through all of it. If nobody will be answering, our <Link href="/blog/christmas-january-call-cover-australia">Christmas and January call cover guide</Link> compares an Adelaide answering service, an AI receptionist and missed-call text-back, with prices checked on 3 December 2026.</p>
            <p>For overflow the rest of the year, when the office is waiting on the field and the phone keeps ringing, our <Link href="/solutions/ai-receptionist">AI receptionist page</Link> explains how calls are answered, sorted and passed to a person.</p>
          </div>
        </div>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="adelaide-example">
        <p className="kicker">Worked example</p>
        <h2 id="adelaide-example" data-reveal>Closing out jobs faster for an Adelaide electrical contractor.</h2>
        <p className="section-lead">A worked example with assumptions, not a client result. Swap in your own numbers.</p>
        <div className="city-example">
          <span className="city-tag">Worked example · assumptions</span>
          <h3>A text prompt to the tech when a job closes with missing notes, and a morning list of jobs not ready to invoice</h3>
          <ul>
            <li><strong>Jobs completed a week:</strong> 50</li>
            <li><strong>Office time per job chasing notes, photos or materials today:</strong> 6 minutes</li>
            <li><strong>Office time per job after the build:</strong> 2 minutes</li>
            <li><strong>Cost of the office hour, including super:</strong> A$38</li>
            <li><strong>Running costs for SMS and the automation platform:</strong> A$40 a month</li>
          </ul>
          <ol>
            <li>Time saved: 50 × (6 less 2) = <strong>200 minutes a week</strong>, about 3 hours 20 minutes.</li>
            <li>Over 48 working weeks: 200 × 48 = 9,600 minutes, or <strong>160 hours a year</strong>.</li>
            <li>Value of that time: 160 × A$38 = <strong>A$6,080 a year</strong>.</li>
            <li>Year one cost without support: A$3,500 + (A$40 × 12) = <strong>A$3,980</strong>, leaving A$2,100 ahead. Later years about A$5,600 ahead.</li>
          </ol>
          <p>Invoices also go out sooner, which helps cash flow, but we have not counted that. Before paying for a build, check whether your job software can require notes, photos or materials before a job is closed. If it can, that setting is free and may do most of the work. At 15 jobs a week the same build saves about 48 hours a year, roughly A$1,824, and is not worth A$3,500.</p>
        </div>
      </section>

      <section className="city-band" aria-labelledby="adelaide-remote">
        <div className="agency-wrap agency-section">
          <p className="kicker">Remote delivery</p>
          <h2 id="adelaide-remote" data-reveal>Remote delivery, half an hour behind the east coast.</h2>
          <div className="city-prose">
            <p>Adelaide runs on ACST (UTC+9:30), and on ACDT (UTC+10:30) during daylight saving from 4 October 2026 to 4 April 2027. Because Sydney and Melbourne change on the same dates, Adelaide stays half an hour behind them all year. Brisbane does not change, so in summer Adelaide is half an hour ahead of Brisbane, and in winter half an hour behind.</p>
            <p>None of that is your problem. You choose up to three weekday slots between 9am and 5pm Adelaide time on the booking form, and we aim to confirm one within a business day.</p>
          </div>
          <ol className="city-steps">
            <li data-reveal><h3>Free 20-minute call</h3><p>On video, about one job in your week and the systems it touches.</p></li>
            <li data-reveal><h3>AI Operations Audit</h3><p>Two working sessions on screen share with the people who do the work, then a written plan and quote.</p></li>
            <li data-reveal><h3>Build</h3><p>Built in your simPRO, AroFlo, Xero or other accounts and tested on real jobs.</p></li>
            <li data-reveal><h3>Handover</h3><p>A recorded walkthrough and written steps, so the office and the field both know what changed.</p></li>
          </ol>
        </div>
      </section>

      <CityPrices id="adelaide-pricing" lead="Adelaide and regional South Australian businesses pay the same as every other client, and the total is confirmed in writing before work starts." />

      <section className="agency-wrap agency-section" aria-labelledby="adelaide-not">
        <p className="kicker">Honest limits</p>
        <h2 id="adelaide-not" data-reveal>When this is not worth it.</h2>
        <ul className="city-not">
          <li>You complete fewer than about 20 jobs a week. The worked example shows the saving drops below the build cost.</li>
          <li>A required field or form in your job software would fix it. Use the setting you already pay for.</li>
          <li>Your techs will not use their phones on site. An automation that depends on them replying to a text will not change much.</li>
          <li>You want a provider you can meet in person in Adelaide. Use the state’s AI Capability Directory to find one.</li>
        </ul>
      </section>
    </DetailPage>
  );
}
