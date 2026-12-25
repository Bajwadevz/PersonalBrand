"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Four places AI stalls in a small business (zero-based rethink, 25 December 2026). Headings are
// situations owners describe, not quotes from anyone and not statistics. "With us" lines restate the offer.
const stages = [
  ["The tools", "Three people pay for ChatGPT. Nobody shares what works.", "One workspace for the whole team, in accounts your business owns."],
  ["The data", "Staff paste customer details into free tools.", "A one-page policy and agreed settings before anyone starts."],
  ["The trial", "The team tried it for a week and went back to the old way.", "Three workflows built on your real work, so staff have real jobs to use it on."],
  ["The time", "The owner knows it would help but has no week spare to set it up.", "I do the setup. Your team joins one 90-minute session."],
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
            <p className="kicker">Why it has not stuck</p>
            <h2 id="handoff-heading">Four places AI stalls in a small business.</h2>
            <p className="section-lead">One setup is built around all four.</p>
            <div className="pin-progress" aria-hidden="true"><span style={{ transform: `scaleX(${(active + 1) / stages.length})` }} /></div>
            <p className="home-pin-count" aria-hidden="true"><span>{String(active + 1).padStart(2, "0")}</span> / {String(stages.length).padStart(2, "0")}</p>
            <Link className="work-link home-pin-more" href="/how-it-works" data-cta="how-it-works" data-cta-placement="home-pin">See how it works <span aria-hidden="true">→</span></Link>
          </div>
          <ol className="pin-statements">
            {stages.map(([label, heading, withUs], i) => (
              <li key={label} className={i === active ? "is-active" : i < active ? "is-past" : undefined}>
                <span className="pin-label">{String(i + 1).padStart(2, "0")} · {label}</span>
                <p className="home-pin-quote">{heading}</p>
                <dl className="home-pin-compare">
                  <div><dt>The fix</dt><dd>{withUs}</dd></div>
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
