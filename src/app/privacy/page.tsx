import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { agencyEmail } from "@/lib/discovery";
import "../contact/contact.css";

const title = "Privacy Notice";
const description = "How bajwaa.dev handles free call requests, contact details, booking information and website analytics.";
export const metadata = pageMetadata("/privacy", title, description);
export default function PrivacyPage() {
  return <article className="agency agency-policy"><p className="kicker">Website information</p><h1>Privacy notice</h1>
    <p>This notice covers the bajwaa.dev website and free call requests sent to Shahzaib Bajwa. A client engagement has its own scope and data-handling arrangements.</p>
    <section><h2>Information you share</h2><p>The free call request form asks for your name, email, a description of the task and when you could talk. You can also share your company, region, team size, website and software. The call-back form asks for your name, phone number and a good time to call. We use these details to respond, assess fit and arrange a call. Please keep client records and sensitive personal information out of your enquiry.</p></section>
    <section><h2>Delivery and storage</h2><p>Vercel hosts the site and receives free call requests. Formspree forwards each request to our email inbox. When the shared enquiry store is on, Upstash holds a working copy of each request for up to 90 days after the latest request from the same contact and company. When the HubSpot connection is on, the request is also saved as a contact and note in our HubSpot account. Email, Formspree and HubSpot records are managed separately. These providers are mostly based in the United States, so your information may be processed outside Australia.</p><p>If you follow an external scheduling link, the scheduling provider processes the information you submit there. If you use a separate newsletter or resource sign-up, Kit processes those subscription details.</p></section>
    <section><h2>Website activity</h2><p>We use Vercel Web Analytics to measure page visits, button clicks and form activity. Form answers are excluded from those events.</p><p>When you first arrive from an ad, a campaign link or another website, your browser keeps a first-touch record for 30 days: the campaign labels from the link, whether it carried an ad click marker (stored as yes, never the identifier itself), the website that sent you (its name only), the page you landed on and the date. It holds labels only, never your name or contact details, and is sent with a free call request so we can see how you found us.</p><p>The <Link href="/tools/scorecard">Enquiry Leak Scorecard</Link> runs in your browser, and only the result band (A, B or C) is counted in analytics. If JavaScript is off, your answers travel in the page address so the server can work out the result; we do not save them.</p></section>
    <section><h2>Questions and requests</h2><p>To ask about your information or request access, correction or deletion, email <a href={`mailto:${agencyEmail}`}>{agencyEmail}</a>. Include the email address you used so we can locate your enquiry. You can also reach us through the <Link href="/contact">contact page</Link>.</p></section>
  </article>;
}
