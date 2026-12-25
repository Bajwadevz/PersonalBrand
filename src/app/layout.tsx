import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import ClientAnalytics from "./ClientAnalytics";
import { callLabel } from "@/lib/call-label";
import {
  FOUNDER_ID, FOUNDER_PHOTO, ORGANISATION_ALTERNATE_NAMES, ORGANISATION_ID, ORGANISATION_KNOWS_ABOUT, ORGANISATION_SAME_AS, ORGANISATION_SENTENCE,
  PERSON_ALTERNATE_NAMES, PERSON_KNOWS_ABOUT, PERSON_SAME_AS, PERSON_SENTENCE, PHONE, PUBLIC_EMAIL, SITE_ORIGIN,
} from "@/lib/site-identity";

const inter = localFont({
  variable: "--font-inter",
  preload: true,
  src: [
    { path: "../fonts/inter-normal-100-900.woff2", weight: "100 900", style: "normal" },
  ],
});

const plusJakarta = localFont({
  variable: "--font-plus-jakarta",
  preload: false,
  src: [
    { path: "../fonts/plus-jakarta-sans-normal-700-800.woff2", weight: "700 800", style: "normal" },
  ],
});

const jetbrainsMono = localFont({
  variable: "--font-jetbrains-mono",
  preload: false,
  src: [
    { path: "../fonts/jetbrains-mono-normal-400-500.woff2", weight: "400 500", style: "normal" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bajwaa.dev"),
  title: {
    default: "AI Implementation for Australian Businesses | bajwaa.dev",
    template: "%s | bajwaa.dev",
  },
  description: "We put AI to work in your business one workflow at a time: enquiries, quotes, bookings, invoices, reports and staff questions. Free 20-minute call first.",
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : undefined,
};

export const viewport = {
  themeColor: "#0F172A",
  width: "device-width",
  initialScale: 1,
};

const telephone = PHONE ? { telephone: PHONE } : {};
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORGANISATION_ID,
      name: "bajwaa.dev",
      alternateName: ORGANISATION_ALTERNATE_NAMES,
      url: `${SITE_ORIGIN}/`,
      email: PUBLIC_EMAIL,
      logo: `${SITE_ORIGIN}/wave-logo.png`,
      founder: { "@id": FOUNDER_ID },
      description: ORGANISATION_SENTENCE,
      areaServed: { "@type": "Country", name: "Australia" },
      priceRange: "A$3,500 setup, optional A$490 a month",
      knowsAbout: ORGANISATION_KNOWS_ABOUT,
      ...telephone,
      ...(ORGANISATION_SAME_AS.length ? { sameAs: ORGANISATION_SAME_AS } : {}),
      contactPoint: { "@type": "ContactPoint", contactType: "sales", url: `${SITE_ORIGIN}/contact`, email: PUBLIC_EMAIL, areaServed: "AU", availableLanguage: "en-AU", ...telephone },
    },
    {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: "Shahzaib Bajwa",
      alternateName: PERSON_ALTERNATE_NAMES,
      url: `${SITE_ORIGIN}/about`,
      description: PERSON_SENTENCE,
      jobTitle: "Founder",
      worksFor: { "@id": ORGANISATION_ID },
      knowsAbout: PERSON_KNOWS_ABOUT,
      sameAs: PERSON_SAME_AS,
      ...(FOUNDER_PHOTO.src ? { image: `${SITE_ORIGIN}${FOUNDER_PHOTO.src}` } : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      name: "bajwaa.dev",
      url: `${SITE_ORIGIN}/`,
      inLanguage: "en-AU",
      publisher: { "@id": ORGANISATION_ID },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en-AU" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: "(function(){try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();(function(){try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){var r=document.documentElement;r.classList.add('motion-ok');setTimeout(function(){if(!window.__motionReady){r.classList.remove('motion-ok')}},4000)}}catch(e){}})();" }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} font-sans antialiased min-h-screen flex flex-col relative overflow-x-clip`}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#0F172A] focus:text-white focus:rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0F172A]">
          Skip to main content
        </a>
        <SiteChrome callLabel={callLabel()} callLabelShort={callLabel(true)}>{children}</SiteChrome>
        <ClientAnalytics />
      </body>
    </html>
  );
}
