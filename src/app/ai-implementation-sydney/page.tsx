import Link from "next/link";
import CallbackForm from "@/components/CallbackForm";
import { agencyMeta, DetailPage, type Detail } from "@/components/Agency";
import { CityFactsCard, CityFaq, CityPrices, CitySources, CityTable, OtherCities, type CitySource } from "@/components/pages/city/CityParts";

const detail: Detail = {
  path: "/ai-implementation-sydney",
  title: "AI consultant and automation agency in Sydney",
  description: "Remote AI consulting and automation for Sydney businesses with 5 to 50 staff, booked on Sydney time. Free call, A$1,000 audit, builds from A$3,500.",
  label: "Sydney and NSW",
  heading: "AI consultant and automation agency for Sydney businesses, working remotely.",
  lead: "We set up AI and automation for Sydney businesses with 5 to 50 staff: enquiries, client onboarding, quotes and the CRM. Every stage runs over video calls booked on Sydney time. There is no Sydney office.",
  sections: [
    ["Who this suits in Sydney", "Owners and practice managers who already pay for good software (HubSpot, Xero, Cliniko, ServiceM8 or simPRO) and still have staff typing the same details into two or three of them. The bigger the gap between what the software could do and what your team actually does by hand, the more an audit is worth."],
    ["What we will not do", "We will not send someone to your office, sell you a platform licence or build something you cannot run without us. Workflows are built in accounts your business owns, and the handover documents every step."],
    ["Where to start", "Book the free 20-minute call with one task in mind, ideally one that happens every day. If it is worth automating, the A$1,000 audit maps it properly and prices the build before you commit to anything."],
  ],
  links: [
    ["CRM automation", "/solutions/crm-automation"],
    ["HubSpot and Xero integration guide", "/blog/hubspot-xero-integration-guide"],
    ["AI for clinics", "/industries/clinics"],
    ["Case study: clinic call-tracking CRM", "/work/clinic-call-tracking-crm"],
    ["Pricing", "/pricing"],
  ],
};

export const metadata = agencyMeta(detail.path, detail.title, detail.description);

const mix = [
  ["Construction", "Site visits in personal calendars, quotes in spreadsheets, won jobs typed again into the job tool", "Every enquiry into one CRM with a dated follow-up, and the won job carried into the job tool"],
  ["Professional, scientific and technical services", "Onboarding new clients, engagement letters and chasing documents by email", "Enquiry to a HubSpot deal, a Xero contact and document reminders that stop when the files arrive"],
  ["Rental, hiring and real estate", "Maintenance requests and enquiries arriving by phone, email and forms", "One queue sorted by urgency, with a person approving any work order before it goes to a tradie"],
  ["Transport, postal and warehousing", "Booking requests and delivery paperwork that arrive by email", "Bookings drafted from email, with a morning list of anything that does not match a known customer"],
  ["Health care and social assistance", "Missed calls, recalls and no-shows handled from memory", "Every call logged against the right person and a daily call-back list for the front desk"],
];

const faq = [
  ["Do you have an office in Sydney?", "No. bajwaa.dev works remotely and has no Sydney office, address or local team, and we do not visit sites. Calls, workflow reviews, testing and handover happen over video and screen share, booked on Sydney time. If you need someone in the room, a Sydney-based consultant will suit you better."],
  ["How much does an AI consultant cost for a Sydney business?", "Our prices are the same everywhere in Australia. The first call is free, the AI Operations Audit is a fixed A$1,000, a build starts at A$3,500 for one workflow across one or two systems, and optional support starts at A$490 a month. Software and usage costs are billed to you directly, often under A$100 a month for one text-based workflow."],
  ["What times are calls?", "The booking form offers weekday slots from 9am to 5pm in your time zone, split into morning, midday and afternoon. Sydney is on AEST (UTC+10), and on AEDT (UTC+11) during daylight saving, which runs from 4 October 2026 to 4 April 2027."],
  ["Can you work with our bookkeeper or IT provider?", "Yes. We build in accounts your business owns and hand over written documentation and a recorded walkthrough, so your bookkeeper or IT provider can see what runs where and what to do when something fails."],
  ["Do we have to change software?", "Usually not. Most projects connect what you already use, such as HubSpot, Xero, MYOB, Cliniko, ServiceM8 or simPRO, through an automation platform like Make, n8n or Zapier. The audit checks what your current plans allow before anything is quoted."],
] as const;

