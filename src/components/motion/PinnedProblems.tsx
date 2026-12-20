"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Four places the week goes missing (round 2 spec 5.1). Headings are situations owners describe,
// not quotes from anyone and not statistics. "With us" lines restate outcomes from src/lib/areas.ts.
const stages = [
  ["Front desk", "I’m on a roof and the phone rings out.", "Every call, form and message gets a fast reply and lands in one list."],
  ["Quotes and bookings", "The quote went out. Nobody chased it.", "Follow-ups go out on a schedule, and accepted work becomes a booked job."],
  ["Admin and invoicing", "We type the same job into three systems.", "Details are entered once and carried to the job and the invoice."],
  ["Reports and staff questions", "Monday starts with an hour of copying numbers.", "The weekly report is assembled for you, and staff find answers in your own procedures."],
] as const;

const PINNED = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/**
 * Pinned on wide screens when motion is allowed: the four stages crossfade as the visitor scrolls.
 * Otherwise they render as a plain list. No per-frame work: four invisible markers split the
 * scroll distance, and an IntersectionObserver changes the active stage when the middle of the
 * viewport crosses into the next marker, so React renders at most four times per pass.
 */
export default function PinnedProblems() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const markers = Array.from(el.querySelectorAll<HTMLElement>("[data-pin-step]"));
    const media = window.matchMedia(PINNED);
    let observer: IntersectionObserver | null = null;
    const connect = () => {
      observer?.disconnect();
      observer = null;
      if (!media.matches) return;
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.pinStep));
        }
      }, { rootMargin: "-50% 0px -50% 0px" });
      markers.forEach(marker => observer?.observe(marker));
    };
    connect();
    media.addEventListener("change", connect);
    return () => {
      media.removeEventListener("change", connect);
      observer?.disconnect();
    };
  }, []);

  return (
    <section ref={ref} className="pin-band home-pin" aria-labelledby="handoff-heading">
      <div className="home-pin-markers" aria-hidden="true">
        {stages.map(([label], i) => <span key={label} data-pin-step={i} />)}
      </div>
      <div className="pin-sticky">
        <div className="agency-wrap pin-inner">
          <div>
            <p className="kicker">Where AI fits</p>
            <h2 id="handoff-heading">Four places your week goes missing.</h2>
            <p className="section-lead">Pick the one that costs you the most time.</p>
            <div className="pin-progress" aria-hidden="true"><span style={{ transform: `scaleX(${(active + 1) / stages.length})` }} /></div>
            <p className="home-pin-count" aria-hidden="true"><span>{String(active + 1).padStart(2, "0")}</span> / {String(stages.length).padStart(2, "0")}</p>
            <Link className="work-link home-pin-more" href="/ai-implementation" data-cta="all-areas" data-cta-placement="home-pin">See all eight areas <span aria-hidden="true">→</span></Link>
          </div>
          <ol className="pin-statements">
            {stages.map(([label, heading, withUs], i) => (
              <li key={label} className={i === active ? "is-active" : i < active ? "is-past" : undefined}>
                <span className="pin-label">{String(i + 1).padStart(2, "0")} · {label}</span>
                <p className="home-pin-quote">{heading}</p>
                <dl className="home-pin-compare">
                  <div><dt>With us</dt><dd>{withUs}</dd></div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
