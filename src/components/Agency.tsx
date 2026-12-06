export { pageMetadata as agencyMeta } from "@/lib/page-metadata";
import Link from "next/link";
import type { ReactNode } from "react";
import GlobalGridBackground from "./GlobalGridBackground";
import { CallbackJump } from "./StickyCallback";

/** The one label for the primary action, sitewide (docs/journey/GLOSSARY.md). */
export const CALL_LABEL = "Book a free 20-minute call";

/**
 * The one site-wide conversion action. Every primary CTA leads to the
 * booking page so visitors always end up at the same scheduling flow.
 * `data-cta="discovery"` stays for analytics history; `placement` says which band produced the click.
 */
export function CallLink({ label = CALL_LABEL, variant = "primary", className = "", placement }: { label?: string; variant?: "primary" | "light"; className?: string; placement?: string }) {
  return <Link href="/contact#book" data-cta="discovery" data-cta-placement={placement} className={`agency-button${variant === "light" ? " agency-button-light" : ""}${className ? ` ${className}` : ""}`}>{label} <span aria-hidden="true">↗</span></Link>;
}

/** Secondary text link that sits beside the primary CTA. */
export function SecondaryLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="hero-secondary">{children} <span aria-hidden="true">→</span></Link>;
}

/** The four steps, named and priced the same way everywhere (docs/journey/GLOSSARY.md). */
const OFFER_STEPS = [
  ["Free", "Free 20-minute call", "/contact#book", "One task, the software it touches, and whether it is worth fixing."],
  ["A$1,000 fixed price", "AI Operations Audit", "/ai-operations-audit", "We map up to two workflows and write a costed plan. You keep it either way."],
  ["From A$3,500", "Build", "/ai-implementation", "We build and test it in your accounts, then train your team."],
  ["From A$490 a month", "Support, optional", "/how-it-works#support", "Monitoring and fixes when a connected tool changes."],
] as const;

/** The offer: free call, audit, build, optional support. The full size adds one line per step. */
export function OfferPath({ compact = false }: { compact?: boolean }) {
  return (
    <ol className={compact ? "offer-path offer-path-compact" : "offer-path"} aria-label="The four steps">
      {OFFER_STEPS.map(([price, label, href, detail], i) => (
        <li key={label} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
          <Link href={href}>
            <span className="offer-step">{String(i + 1).padStart(2, "0")}</span>
            <span className="offer-price">{price}</span>
            <span className="offer-label">{label}</span>
            {!compact && <span className="offer-detail">{detail}</span>}
          </Link>
        </li>
      ))}
    </ol>
  );
}

/**
 * Shared page hero. The perspective grid runs behind the floating header on
 * every page (the hero pulls up under it), so all pages share one frame.
 * Pass `visual` for a right-hand illustration that gives the page its own character.
 */
/** Who it is for and what starting costs, in the glossary's words. Shown under the hero button. */
export const FIT_AUDIENCE = "For Australian businesses with 5 to 50 staff, delivered remotely.";
export const FIT_PRICES = "Free 20-minute call. A$1,000 audit. Builds from A$3,500. Stop after any step.";

/**
 * Shared page hero. `fit` adds the five-second line under the button: "full" names the
 * audience and the starting prices, "audience" only the audience (for pages that show prices
 * right below, such as /contact).
 */
export function PageHero({ kicker, title, lead, actions, visual, children, id, fit }: {
  kicker: ReactNode; title: ReactNode; lead?: ReactNode; actions?: ReactNode; visual?: ReactNode; children?: ReactNode; id?: string; fit?: "full" | "audience";
}) {
  return (
    <section className={visual ? "page-hero page-hero-split" : "page-hero"} id={id}>
      <GlobalGridBackground />
      <div className="agency-wrap page-hero-inner">
        <div className="page-hero-copy hero-seq">
          <p className="kicker">{kicker}</p>
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          <div className="hero-actions">{actions ?? <CallLink />}</div>
          {fit && <p className="hero-note hero-fit">{fit === "full" ? `${FIT_AUDIENCE} ${FIT_PRICES}` : FIT_AUDIENCE}</p>}
          {children}
        </div>
        {visual && <div className="page-hero-visual" data-reveal>{visual}</div>}
      </div>
    </section>
  );
}

