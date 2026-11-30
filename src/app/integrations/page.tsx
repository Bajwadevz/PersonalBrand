import Link from "next/link";
import TopicHub from "@/components/pages/topic/TopicHub";
import { hubPages } from "@/components/pages/topic/registry";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = {
  ...pageMetadata("/integrations", "Software We Connect and Automate", "The job management, accounting and booking software we connect and automate for Australian service businesses, with what each one already does on its own."),
  // An empty hub stays out of the index until its pages exist.
  ...(hubPages("integration").length ? {} : { robots: { index: false, follow: true } }),
};

export default function Page() {
  return (
    <TopicHub
      kind="integration"
      h1="Software we connect"
      lead="We connect and automate the job management, accounting and booking software Australian service businesses already use. We work remotely across Australia and build in accounts you own wherever possible."
      heading="Start with the software you run"
      intro="Each page covers what the software already does on its own, what we add to it and what that costs. Vendor features are checked against the vendor's own pages, and the date of the check is shown."
      note="Product names describe the work we do. They do not imply a partnership with the vendor."
      empty={<>No integration pages are published yet. You can see the systems we have built on the <Link className="topic-a" href="/work">work page</Link>, or <Link className="topic-a" href="/contact#book">book a free 20-minute call</Link> and tell us which software you run.</>}
    />
  );
}
