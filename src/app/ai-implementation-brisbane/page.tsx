import Link from "next/link";
import CallbackForm from "@/components/CallbackForm";
import { agencyMeta, DetailPage, type Detail } from "@/components/Agency";
import CityClock from "@/components/pages/city/CityClock";
import { CityFaq, CityPrices, CitySources, CityTable, OtherCities, type CitySource } from "@/components/pages/city/CityParts";

const detail: Detail = {
  path: "/ai-implementation-brisbane",
  title: "AI agency and AI automation for Brisbane",
  description: "AI automation for Brisbane and Queensland businesses with 5 to 50 staff, set up remotely on Queensland time. Free call, A$1,000 audit, builds from A$3,500.",
  label: "Brisbane and Queensland",
  heading: "An AI agency for Brisbane businesses: AI automation set up remotely, on Queensland time.",
  lead: "Missed calls, enquiries that sit in an inbox and job details typed twice are where most Brisbane trades and service businesses lose time. We automate those handoffs over video calls. There is no Brisbane office, and Queensland time is the clock we book to.",
  sections: [
    ["Regional Queensland is the same process", "Because everything is remote, a business in Toowoomba, Mackay or on the Gold Coast works with us exactly as a Brisbane one does. More than half of Queensland’s small businesses are outside Greater Brisbane."],
    ["Approval stays with your team", "Anything that books a job, writes to Xero or MYOB, or messages a customer in your name has a review step until you are confident it works. You decide when to remove it."],
    ["When we say no", "If a missed-call text-back app or a setting in your job software solves it, we say so on the free call. A build is only worth quoting when it saves more than it costs to run."],
  ],
  links: [
    ["AI receptionist", "/solutions/ai-receptionist"],
    ["Missed-call cost calculator", "/tools/missed-call-calculator"],
    ["Case study: HVAC enquiry response", "/work/hvac-enquiry-response-system"],
    ["Missed-call text-back for trades", "/blog/missed-call-text-back-systems-home-services"],
    ["Pricing", "/pricing"],
  ],
};

export const metadata = agencyMeta(detail.path, detail.title, detail.description);

const areas = [
  ["Brisbane Inner", "21,463", "45% in Brisbane City"],
  ["Brisbane Inner (North)", "12,585", "27% in Newstead and Bowen Hills"],
  ["Mt Gravatt", "8,972", "28% in Eight Mile Plains"],
  ["Brisbane Inner (West)", "8,215", "36% in Paddington and Milton"],
  ["Holland Park and Yeronga", "8,067", "22% in Coorparoo"],
];

const faq = [
  ["Are you based in Brisbane?", "No. bajwaa.dev works remotely and has no Brisbane office, address or staff, and we do not do site visits. Calls, workflow reviews, testing and handover all happen over video and screen share, booked in Queensland business hours."],
  ["Does daylight saving change our call times?", "Not for you. Queensland does not use daylight saving, so Brisbane stays on AEST (UTC+10) all year. The booking form offers weekday slots from 9am to 5pm in your own time zone, so a 10am Brisbane call is 10am Brisbane time in January and in July."],
  ["Can an AI receptionist answer calls for a Brisbane trade business?", "Yes. It can answer, take the job details, separate urgent work from routine quotes and pass calls to a person when needed. Queensland’s Invasion of Privacy Act 1971 generally lets a party to a call record it, but callers interstate may be covered by stricter laws, so every system we build announces the recording and the AI at the start. We are not lawyers, so get advice for your situation."],
  ["How much does an AI agency cost in Brisbane?", "Our prices are the same across Australia: a free 20-minute call, a fixed A$1,000 audit, builds from A$3,500 and optional support from A$490 a month. Phone work adds usage costs for numbers, SMS and call minutes, billed by the vendor directly."],
  ["We are in regional Queensland. Is that a problem?", "No. The process is identical for Townsville, Toowoomba or the Gold Coast, because none of it depends on being in the same room. The only thing we need is a decent internet connection for the video calls."],
] as const;

const sources: CitySource[] = [
  { publisher: "Australian Small Business and Family Enterprise Ombudsman", title: "Location of Australia’s small businesses by state and territory", date: "February 2024 (data at 30 June 2023)", href: "https://www.asbfeo.gov.au/sites/default/files/2024-03/Location%20of%20Australia%E2%80%99s%20small%20businesses%20by%20state%20and%20territory.pdf" },
  { publisher: "Australian Small Business and Family Enterprise Ombudsman", title: "Location of Australia’s small businesses: regional and metropolitan areas", date: "February 2024 (data at 30 June 2023)", href: "https://www.asbfeo.gov.au/sites/default/files/2024-04/Small%20Businesses%20in%20Regional%20and%20Metropolitan%20Areas%202024%20update.pdf" },
  { publisher: "Queensland Government Statistician’s Office, Queensland Treasury", title: "Small business in Queensland, June 2025", date: "2026 (data at 30 June 2025)", href: "https://www.qgso.qld.gov.au/issues/2881/small-business-qld-202506.pdf" },
  { publisher: "NSW Government", title: "Daylight saving (lists Queensland among the states that do not observe it)", date: "viewed 1 December 2026", href: "https://www.nsw.gov.au/living-in-nsw/daylight-saving" },
  { publisher: "bajwaa.dev", title: "Google Ads monthly search volume for searches made from inside Brisbane, and Google Trends interest by state", date: "collected 1 December 2026", note: "Pulled through third-party keyword tools. Search volume shows interest, not the number of customers a vendor has." },
];

