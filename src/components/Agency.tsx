export { pageMetadata as agencyMeta } from "@/lib/page-metadata";
import Link from "next/link";
import type { ReactNode } from "react";
import GlobalGridBackground from "./GlobalGridBackground";
import { CallbackJump } from "./StickyCallback";
import { COMMUNITY_URL } from "@/lib/site-identity";
import { KNOW_BEST, offerSchema } from "@/lib/offers";
import { CALL_LABEL_BOOK, callLabel, callMode } from "@/lib/call-label";

/**
 * Kept for history only: the book label. Nothing renders it directly; every button uses callLabel(),
 * which reads "Request a free 20-minute call" until a booking calendar is set (round 2 spec 6c).
 */
export const CALL_LABEL = CALL_LABEL_BOOK;

/**
 * The one site-wide conversion action. Every primary CTA leads to the
 * booking page so visitors always end up at the same scheduling flow.
 * `data-cta="discovery"` stays for analytics history; `placement` says which band produced the click;
 * `data-call-mode` says whether the button read "Book" or "Request".
 */
export function CallLink({ label, variant = "primary", className = "", placement }: { label?: string; variant?: "primary" | "light"; className?: string; placement?: string }) {
  const mode = callMode();
  return <Link href="/contact#book" data-cta="discovery" data-cta-placement={placement} data-call-mode={mode} className={`agency-button${variant === "light" ? " agency-button-light" : ""}${className ? ` ${className}` : ""}`}>{label ?? callLabel(false, mode)} <span aria-hidden="true">↗</span></Link>;
}

/** Secondary text link that sits beside the primary CTA. */
export function SecondaryLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="hero-secondary">{children} <span aria-hidden="true">→</span></Link>;
}

/** The four steps of the core offer, named and priced the same way everywhere (docs/journey/GLOSSARY.md). */
export const OFFER_STEPS = [
  { price: "Free", label: "20-minute call", href: "/contact#book", detail: "We look at your enquiries, quotes and software. You get an honest yes or no." },
  { price: "A$3,500", label: "Setup, fixed price", href: "/pricing#included", detail: "Built in your software, planned over three weeks. Half to start, half when it passes the tests we agree." },
  { price: "Included", label: "First 30 days, run by us", href: "/how-it-works#first-30-days", detail: "We check it each week, fix faults and send your open-quote list." },
  { price: "A$490 a month", label: "We keep running it", href: "/pricing#running", detail: "Optional. Cancel any month, or run it yourself with the guide." },
] as const;

/**
 * The offer path: four linked cards that rise in one after another, joined by a short accent line.
 * This is the pricing animation from the earlier build, restored on 25 December 2026 with the new offer.
 * Words and prices are in the HTML at first paint; only the entrance is animated, under .motion-ok.
 */
export function OfferPath({ compact = false }: { compact?: boolean }) {
  return (
    <ol className={compact ? "offer-path offer-path-compact" : "offer-path"} aria-label="The four steps">
      {OFFER_STEPS.map((step, i) => (
        <li key={step.label} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
          <Link href={step.href}>
            <span className="offer-step">{String(i + 1).padStart(2, "0")}</span>
            <span className="offer-price">{step.price}</span>
            <span className="offer-label">{step.label}</span>
            {!compact && <span className="offer-detail">{step.detail}</span>}
          </Link>
        </li>
      ))}
    </ol>
  );
}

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
      {built && <section className="path-card glass" data-reveal aria-label="Have it done">
        <p className="kicker">Have it done</p>
        <H>Enquiry and Quote Follow-Up</H>
        <ol className="path-steps">
          {OFFER_STEPS.map(({ label, price, href, detail: note }, i) => <li key={label} className="path-step">
            <span className="path-step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <span className="path-step-label"><Link href={href} className="path-step-link">{label}</Link>{!compact && <span className="path-step-note">{note}</span>}</span>
            <span className="path-step-price">{price}</span>
          </li>)}
        </ol>
        <p className="path-note">Prices in AUD, fixed in writing first. <Link href="/pricing" data-cta="pricing" data-cta-placement={placement}>Full pricing</Link></p>
      </section>}
      {learn && <section className="path-card glass" data-reveal style={{ ["--d" as string]: "80ms" }} aria-label="Learn it yourself">
        <p className="kicker">Learn it yourself</p>
        <H>Free guides and tools</H>
        <p>{compact ? "For owners and for people who want the skill themselves. Free to start." : "Guides, calculators and the Enquiry Leak Scorecard, for owners and for people who want the skill themselves. No email needed."}</p>
        <p className="path-price">Free. The members’ room is A$29 a month.</p>
        <p className="path-note"><Link href="/community" data-cta="community-page" data-cta-placement={placement}>Start learning</Link></p>
      </section>}
    </div>
  );
}

/**
 * Who it is for. Shown under the hero button. Prices are printed once per page, in TwoPaths or the page body.
 * Industry pages pass their own line through `fitText` (round 2 spec 2c and 2d).
 */
export const FIT_AUDIENCE = "For Australian businesses with 5 to 50 staff that quote for work. Delivered remotely.";

