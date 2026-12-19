import Link from "next/link";
import type { ReactNode } from "react";
import SpotlightGroup from "@/components/pages/home/SpotlightGroup";
import EnquiryBeam from "@/components/pages/solutions/EnquiryBeam";
import AdminQueue from "@/components/pages/solutions/AdminQueue";
import CrmRecordCompare from "@/components/pages/solutions/CrmRecordCompare";
import { AREAS, PROOF_LABEL, type AreaKey } from "@/lib/areas";
import "@/app/solutions/solutions.css";
import "./area-grid.css";

/** The existing mini demos, shown inside three tiles. Under 768px they sit behind a "Play" button. */
const DEMOS: Partial<Record<AreaKey, ReactNode>> = {
  enquiries: <EnquiryBeam />,
  invoicing: <AdminQueue />,
  "customer-records": <CrmRecordCompare />,
};

/**
 * The eight business areas as cards (round 2 spec 2a). Each card has several links, so the card
 * itself is not a link; the primary "How we build it" link is at least 44px tall.
 * `demos` adds the mini demos (the hub); `headingLevel` sets the card titles' level.
 */
export default function AreaGrid({ demos = false, headingLevel = 3, compact = false }: { demos?: boolean; headingLevel?: 2 | 3; compact?: boolean }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <SpotlightGroup className={`area-grid${demos ? " area-grid-demos" : ""}${compact ? " area-grid-compact" : ""}`}>
      {AREAS.map((area, i) => {
        const demo = demos ? DEMOS[area.key] : null;
        const [[primaryHref], ...more] = area.links;
        return (
          <section key={area.key} id={demos ? area.key : undefined} className={`area-card glass${demo ? " area-card-demo" : ""}`} data-spot data-reveal style={{ ["--d" as string]: `${(i % 3) * 70}ms` }} aria-labelledby={`area-${area.key}`}>
            <p className="kicker area-kicker">{String(i + 1).padStart(2, "0")} · {area.name}</p>
            <H id={`area-${area.key}`}>{area.outcome}</H>
            {!compact && <p className="area-example"><span className="area-example-label">Example:</span> {area.example}</p>}
            <span className="work-tag area-proof">{PROOF_LABEL[area.proof]}</span>
            {demo && <div className="area-demo">
              <div className="area-demo-wide">{demo}</div>
              <details className="area-demo-narrow">
                <summary>Play the example <span aria-hidden="true">▸</span></summary>
                {demo}
              </details>
            </div>}
            <div className="area-links">
              <Link href={primaryHref} className="area-primary" data-cta="area" data-cta-placement={area.key}>How we build it <span aria-hidden="true">→</span></Link>
              {!compact && more.map(([href, label]) => <Link key={href + label} href={href} className="area-more">{label}</Link>)}
            </div>
          </section>
        );
      })}
    </SpotlightGroup>
  );
}
