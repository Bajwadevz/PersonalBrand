"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { funnelEvent } from "@/lib/funnel-events";

/** Short, non-personal page type for analytics. */
export function pageType(path: string) {
  if (path === "/") return "home";
  if (path.startsWith("/blog/")) return "post";
  if (path.startsWith("/ai-implementation-")) return "city";
  if (/^\/(industries|integrations)\/./.test(path) || path === "/pricing" || /^\/solutions\/(ai-receptionist|missed-call-text-back|lead-follow-up)$/.test(path)) return "topic";
  if (path.startsWith("/solutions/")) return "solution";
  if (path === "/contact") return "contact";
  return "page";
}

function track(cta: "callback_jump" | "callback_sticky") {
  const page = location.pathname;
  funnelEvent("cta_click", { cta, page, page_type: pageType(page) });
}

/**
 * One line that jumps to the call-back form at the end of the page.
 * Placed after the first section of topic, city and post pages. The page must render CallbackForm (id="callback").
 */
export function CallbackJump({ className = "", wrap = true }: { className?: string; wrap?: boolean }) {
  return (
    <div className={`${wrap ? "agency-wrap " : ""}${className}`}>
      <p className="flex flex-wrap items-center gap-x-3 text-[color:var(--muted)]">
        <span>Rather we call you?</span>
        <a href="#callback" className="hero-secondary" onClick={() => track("callback_jump")}>
          Ask for a call back <span aria-hidden="true">↓</span>
        </a>
      </p>
    </div>
  );
}

/**
 * Phones only: a small fixed "Ask us to call you" button on pages that have the call-back form.
 * It appears once the hero has scrolled away and hides while the form itself is on screen.
 * It is fixed in place, so showing or hiding it never moves the page.
 */
export default function StickyCallback() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const form = document.getElementById("callback");
    if (!form || typeof IntersectionObserver === "undefined") return;
    const hero = document.querySelector("main .page-hero, main .agency-hero, main .article-head");
    let heroVisible = Boolean(hero);
    let formVisible = false;
    // The observer reports every target once straight away, then on each change.
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === form) formVisible = entry.isIntersecting;
        else heroVisible = entry.isIntersecting;
      }
      setShow(!heroVisible && !formVisible);
    });
    observer.observe(form);
    if (hero) observer.observe(hero);
    return () => { observer.disconnect(); setShow(false); };
  }, [pathname]);

  if (!show) return null;
  return (
    <a href="#callback" className="agency-button fixed bottom-4 right-4 z-40 md:hidden" onClick={() => track("callback_sticky")}>
      Ask for a call back <span aria-hidden="true">↓</span>
    </a>
  );
}