/**
 * The end of every page: the button, plus the call-back alternative for the same step.
 * Pass `offer={false}` where the page already shows the full OfferPath (the homepage), and
 * `notReady={false}` where the page already shows the NotReady block.
 */
export function Closing({ title = "Bring one task that eats your week.", copy = "Twenty minutes, free, with the person who would build it. You’ll know whether it is worth fixing.", offer = true, placement = "close", notReady = true }: { title?: string; copy?: string; offer?: boolean; placement?: string; notReady?: boolean }) {
  return (
    <section className="agency-close">
      <GlobalGridBackground />
      <div className={offer ? "agency-wrap close-inner" : "agency-wrap close-inner close-inner-solo"}>
        <div>
          <p className="kicker">Next step</p>
          <h2 data-reveal>{title}</h2>
          <p data-reveal>{copy}</p>
          <div className="hero-actions"><CallLink placement={placement} /><SecondaryLink href="/contact#callback">Ask us to call you</SecondaryLink></div>
          {notReady && <p className="close-not-ready" data-reveal>Not ready to talk yet? Read the <Link href="/blog/ai-operations-audit-checklist-australia" data-cta="not-ready-checklist" data-cta-placement={placement}>AI Operations Audit checklist</Link> or work out <Link href="/tools/missed-call-calculator" data-cta="not-ready-calculator" data-cta-placement={placement}>what missed calls cost you</Link>. No email needed.</p>}
        </div>
        {offer && <OfferPath compact />}
      </div>
    </section>
  );
}

export type Detail = {path:string;title:string;description:string;label:string;heading:string;lead:string;sections:[string,string][];links:[string,string][]};
/** City pages served remotely: areaServed is the city, inside Australia. Perth keeps its Western Australia state value. */
const cityAreas:Record<string,string>={"/ai-implementation-sydney":"Sydney","/ai-implementation-melbourne":"Melbourne","/ai-implementation-brisbane":"Brisbane","/ai-implementation-adelaide":"Adelaide"};
function areaServed(path:string){
  if(path.endsWith("perth")) return {"@type":"State",name:"Western Australia"};
  const city=cityAreas[path];
  return city?{"@type":"City",name:city,containedInPlace:{"@type":"Country",name:"Australia"}}:{"@type":"Country",name:"Australia"};
}
export function detailJsonLd(d: Detail) {
  const origin="https://bajwaa.dev";
  const graph:object[]=[{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:origin},{"@type":"ListItem",position:2,name:d.label,item:origin+d.path}]}];
  if(d.path.includes("implementation") || d.path.includes("audit") || d.path.startsWith("/solutions/")) graph.push({"@type":"Service",name:d.title,description:d.description,url:origin+d.path,provider:{"@id":origin+"/#organisation"},areaServed:areaServed(d.path),serviceType:"AI implementation",...(d.path==="/ai-operations-audit"?{offers:{"@type":"Offer",price:"1000",priceCurrency:"AUD",url:origin+d.path,description:"Fixed-scope AI Operations Audit"}}:d.path==="/ai-implementation"?{offers:{"@type":"Offer",priceSpecification:{"@type":"PriceSpecification",minPrice:"3500",priceCurrency:"AUD"},url:origin+d.path}}:{})});
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}}/>;
}
/** City pages end with the call-back form, so they get a jump line straight after the hero. */
const isCityPage=(path:string)=>path.endsWith("perth")||path in cityAreas;
export function DetailPage({detail:d,children,visual,after}:{detail:Detail;children?:ReactNode;visual?:ReactNode;after?:ReactNode}) {
  return <article className="agency">{detailJsonLd(d)}
    <PageHero kicker={d.label} title={d.heading} lead={d.lead} visual={visual} fit="full" />
    {isCityPage(d.path)&&<CallbackJump className="pt-6"/>}
    {children}<div className="agency-wrap detail-list">{d.sections.map(([h,p])=><section key={h} data-reveal><h2>{h}</h2><p>{p}</p></section>)}
      <nav aria-label="Related pages">{d.links.map(([label,href])=><Link key={href} href={href}>{label} →</Link>)}</nav>
    </div>{after}<Closing/></article>;
}
