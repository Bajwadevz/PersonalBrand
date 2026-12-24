import Link from "next/link";
import type { ReactNode } from "react";
import Logo from "./Logo";
import { WavePath } from "./ui/wave-path";
import { FounderPhoto } from "./brand/Founder";
import { AREAS, areaHref } from "@/lib/areas";
import { COMMUNITY_URL, ORGANISATION_SENTENCE, PHONE, SOCIAL_LINKS, phoneHref } from "@/lib/site-identity";

// Offer reset (25 December 2026): the core offer first, then learning. "Other work" lists the eight areas from
// src/lib/areas.ts, so the solution pages keep their footer presence through the hub anchors.
const groups: [string, [string, string][]][] = [
  ["Enquiry and quote follow-up", [["How it works", "/how-it-works"], ["Pricing", "/pricing"], ["Work", "/work"], ["Contact", "/contact"]]],
  ["Learn it yourself", [["Learn", "/community"], ["Guides", "/blog"], ["Free tools", "/tools"], ["Enquiry Leak Scorecard", "/tools/scorecard"]]],
  ["Other work", [["All areas", "/ai-implementation"], ...AREAS.map(area => [area.short, areaHref(area.key)] as [string, string]), ["AI Operations Audit", "/ai-operations-audit"]]],
  ["bajwaa.dev", [["About", "/about"], ["Privacy", "/privacy"], ["Terms", "/terms"]]],
];
// One line each. Delivered remotely: the city links go to city pages, not offices. The line labels link to the hubs.
const lines: [ReactNode, [string, string][]][] = [
  [<Link key="k" href="/industries">Who we know best</Link>, [["Air conditioning", "/industries/air-conditioning"], ["Plumbing", "/industries/plumbing"], ["Electricians", "/industries/electricians"], ["Builders", "/industries/builders"], ["Clinics", "/industries/clinics"]]],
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
      <div className="agency-wrap footer-intro"><Logo /><p>{ORGANISATION_SENTENCE}</p>
        {tel && <p>Phone: <a href={tel}>{PHONE}</a></p>}</div>
      <div className="agency-wrap footer-inner">
        {groups.map(([title, links]) => <nav key={title} aria-label={title}><p>{title}</p>{links.map(([text, href]) => <Link key={href} href={href}>{text}</Link>)}</nav>)}
      </div>
      <div className="agency-wrap footer-lines">
        {lines.map(([label, links], n) => <p key={n}>{label}: {links.map(([text, href], i) => <span key={href}>{i > 0 && ", "}<Link href={href}>{text}</Link></span>)}</p>)}
      </div>
      <div className="agency-wrap footer-signoff">
        <p className="footer-founder"><FounderPhoto size="sm" /><span>Built and run by Shahzaib Bajwa.</span></p>
        <small>© {new Date().getFullYear()} bajwaa.dev</small>
        <nav className="footer-socials" aria-label="Social profiles">{socials.map(([text, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer me">{text}</a>)}</nav>
        <a href={COMMUNITY_URL} target="_blank" rel="noopener noreferrer" data-cta="community" data-cta-placement="footer"><span className="footer-pulse" aria-hidden="true" /> Join the community<span className="sr-only"> (opens Whop in a new tab)</span></a>
      </div>
    </footer>
  );
}
