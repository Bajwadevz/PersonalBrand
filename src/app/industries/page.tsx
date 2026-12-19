import Link from "next/link";
import TopicHub from "@/components/pages/topic/TopicHub";
import { hubPages } from "@/components/pages/topic/registry";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = {
  ...pageMetadata("/industries", "AI for Australian Industries", "AI and automation for Australian trades, builders and clinics. See the workflows we build for each industry, the software involved and the price range."),
  // An empty hub stays out of the index until its pages exist.
  ...(hubPages("industry").length ? {} : { robots: { index: false, follow: true } }),
};

export default function Page() {
  return (
    <TopicHub
      kind="industry"
      h1="Industries we work with"
      lead="Trades, builders and clinics are the Australian businesses we know best, and we deliver every stage remotely. Each build starts with the job, booking or accounting software you already pay for."
      heading="Start with your industry"
      intro="Each page sets out the workflows we build for that kind of business, the software involved, the price range and the cases where it is not worth doing."
      extraCard={{ href: "/ai-implementation", title: "Any other Australian business with 5 to 50 staff", copy: "These are the businesses we know best, not the only ones we work with. See the eight areas we build AI into, from enquiries to reporting." }}
      empty={<>No industry pages are published yet. You can see the systems we have built on the <Link className="topic-a" href="/work">work page</Link>, or <Link className="topic-a" href="/contact#book">book a free 20-minute call</Link> and tell us how your business runs.</>}
    />
  );
}