const sources: CitySource[] = [
  { publisher: "Australian Small Business and Family Enterprise Ombudsman", title: "Location of Australia’s small businesses by state and territory", date: "February 2024 (data at 30 June 2023)", href: "https://www.asbfeo.gov.au/sites/default/files/2024-03/Location%20of%20Australia%E2%80%99s%20small%20businesses%20by%20state%20and%20territory.pdf" },
  { publisher: "NSW Government", title: "NSW Charter for Small Business progress report: small business figures", date: "current at 18 September 2025", href: "https://www.nsw.gov.au/working-and-business/charter-for-small-business-progress-report/small-business-landscape" },
  { publisher: "NSW Government", title: "Daylight saving", date: "dates for 2026 to 2027, viewed 1 December 2026", href: "https://www.nsw.gov.au/living-in-nsw/daylight-saving" },
  { publisher: "bajwaa.dev", title: "Google Ads monthly search volume for searches made from inside Sydney", date: "collected 1 December 2026", note: "Pulled through a third-party keyword tool. Search volume shows interest, not the number of customers a vendor has." },
];

export default function Page() {
  return (
    <DetailPage
      detail={detail}
      visual={<CityFactsCard
        title="Greater Sydney small businesses"
        facts={[["594,855", "small businesses (0 to 19 staff)"], ["48,527", "of them employ 5 to 19 people"], ["12,286", "more businesses employ 20 to 99 people"]]}
        source="ASBFEO, February 2024, data at 30 June 2023."
      />}
      after={<>
        <CityFaq
          path={detail.path}
          id="sydney-faq"
          kicker="Sydney FAQs"
          heading="Questions Sydney owners ask before a call."
          items={faq}
          after={<OtherCities current={detail.path} />}
        />
        <CitySources id="sydney-sources" items={sources} />
        <div className="agency-wrap callback-wrap">
          <CallbackForm placement="sydney" />
        </div>
      </>}
    >
      <section className="agency-wrap agency-section" aria-labelledby="sydney-answer">
        <p className="kicker">AI consulting and automation in Sydney</p>
        <h2 id="sydney-answer" data-reveal>The short answer for Sydney businesses.</h2>
        <p className="section-lead">bajwaa.dev is an AI consultant and automation agency that works with Sydney businesses remotely. We find the admin your staff repeat every week, connect the software you already pay for so that work happens on its own, and keep a person approving anything that sends money or messages a customer. The first call is free, the audit is a fixed A$1,000 and builds start at A$3,500.</p>
        <p className="section-lead">We have no Sydney office and no local team, and we do not visit sites. Sydney has plenty of consultants who will sit in your boardroom. We are the option for a business that is happy to work over video calls and wants the build done properly in its own accounts.</p>
      </section>

      <section className="city-band" aria-labelledby="sydney-mix">
        <div className="agency-wrap agency-section">
          <p className="kicker">Sydney’s business mix</p>
          <h2 id="sydney-mix" data-reveal>What Sydney small businesses spend their week on.</h2>
          <div className="city-prose">
            <p>Greater Sydney had <strong>594,855 small businesses</strong> at 30 June 2023, 70% of all small businesses in NSW. Most are sole traders or have a handful of staff. <strong>48,527 employed 5 to 19 people</strong>, and another 12,286 businesses employed 20 to 99, which is the range we work with. The areas with the most small businesses were Sydney Inner City (74,583), the northern Eastern Suburbs (22,003), Bankstown (20,471), Baulkham Hills (19,329) and Merrylands and Guildford (18,325).</p>
            <p>Across NSW, the NSW Government lists the five industries with the most small businesses as construction; professional, scientific and technical services; rental, hiring and real estate; transport, postal and warehousing; and health care and social assistance. The table shows where admin time typically goes in each and the first workflow we would look at. Your own process is what counts, and the audit measures it.</p>
          </div>
          <CityTable
            label="NSW top five small business industries and a first workflow for each"
            columns={["Industry", "Where admin time usually goes", "A first workflow to look at"]}
            rows={mix}
          />
        </div>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="sydney-software">
        <p className="kicker">Software</p>
        <h2 id="sydney-software" data-reveal>The software Sydney businesses look up most.</h2>
        <div className="city-prose">
          <p>Search volume is not a customer count, but it shows which tools people in a city are researching. From inside Sydney each month there are about 5,400 searches for Cliniko, 4,400 for ServiceM8, 1,900 each for simPRO and AroFlo, and 5,400 for the automation tool n8n. Searches for “hubspot xero integration” from inside Sydney (50 a month) are the highest of the five capitals we checked.</p>
          <p>For a business with 5 to 50 staff that usually means clinics on Cliniko, trades on ServiceM8 or simPRO, and professional firms running HubSpot beside Xero. We connect them through Make, n8n or Zapier, chosen by your volumes and who will maintain it. Our <Link href="/blog/hubspot-xero-integration-guide">HubSpot and Xero integration guide</Link> explains the most common pairing.</p>
        </div>
      </section>

      <section className="agency-wrap agency-section" aria-labelledby="sydney-example">
        <p className="kicker">Worked example</p>
        <h2 id="sydney-example" data-reveal>Onboarding new clients at a 15-person Sydney practice.</h2>
        <p className="section-lead">A worked example, not a client result. Replace each number with your own.</p>
        <div className="city-example">
          <span className="city-tag">Worked example · assumptions</span>
          <h3>Enquiry to HubSpot deal, Xero contact and document reminders</h3>
          <ul>
            <li><strong>New clients a month:</strong> 12</li>
            <li><strong>Admin time per new client today:</strong> 75 minutes (retyping details into HubSpot and Xero, sending the engagement letter, chasing documents)</li>
            <li><strong>Admin time per new client after the build:</strong> 20 minutes (a person checks the draft and approves it)</li>
            <li><strong>Cost of that staff hour, including super:</strong> A$45</li>
            <li><strong>Running costs for the automation platform and AI usage:</strong> A$60 a month</li>
          </ul>
          <ol>
            <li>Time saved: 12 × (75 less 20) = 12 × 55 = <strong>660 minutes, or 11 hours a month</strong>.</li>
            <li>Value of that time: 11 × A$45 = <strong>A$495 a month</strong>, or A$5,940 a year.</li>
            <li>Year one cost without support: A$3,500 build + (A$60 × 12) = <strong>A$4,220</strong>. Year one comes out A$1,720 ahead, and later years about A$5,220 ahead.</li>
            <li>With support at A$490 a month, year one costs A$4,220 + A$5,880 = A$10,100, more than the A$5,940 of time saved.</li>
          </ol>
          <p>At this volume we would recommend handover without monthly support. The saving is also time, not cash, unless those 11 hours go to billable work or save you hiring. If you take on 3 new clients a month, the same build saves under 3 hours a month and is not worth A$3,500.</p>
        </div>
      </section>

      <section className="city-band" aria-labelledby="sydney-remote">
        <div className="agency-wrap agency-section">
          <p className="kicker">Remote delivery</p>
          <h2 id="sydney-remote" data-reveal>How remote delivery works on Sydney time.</h2>
          <p className="section-lead">Sydney is on AEST (UTC+10), and AEDT (UTC+11) during daylight saving, from 4 October 2026 to 4 April 2027. The booking form offers weekday slots from 9am to 5pm in your time zone, and we aim to reply within one business day to confirm a time.</p>
          <ol className="city-steps">
            <li data-reveal><h3>Free call</h3><p>20 minutes on video about one task, the software involved and how often it happens.</p></li>
            <li data-reveal><h3>Audit</h3><p>Two working sessions with your people over screen share, then a written plan and a fixed quote.</p></li>
            <li data-reveal><h3>Build and test</h3><p>Built in your accounts and tested against real examples from your business, with your team checking results.</p></li>
            <li data-reveal><h3>Handover</h3><p>A recorded session and written documentation, so staff who could not join still know how it works.</p></li>
          </ol>
        </div>
      </section>

      <CityPrices id="sydney-pricing" lead="Sydney businesses pay the same as anywhere else in Australia, and we confirm the total in writing before any work starts." />

      <section className="agency-wrap agency-section" aria-labelledby="sydney-not">
        <p className="kicker">Honest limits</p>
        <h2 id="sydney-not" data-reveal>When this is not worth it.</h2>
        <ul className="city-not">
          <li>The task happens a few times a month. Below about 3 to 4 hours of admin a month, a A$3,500 build takes years to pay back.</li>
          <li>Your software already does it. Many practice and job management tools include reminders and follow-ups. Turn those on first, and we will tell you on the call if that covers it.</li>
          <li>You want someone on site, or a large data and AI program across several departments. A Sydney-based firm with a bigger team is a better fit.</li>
          <li>The process changes every week. Automate it once the steps have settled, or the build will be rebuilt more than it is used.</li>
        </ul>
      </section>
    </DetailPage>
  );
}
