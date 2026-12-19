"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { CALL_LABEL } from "./Agency";

// Five items plus the button (site overhaul, 20 December 2026). /ai-implementation is in the footer.
// Community is the second path, so it has its own front door. Guides live in the footer.
const navigation = [
  ["/how-it-works", "How it works"],
  ["/pricing", "Pricing"],
  ["/work", "Work"],
  ["/community", "Community"],
  ["/about", "About"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", localStorage.getItem("theme") === "dark");
  }, []);

  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }

  return (
    <header className={scrolled ? "agency-header is-scrolled" : "agency-header"} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        event.currentTarget.querySelector<HTMLButtonElement>(".nav-toggle")?.focus();
      }
    }}>
      <div className="header-inner">
        <Logo />
        <nav id="agency-nav" aria-label="Main navigation" className={open ? "agency-nav is-open" : "agency-nav"}>
          {navigation.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label="Toggle colour theme">
            <Moon className="theme-light" size={17} aria-hidden="true" />
            <Sun className="theme-dark" size={17} aria-hidden="true" />
          </button>
          <Link href="/contact#book" data-cta="header" data-cta-placement="header" className="agency-button nav-book" aria-label={CALL_LABEL} onClick={() => setOpen(false)}><span className="nav-book-full" aria-hidden="true">{CALL_LABEL}</span><span className="nav-book-short" aria-hidden="true">Book a free call</span> <span className="nav-book-arrow" aria-hidden="true">↗</span></Link>
          <button type="button" className="nav-toggle" aria-label={open ? "Close menu" : "Menu"} aria-expanded={open} aria-controls="agency-nav" onClick={() => setOpen(!open)}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