export default function Page() {
  return (
    <DetailPage
      detail={detail}
      visual={<CityClock
        zone="Australia/Brisbane"
        city="Brisbane"
        compareZone="Australia/Sydney"
        compareShort="Syd / Melb"
        compareName="Sydney and Melbourne"
        fallback={{ label: "AEST (UTC+10)", day: "No daylight saving in Queensland, all year.", caption: "Sydney and Melbourne match Brisbane for half the year and are 1 hour ahead during their daylight saving." }}
        closing="We book Brisbane calls in Brisbane hours."
      />}
      after={<>
        <CityFaq
          path={detail.path}
          id="brisbane-faq"
          kicker="Brisbane FAQs"
          heading="Questions from Brisbane and Queensland owners."
          items={faq}
          after={<>
            <p className="city-note">More detail: <Link href="/blog/ai-call-recording-laws-australia">AI call recording laws in Australia, state by state</Link>.</p>
            <OtherCities current={detail.path} />
          </>}
        />
        <CitySources id="brisbane-sources" items={sources} />
        <div className="agency-wrap callback-wrap">
          <CallbackForm placement="brisbane" />
        </div>
      </>}
    >
      <section className="agency-wrap agency-section" aria-labelledby="brisbane-answer">
        <p className="kicker">AI automation in Brisbane</p>
        <h2 id="brisbane-answer" data-reveal>What a remote AI agency does for a Brisbane business.</h2>
        <p className="section-lead">bajwaa.dev sets up AI automation for Brisbane and Queensland businesses with 5 to 50 staff. Most first projects are about the phone and the inbox: every missed call and web enquiry gets a reply straight away, urgent work is separated from routine quotes, and the details land in your job software without anyone typing them. A person still approves anything that books a job or sends money. The free call decides whether it is worth doing, the audit is a fixed A$1,000 and builds start at A$3,500.</p>
        <p className="section-lead">We are not a Brisbane company. There is no office in Fortitude Valley or anywhere else in Queensland, and no one will visit your site. If that matters to you, a local agency is the better choice.</p>
      </section>

      <section className="city-band" aria-labelledby="brisbane-mix">
        <div className="agency-wrap agency-section">
          <p className="kicker">Brisbane’s business mix</p>
          <h2 id="brisbane-mix" data-reveal>Who runs a small business in Brisbane, and where the week goes.</h2>
          <div className="city-prose">
            <p>Queensland had <strong>508,862 small businesses</strong> at 30 June 2025. Construction had the largest share (17.2%), followed by professional, scientific and technical services (12.5%), according to the Queensland Government Statistician’s Office.</p>
            <p>Queensland is unusual: it and Tasmania are the only states where most small businesses sit outside the capital. Greater Brisbane had <strong>221,618 small businesses</strong> at 30 June 2023, 46% of the state’s, and the number grew by 4,345 (2%) that year. <strong>21,420 employed 5 to 19 people</strong> and another 5,792 businesses employed 20 to 99. The fastest growth was in the south and west: Browns Plains, Jimboomba, and Springfield and Redbank.</p>
            <p>For builders and trades, which make up the biggest group, the week fills up with calls taken on a roof or not at all, quotes written at night and jobs keyed into ServiceM8 or simPRO and again into Xero. Brisbane also searches more for “ai for real estate” than any of the other four capitals we checked (140 a month from inside the city). Property managers there deal with a steady flow of maintenance requests, and some property software only opens its API to approved partners, so the audit checks access first.</p>
          </div>
          <CityTable
            label="Greater Brisbane areas with the most small businesses, 30 June 2023"
            columns={["Area", "Small businesses", "Where they cluster"]}
            rows={areas}
          />
        </div>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="brisbane-software">
        <p className="kicker">Software</p>
        <h2 id="brisbane-software" data-reveal>What Brisbane businesses run, by the searches they make.</h2>
        <div className="city-prose">
          <p>From inside Brisbane each month there are about 2,900 searches for ServiceM8, 1,600 for simPRO, 1,000 for AroFlo and 1,900 for Cliniko. Google Trends shows simPRO taking a larger share of interest in Queensland than in NSW. “ai receptionist” gets 210 searches a month from inside Brisbane, close to Sydney’s 260 even though Greater Sydney has more than twice as many small businesses. Search volume shows interest, not how many businesses use a tool.</p>
          <p>The common Brisbane trade setup is a job tool, Xero or MYOB for accounts, a business mobile and a website form. That is enough to build on. We connect them through Make, n8n or Zapier, and for phone work add a number, SMS and, if it is worth it, an AI voice agent.</p>
        </div>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="brisbane-example">
        <p className="kicker">Worked example</p>
        <h2 id="brisbane-example" data-reveal>What missed calls cost a Brisbane trade business.</h2>
        <p className="section-lead">A worked example with assumptions, not a client result. Run your own numbers in the <Link href="/tools/missed-call-calculator">missed-call calculator</Link>.</p>
        <div className="city-example">
          <span className="city-tag">Worked example · assumptions</span>
          <h3>Formula: missed calls a week × share that are new work × share you would book × average job × 48 weeks × gross margin</h3>
          <ul>
            <li><strong>Missed calls a week:</strong> 10</li>
            <li><strong>Share that are new work:</strong> 40%</li>
            <li><strong>Share you would book if you replied within minutes:</strong> 40%</li>
            <li><strong>Average job:</strong> A$600</li>
            <li><strong>Gross margin:</strong> 30%</li>
            <li><strong>Running costs for numbers, SMS and the automation platform:</strong> A$60 a month</li>
          </ul>
          <ol>
            <li>Jobs recovered: 10 × 0.4 × 0.4 = <strong>1.6 a week</strong>.</li>
            <li>Revenue: 1.6 × A$600 × 48 = <strong>A$46,080 a year</strong>.</li>
            <li>Gross profit: A$46,080 × 30% = <strong>A$13,824 a year</strong>, or A$1,152 a month.</li>
            <li>Year one cost: A$3,500 build + (A$60 × 12) = A$4,220. After running costs, A$1,092 a month is left, so the build pays back in about 3 to 4 months.</li>
          </ol>
          <p>Now the quiet case: 4 missed calls a week, 25% new work, 30% booked. That is 4 × 0.25 × 0.3 = 0.3 jobs a week, A$8,640 of revenue and A$2,592 of gross profit a year. Take off A$720 of running costs and A$1,872 is left, so the A$3,500 build takes about 22 months to pay back, and support at A$490 a month would never pay. A cheap missed-call text-back app suits that business better, and we will say so.</p>
        </div>
      </section>

      <section className="city-band" aria-labelledby="brisbane-remote">
        <div className="agency-wrap agency-section">
          <p className="kicker">Remote delivery</p>
          <h2 id="brisbane-remote" data-reveal>Remote delivery on Queensland time.</h2>
          <div className="city-prose">
            <p>Brisbane is on AEST (UTC+10) all year. From 4 October 2026 to 4 April 2027, while NSW, Victoria and the ACT are on daylight saving, Brisbane is 1 hour behind Sydney and Melbourne. We book your calls in Brisbane time, so you never have to do that sum. The booking form offers weekday slots from 9am to 5pm, and we aim to confirm one within a business day.</p>
          </div>
          <ol className="city-steps">
            <li data-reveal><h3>Free call</h3><p>20 minutes on video. Bring the task and, if you can, last month’s missed-call count.</p></li>
            <li data-reveal><h3>Audit</h3><p>Two working sessions on screen share, a written plan and a fixed quote. A$1,000.</p></li>
            <li data-reveal><h3>Build and test</h3><p>Built in your accounts and tested with real calls and enquiries before it goes live.</p></li>
            <li data-reveal><h3>Handover</h3><p>A recorded walkthrough and written steps for the office and the crew.</p></li>
          </ol>
        </div>
      </section>

      <CityPrices id="brisbane-pricing" lead="Brisbane and regional Queensland businesses pay the same as everyone else, confirmed in writing before any work starts." />

      <section className="agency-wrap agency-section" aria-labelledby="brisbane-not">
        <p className="kicker">Honest limits</p>
        <h2 id="brisbane-not" data-reveal>When this is not worth it.</h2>
        <ul className="city-not">
          <li>You miss only a few calls a week and most are existing customers. The quiet case above shows the build barely pays.</li>
          <li>Your job software already answers or follows up. ServiceM8, for example, has its own Phone Agent on some plans. Check what you already pay for first.</li>
          <li>You want a person answering every call. A virtual receptionist service may suit you better than AI.</li>
          <li>You need someone on site to rewire your phone system or office network. We work only on the software side.</li>
        </ul>
      </section>
    </DetailPage>
  );
}
