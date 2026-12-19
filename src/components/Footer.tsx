import Link from "next/link";
import type { ReactNode } from "react";
import Logo from "./Logo";
import { WavePath } from "./ui/wave-path";
import { COMMUNITY_URL, ORGANISATION_SENTENCE, PHONE, SOCIAL_LINKS, phoneHref } from "@/lib/site-identity";

// Footer trimmed in the overhaul (20 December 2026): three groups of links by intent (about 20 links with
// the legal and social ones), then one line each for the city and software pages so they stay linked from
// every page. The five trade pages are linked from /industries and from the solution and blog pages.
const groups = [
  ["Have it built", [["How it works", "/how-it-works"], ["Pricing", "/pricing"], ["AI Operations Audit", "/ai-operations-audit"], ["Work", "/work"], ["Contact", "/contact"]]],
  ["Learn it yourself", [["Community", "/community"], ["Guides", "/blog"], ["Free calculators", "/tools"], ["About", "/about"]]],
  ["Solutions", [["AI implementation", "/ai-implementation"], ["AI receptionist", "/solutions/ai-receptionist"], ["Missed call text back", "/solutions/missed-call-text-back"], ["Lead follow-up", "/solutions/lead-follow-up"], ["CRM automation", "/solutions/crm-automation"], ["Business process automation", "/solutions/business-process-automation"], ["Industries we serve", "/industries"]]],
] as const;
// One line each. Delivered remotely: the city links go to city pages, not offices. The line labels link to the hubs.
const lines: [ReactNode, [string, string][]][] = [
  ["Where we work (remotely)", [["Perth", "/ai-implementation-perth"], ["Sydney", "/ai-implementation-sydney"], ["Melbourne", "/ai-implementation-melbourne"], ["Brisbane", "/ai-implementation-brisbane"], ["Adelaide", "/ai-implementation-adelaide"]]],
  [<Link key="i" href="/integrations">Software we connect</Link>, [["ServiceM8", "/integrations/servicem8"], ["simPRO", "/integrations/simpro"], ["Xero", "/integrations/xero"], ["MYOB", "/integrations/myob"], ["Cliniko", "/integrations/cliniko"], ["n8n", "/integrations/n8n"]]],
];
// The bajwaa.dev brand profiles, visible on every page. LinkedIn stays out of the footer on purpose.
const socials = [
  ["Instagram", SOCIAL_LINKS.instagram], ["YouTube", SOCIAL_LINKS.youtube], ["X", SOCIAL_LINKS.x],
] as const;

/** The organisation sentence sits here, visible in server HTML on every page, matching the schema description. */
export default function Footer() {
  const tel = phoneHref();
  return (
    <footer className="agency-footer">
      <div className="footer-wave"><WavePath width={1100} height={105} stroke="currentColor" /></div>
      <div className="agency-wrap footer-inner">
        <div><Logo /><p>{ORGANISATION_SENTENCE}</p>
          {tel && <p>Phone: <a href={tel}>{PHONE}</a></p>}</div>
        {groups.map(([title, links]) => <nav key={title} aria-label={title}><p>{title}</p>{links.map(([text, href]) => <Link key={href} href={href}>{text}</Link>)}</nav>)}
      </div>
      <div className="agency-wrap footer-lines">
        {lines.map(([label, links], n) => <p key={n}>{label}: {links.map(([text, href], i) => <span key={href}>{i > 0 && ", "}<Link href={href}>{text}</Link></span>)}</p>)}
      </div>
      <div className="agency-wrap footer-signoff">
        <small>© {new Date().getFullYear()} bajwaa.dev · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></small>
        <nav className="footer-socials" aria-label="Social profiles">{socials.map(([text, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer me">{text}</a>)}</nav>
        <a href={COMMUNITY_URL} target="_blank" rel="noopener noreferrer" data-cta="community" data-cta-placement="footer"><span className="footer-pulse" aria-hidden="true" /> Join the community<span className="sr-only"> (opens Whop in a new tab)</span></a>
      </div>
    </footer>
  );
}
