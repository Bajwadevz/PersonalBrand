import Link from "next/link";
import Logo from "./Logo";
import { WavePath } from "./ui/wave-path";

const groups = [
  [["AI implementation", "/ai-implementation"], ["Operations audit", "/ai-operations-audit"], ["AI receptionist", "/solutions/ai-receptionist"], ["CRM automation", "/solutions/crm-automation"], ["Business process automation", "/solutions/business-process-automation"], ["Pricing", "/pricing"]],
  [["Industries", "/industries"], ["Integrations", "/integrations"], ["Work", "/work"], ["Insights", "/blog"], ["About", "/about"], ["Contact", "/contact"]],
  [["Privacy", "/privacy"], ["Terms", "/terms"], ["Sitemap", "/sitemap.xml"]],
];
// Delivered remotely. These link to city pages, not offices.
const cities = [
  ["Perth", "/ai-implementation-perth"], ["Sydney", "/ai-implementation-sydney"], ["Melbourne", "/ai-implementation-melbourne"],
  ["Brisbane", "/ai-implementation-brisbane"], ["Adelaide", "/ai-implementation-adelaide"],
];
export default function Footer() {
  return (
    <footer className="agency-footer">
      <div className="footer-wave"><WavePath width={1100} height={105} stroke="currentColor" /></div>
      <div className="agency-wrap footer-inner">
        <div><Logo /><p>AI implementation for Australian businesses.</p><p>Where we work (remotely): {cities.map(([text, href], i) => <span key={href}>{i > 0 && ", "}<Link href={href}>{text}</Link></span>)}</p></div>
        {groups.map((links) => <div key={links[0][0]}>{links.map(([text, href]) => <Link key={href} href={href}>{text}</Link>)}</div>)}
      </div>
      <div className="agency-wrap footer-signoff">
        <small>© {new Date().getFullYear()} bajwaa.dev</small>
        <Link href="/contact"><span className="footer-pulse" aria-hidden="true" /> Get in touch</Link>
      </div>
    </footer>
  );
}
