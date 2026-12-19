export { pageMetadata as agencyMeta } from "@/lib/page-metadata";
import Link from "next/link";
import type { ReactNode } from "react";
import GlobalGridBackground from "./GlobalGridBackground";
import { CallbackJump } from "./StickyCallback";
import { COMMUNITY_URL } from "@/lib/site-identity";
import { offerSchema } from "@/lib/offers";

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

/** The four steps of the "Have it built" path, named and priced the same way everywhere (docs/journey/GLOSSARY.md). */
const OFFER_STEPS = [
  ["Free 20-minute call", "Free", "/contact#book", "Is it worth fixing? An honest answer."],
  ["AI Operations Audit", "A$1,000 fixed price", "/ai-operations-audit", "A written plan you keep either way."],
  ["Build", "From A$3,500", "/pricing", "One workflow in your accounts, usually 2 to 6 weeks."],
] as const;

/** The members' community items that exist today, in glossary wording. Never list a coming item here. */
export const COMMUNITY_TODAY = "The 7 Leaks checklist, 10 text scripts that book jobs, a members’ chat and answers within two Australian business days.";
export const COMMUNITY_COMING = "Build-along breakdowns start in January 2027.";

/** The Whop join button. Opens a new tab, so screen readers are told. */
export function CommunityButton({ placement, variant = "primary" }: { placement: string; variant?: "primary" | "light" }) {
  return <a href={COMMUNITY_URL} target="_blank" rel="noopener noreferrer" className={`agency-button${variant === "light" ? " agency-button-light" : ""}`} data-cta="community" data-cta-placement={placement}>Join the community <span aria-hidden="true">↗</span><span className="sr-only"> (opens Whop in a new tab)</span></a>;
}

/**
 * The two paths, side by side: "Have it built" (free call, audit, build, optional support) and
 * "Learn to do it yourself" (the community). This is the one place the price ladder is printed,
 * so a page shows it at most once. `built={false}` shows only the community card, for pages that
 * already print the ladder in their body; `learn={false}` only the ladder card, for pages that already
 * show the community. `compact` drops the step notes (used in the Closing band).
 */
export function TwoPaths({ built = true, learn = true, compact = false, placement, headingLevel = 3 }: { built?: boolean; learn?: boolean; compact?: boolean; placement: string; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className={`two-paths${compact ? " two-paths-compact" : ""}${built && learn ? "" : " two-paths-single"}`}>
      {built && <section className="path-card glass" data-reveal aria-label="Have it built">
        <p className="kicker">Have it built</p>
        <H>Done for you, owned by you.</H>
        <ol className="path-steps">
          {OFFER_STEPS.map(([label, price, href, note], i) => <li key={label}>
            <span className="path-step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <span className="path-step-label"><Link href={href}>{label}</Link>{!compact && <span className="path-step-note">{note}</span>}</span>
            <span className="path-step-price">{price}</span>
          </li>)}
        </ol>
        <p className="path-note">Support is optional, from A$490 a month. <Link href="/pricing" data-cta="pricing" data-cta-placement={placement}>Full pricing</Link></p>
      </section>}
      {learn && <section className="path-card glass" data-reveal style={{ ["--d" as string]: "80ms" }} aria-label="Learn to do it yourself">
        <p className="kicker">Learn to do it yourself</p>
        <H>bajwaa.dev Community</H>
        <p>{compact ? "The 7 Leaks checklist, text scripts and a members’ chat for owners who want to learn it first." : `${COMMUNITY_TODAY} ${COMMUNITY_COMING}`}</p>
        <p className="path-price">A$29 a month, cancel any time.</p>
        <p className="path-note"><Link href="/community" data-cta="community-page" data-cta-placement={placement}>See what members get</Link></p>
      </section>}
    </div>
  );
}

/** Who it is for, in the glossary's words. Shown under the hero button. Prices are printed once per page, in TwoPaths or the page body. */
export const FIT_AUDIENCE = "For Australian trades, clinics and builders with 5 to 50 staff, delivered remotely.";

/**
 * Shared page hero. The perspective grid runs behind the floating header on
 * every page (the hero pulls up under it), so all pages share one frame.
 * Pass `visual` for a right-hand illustration that gives the page its own character.
 * `fit` adds the five-second audience line under the button ("full" and "audience" print the same line).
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
          {fit && <p className="hero-note hero-fit">{FIT_AUDIENCE}</p>}
          {children}
        </div>
        {visual && <div className="page-hero-visual" data-reveal>{visual}</div>}
      </div>
    </section>
  );
}

/**
 * The end of every page. Left: the "Have it built" action (the button and the call-back
 * alternative). Right: the two paths. Pass `offer={false}` where the page body already prints the
 * price ladder, so the band shows only the community card; `community={false}` where the page has
 * already shown both paths (home) or is the community page; `notReady={false}` where the page already
 * shows the NotReady block.
 */
export function Closing({ title = "Bring one task that eats your week.", copy = "Twenty minutes, free, with Shahzaib, the person who would build it. You’ll know whether it is worth fixing.", offer = true, community = true, placement = "close", notReady = true }: { title?: string; copy?: string; offer?: boolean; community?: boolean; placement?: string; notReady?: boolean }) {
  const side = community || offer;
  return (
    <section className="agency-close">
      <GlobalGridBackground />
      <div className={side ? "agency-wrap close-inner" : "agency-wrap close-inner close-inner-solo"}>
        <div>
          <p className="kicker">Next step</p>
          <h2 data-reveal>{title}</h2>
          <p data-reveal>{copy}</p>
          <div className="hero-actions"><CallLink placement={placement} /><SecondaryLink href="/contact#callback">Ask us to call you</SecondaryLink></div>
          {notReady && <p className="close-not-ready" data-reveal>Not ready to talk yet? Work out <Link href="/tools/missed-call-calculator" data-cta="not-ready-calculator" data-cta-placement={placement}>what missed calls cost you</Link> with the free calculator. No email needed.</p>}
        </div>
        {side && <TwoPaths built={offer} learn={community} compact placement={placement} />}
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
  if(d.path.includes("implementation") || d.path.includes("audit") || d.path.startsWith("/solutions/")) graph.push({"@type":"Service",name:d.title,description:d.description,url:origin+d.path,provider:{"@id":origin+"/#organisation"},areaServed:areaServed(d.path),serviceType:"AI implementation",...(d.path==="/ai-operations-audit"?{offers:{"@type":"Offer",price:"1000",priceCurrency:"AUD",url:origin+d.path,description:"AI Operations Audit, A$1,000 fixed price"}}:{offers:offerSchema.build})});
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
