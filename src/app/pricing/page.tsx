import { notFound } from "next/navigation";
import { SecondaryLink } from "@/components/Agency";
import TopicPageView from "@/components/pages/topic/TopicPageView";
import { getPricingPage } from "@/components/pages/topic/registry";
import { AuditAndFaq, BuildExamples, BuildVsCommunity, PriceLadder } from "@/components/pages/pricing/PricingParts";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata() {
  const page = getPricingPage();
  if (!page) return {};
  return pageMetadata(page.path, page.title, page.description);
}

// Round 2 spec 5.3: short answer, ladder, audit card with the FAQ beside it, build examples, build vs community,
// then the price drivers, running costs and payment terms from src/content/pages/pricing.ts.
export default function PricingPage() {
  const page = getPricingPage();
  if (!page) notFound();
  return (
    <TopicPageView
      page={page}
      faqInAfter
      secondary={<SecondaryLink href="/how-it-works">What happens after you pay</SecondaryLink>}
      after={<>
        <PriceLadder />
        <AuditAndFaq faq={page.faq} />
        <BuildExamples />
        <BuildVsCommunity />
      </>}
    />
  );
}
