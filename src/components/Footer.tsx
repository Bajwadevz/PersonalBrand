import Link from "next/link";
import Logo from "./Logo";
import { WavePath } from "./ui/wave-path";
import { ORGANISATION_SENTENCE, PHONE, SOCIAL_LINKS, phoneHref } from "@/lib/site-identity";
import { CALL_LABEL } from "./Agency";

const groups = [
  [["AI implementation", "/ai-implementation"], ["AI Operations Audit", "/ai-operations-audit"], ["AI receptionist", "/solutions/ai-receptionist"], ["Missed call text back", "/solutions/missed-call-text-back"], ["Lead follow-up", "/solutions/lead-follow-up"], ["CRM automation", "/solutions/crm-automation"], ["Business process automation", "/solutions/business-process-automation"], ["Pricing", "/pricing"]],
  [["Industries", "/industries"], ["Integrations", "/integrations"], ["Work", "/work"], ["Insights", "/blog"], ["Tools", "/tools"], ["Community", "/community"], ["About", "/about"], ["Contact", "/contact"]],
  [["Privacy", "/privacy"], ["Terms", "/terms"], ["Sitemap", "/sitemap.xml"]],
];
// Second row: the trade and software pages, so every one of them is linked from every page.
const lists = [
  ["Trades", [["Air conditioning", "/industries/air-conditioning"], ["Plumbing", "/industries/plumbing"], ["Electricians", "/industries/electricians"], ["Builders", "/industries/builders"], ["Clinics", "/industries/clinics"]]],
  ["Software", [["ServiceM8", "/integrations/servicem8"], ["simPRO", "/integrations/simpro"], ["Xero", "/integrations/xero"], ["MYOB", "/integrations/myob"], ["Cliniko", "/integrations/cliniko"], ["n8n", "/integrations/n8n"]]],
] as const;
// Delivered remotely. These link to city pages, not offices.
// The bajwaa.dev brand profiles, visible on every page. LinkedIn stays out of the footer on purpose.
const socials = [
  ["Instagram", SOCIAL_LINKS.instagram], ["YouTube", SOCIAL_LINKS.youtube], ["X", SOCIAL_LINKS.x],
] as const;
const cities = [
  ["Perth", "/ai-implementation-perth"], ["Sydney", "/ai-implementation-sydney"], ["Melbourne", "/ai-implementation-melbourne"],
  ["Brisbane", "/ai-implementation-brisbane"], ["Adelaide", "/ai-implementation-adelaide"],
];
/** The organisation sentence sits here, visible in server HTML on every page, matching the schema description. */
export default function Footer() {
  const tel = phoneHref();
  return (
    <footer className="agency-footer">
      <div className="footer-wave"><WavePath width={1100} height={105} stroke="currentColor" /></div>
      <div className="agency-wrap footer-inner">
        <div><Logo /><p>{ORGANISATION_SENTENCE}</p><p>Where we work (remotely): {cities.map(([text, href], i) => <span key={href}>{i > 0 && ", "}<Link href={href}>{text}</Link></span>)}</p>
          {tel && <p>Phone: <a href={tel}>{PHONE}</a></p>}</div>
        {groups.map((links) => <div key={links[0][0]}>{links.map(([text, href]) => <Link key={href} href={href}>{text}</Link>)}</div>)}
      </div>
      <nav className="agency-wrap footer-inner mt-8" aria-label="Trades and software">
        {lists.map(([title, links]) => <div key={title}><p>{title}</p>{links.map(([text, href]) => <Link key={href} href={href}>{text}</Link>)}</div>)}
      </nav>
      <div className="agency-wrap footer-signoff">
        <small>© {new Date().getFullYear()} bajwaa.dev</small>
        <nav className="footer-socials" aria-label="Social profiles">{socials.map(([text, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer me">{text}</a>)}</nav>
        <Link href="/contact#book" data-cta="discovery" data-cta-placement="footer"><span className="footer-pulse" aria-hidden="true" /> {CALL_LABEL}</Link>
      </div>
    </footer>
  );
}