/** The one place outside industry pages where the niche is named (round 2 spec 2c). */
export function KnowBest({ className = "" }: { className?: string }) {
  return <p className={`know-best${className ? ` ${className}` : ""}`} data-reveal>
    <span>{KNOW_BEST}</span> <Link href="/industries" data-cta="know-best">See industries <span aria-hidden="true">→</span></Link>
  </p>;
}

/**
 * Shared page hero. The perspective grid runs behind the floating header on
 * every page (the hero pulls up under it), so all pages share one frame.
 * Pass `visual` for a right-hand illustration that gives the page its own character.
 * `fit` adds the five-second audience line under the button ("full" and "audience" print the same line).
 */
export function PageHero({ kicker, title, lead, actions, visual, children, id, fit, fitText }: {
  kicker: ReactNode; title: ReactNode; lead?: ReactNode; actions?: ReactNode; visual?: ReactNode; children?: ReactNode; id?: string; fit?: "full" | "audience"; fitText?: string;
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
          {fit && <p className="hero-note hero-fit">{fitText ?? FIT_AUDIENCE}</p>}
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
/** The "Not ready to talk?" line in the Closing band, matched to the page (round 2 spec 7d). */
const NOT_READY = {
  calculator: <>Work out <Link href="/tools/missed-call-calculator" data-cta="not-ready-calculator">what missed calls cost you</Link> with the free calculator. No email needed.</>,
  scorecard: <>Take the free <Link href="/tools/scorecard" data-cta="not-ready-scorecard">Enquiry Leak Scorecard</Link>. No email needed.</>,
  checklist: <>Read the <Link href="/blog/ai-operations-audit-checklist-australia" data-cta="not-ready-checklist">AI Operations Audit checklist</Link> to see what to gather first.</>,
} as const;
export type NotReadyVariant = keyof typeof NOT_READY;

export function Closing({ title = "Find out where your quotes go quiet.", copy = "Twenty minutes, free, with Shahzaib, the person who would build it. You’ll know whether it is worth fixing.", offer = true, community = true, placement = "close", notReady = "calculator", callbackHref = "/contact#enquiry" }: { title?: string; copy?: string; offer?: boolean; community?: boolean; placement?: string; notReady?: NotReadyVariant | false; callbackHref?: string }) {
  const side = community || offer;
  return (
    <section className="agency-close">
      <GlobalGridBackground />
      <div className={side ? "agency-wrap close-inner" : "agency-wrap close-inner close-inner-solo"}>
        <div>
          <p className="kicker">Next step</p>
          <h2 data-reveal>{title}</h2>
          <p data-reveal>{copy}</p>
          <div className="hero-actions"><CallLink placement={placement} /><SecondaryLink href={callbackHref}>Ask us to call you</SecondaryLink></div>
          {notReady && <p className="close-not-ready" data-reveal>Not ready to talk? {NOT_READY[notReady]}</p>}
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
export function detailJsonLd(d: Detail, extra: Record<string, unknown> = {}, more: object[] = []) {
  const origin="https://bajwaa.dev";
  const graph:object[]=[{"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:`${origin}/`},{"@type":"ListItem",position:2,name:d.label,item:origin+d.path}]}];
  if(d.path.includes("implementation") || d.path.includes("audit") || d.path.startsWith("/solutions/")) graph.push({"@type":"Service",name:d.title,description:d.description,url:origin+d.path,provider:{"@id":origin+"/#organisation"},areaServed:areaServed(d.path),serviceType:"AI implementation",...(d.path==="/ai-operations-audit"?{offers:{"@type":"Offer",price:"1000",priceCurrency:"AUD",url:origin+d.path,description:"AI Operations Audit, A$1,000 fixed price"}}:{offers:offerSchema.build}),...extra});
  graph.push(...more);
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}}/>;
}
/** City pages end with the call-back form, so they get a jump line straight after the hero and no "not ready" line in the Closing band. */
const isCityPage=(path:string)=>path.endsWith("perth")||path in cityAreas;
export function DetailPage({detail:d,children,visual,after,schema,schemaMore,notReady}:{detail:Detail;children?:ReactNode;visual?:ReactNode;after?:ReactNode;schema?:Record<string, unknown>;schemaMore?:object[];notReady?:NotReadyVariant|false}) {
  const city=isCityPage(d.path);
  return <article className="agency">{detailJsonLd(d,schema,schemaMore)}
    <PageHero kicker={d.label} title={d.heading} lead={d.lead} visual={visual} fit="full" />
    {city&&<CallbackJump className="pt-6"/>}
    {children}{(d.sections.length>0||d.links.length>0)&&<div className="agency-wrap detail-list">{d.sections.map(([h,p])=><section key={h} data-reveal><h2>{h}</h2><p>{p}</p></section>)}
      {d.links.length>0&&<nav aria-label="Related pages">{d.links.map(([label,href])=><Link key={href} href={href}>{label} →</Link>)}</nav>}
    </div>}{after}<Closing notReady={notReady ?? (city ? false : "checklist")} callbackHref={city ? "#callback" : undefined}/></article>;
}
