"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Dialog, VisuallyHidden } from "radix-ui";
import Logo from "./Logo";

/**
 * APPROVAL 9a.7: five items plus the button (round 2 spec 4a). "What we do" is the hub; How it works
 * moved to the footer, the /pricing hero and the hub. Alternative: keep How it works and move About out.
 */
export const NAVIGATION = [
  ["/ai-implementation", "What we do"],
  ["/pricing", "Pricing"],
  ["/work", "Work"],
  ["/community", "Community"],
  ["/about", "About"],
] as const;

const isCurrent = (pathname: string | null, href: string) => pathname === href || Boolean(pathname?.startsWith(`${href}/`));

function ThemeToggle() {
  return (
    <button type="button" className="theme-toggle" aria-label="Toggle colour theme" onClick={() => {
      const dark = document.documentElement.classList.toggle("dark");
      localStorage.setItem("theme", dark ? "dark" : "light");
    }}>
      <Moon className="theme-light" size={17} aria-hidden="true" />
      <Sun className="theme-dark" size={17} aria-hidden="true" />
    </button>
  );
}

/**
 * Floating glass header. From 1024px the five links sit in the pill; below that a menu button opens a
 * full-height sheet (Radix Dialog: focus trapped, scroll locked, Escape and the close button close it,
 * focus returns to the toggle, and it closes on route change and on link click).
 * `callLabel` and `callLabelShort` come from the root layout, which knows whether a calendar is set.
 */
export default function Header({ callLabel, callLabelShort }: { callLabel: string; callLabelShort: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);

  // Close the sheet when the route changes (for example browser back while it is open).
  if (open && openedAt !== pathname) {
    setOpen(false);
    setOpenedAt(pathname);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", localStorage.getItem("theme") === "dark");
  }, []);

  const links = (onClick?: () => void) => NAVIGATION.map(([href, label]) => (
    <Link key={href} href={href} aria-current={isCurrent(pathname, href) ? "page" : undefined} onClick={onClick}>{label}</Link>
  ));

  return (
    <header className={scrolled ? "agency-header is-scrolled" : "agency-header"}>
      <div className="header-inner">
        <Logo />
        <nav aria-label="Main navigation" className="agency-nav">{links()}</nav>
        <div className="header-actions">
          <ThemeToggle />
          <Link href="/contact#book" data-cta="header" data-cta-placement="header" className="agency-button nav-book">
            {/* Only one label is displayed at a time, so the accessible name always matches the visible text (WCAG 2.5.3). */}
            <span className="nav-book-full">{callLabel}</span><span className="nav-book-short">{callLabelShort}</span> <span className="nav-book-arrow" aria-hidden="true">↗</span>
          </Link>
          <Dialog.Root open={open} onOpenChange={next => { setOpen(next); setOpenedAt(pathname); }}>
            <Dialog.Trigger asChild>
              <button type="button" className="nav-toggle" aria-label="Menu">
                <Menu size={20} aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="menu-backdrop" />
              <Dialog.Content className="menu-sheet" aria-describedby={undefined}>
                <VisuallyHidden.Root asChild><Dialog.Title>Site menu</Dialog.Title></VisuallyHidden.Root>
                <div className="menu-sheet-top">
                  <Logo />
                  <div className="menu-sheet-controls">
                    <ThemeToggle />
                    <Dialog.Close asChild>
                      <button type="button" className="nav-toggle menu-close" aria-label="Close menu"><X size={20} aria-hidden="true" /></button>
                    </Dialog.Close>
                  </div>
                </div>
                <nav aria-label="Main navigation" className="menu-sheet-nav">{links(() => setOpen(false))}</nav>
                <Link href="/contact#book" data-cta="header" data-cta-placement="menu" className="agency-button menu-sheet-call" onClick={() => setOpen(false)}>
                  {callLabel} <span aria-hidden="true">↗</span>
                </Link>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
