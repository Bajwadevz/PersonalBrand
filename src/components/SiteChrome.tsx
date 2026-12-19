"use client";

import "@/app/agency.css";
import "@/app/agency-motion.css";
import "@/app/site-r2.css";
import MotionRuntime from "./motion/MotionRuntime";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import StickyCallback from "./StickyCallback";

/**
 * Concept demo pages under /demos/* render their own bespoke header, nav,
 * and footer to look like a standalone third-party business website. They
 * should not also be wrapped in bajwaa.dev's own site header/footer, which
 * would double up sticky navs and break the illusion (and the layout).
 */
export default function SiteChrome({ children, callLabel, callLabelShort }: { children: React.ReactNode; callLabel: string; callLabelShort: string }) {
  const pathname = usePathname();
  const isDemo = pathname?.startsWith("/demos/");

  return (
    <>
      {!isDemo && <Header callLabel={callLabel} callLabelShort={callLabelShort} />}
      <main id="main-content" className="flex-grow flex flex-col w-full relative z-10" role="main">
        {children}
      </main>
      {!isDemo && <Footer />}
      {!isDemo && <StickyCallback />}
      <MotionRuntime />
    </>
  );
}
