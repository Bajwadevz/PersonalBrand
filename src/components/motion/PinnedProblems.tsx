"use client";

import { useEffect, useRef, useState } from "react";

// The four handoffs between first contact and the invoice. Headings are situations owners
// describe, not quotes from anyone. "With us" lines restate built outcomes in src/lib/case-studies.ts.
const stages = [
  ["Enquiry", "I’m on a roof and the phone rings out.", "Calls go to voicemail. Forms wait in the inbox until tonight.", "Every call, form and message gets a fast reply and lands in one list."],
  ["Reply and booking", "Urgent jobs sit behind routine quotes.", "Someone has to read every message to find the breakdown.", "AI sorts urgent from routine. Your office confirms the time."],
  ["Quote follow-up", "The quote went out. Nobody chased it.", "Follow-up depends on who remembers.", "Follow-ups go out on a schedule and stop when the customer replies."],
  ["Job and invoice", "We type the same job into three systems.", "Details are retyped from email to job software to Xero.", "Details are entered once and carried to the job and the invoice."],
] as const;

const PINNED = "(min-width: 821px) and (prefers-reduced-motion: no-preference)";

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
            <p className="kicker">Where work goes missing</p>
            <h2 id="handoff-heading">A customer gets in touch. Here is where it slips.</h2>
            <p className="section-lead">Four handoffs between the first call and the invoice.</p>
            <div className="pin-progress" aria-hidden="true"><span style={{ transform: `scaleX(${(active + 1) / stages.length})` }} /></div>
            <p className="home-pin-count" aria-hidden="true"><span>{String(active + 1).padStart(2, "0")}</span> / {String(stages.length).padStart(2, "0")}</p>
          </div>
          <ol className="pin-statements">
            {stages.map(([label, heading, now, withUs], i) => (
              <li key={label} className={i === active ? "is-active" : i < active ? "is-past" : undefined}>
                <span className="pin-label">{String(i + 1).padStart(2, "0")} · {label}</span>
                <p className="home-pin-quote">{heading}</p>
                <dl className="home-pin-compare">
                  <div><dt>Now</dt><dd>{now}</dd></div>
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
