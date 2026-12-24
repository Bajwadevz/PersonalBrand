import { notFound } from "next/navigation";
import { SecondaryLink } from "@/components/Agency";
import TopicPageView from "@/components/pages/topic/TopicPageView";
import { getPricingPage } from "@/components/pages/topic/registry";
import { IncludedAndFaq, PricePath, RunningAndOther } from "@/components/pages/pricing/PricingParts";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata() {
  const page = getPricingPage();
  if (!page) return {};
  return pageMetadata(page.path, page.title, page.description);
}

// Offer reset (25 December 2026): short answer, the four-step path, what setup includes with the FAQ beside it,
// the monthly choice, then other work, running costs and payment terms from src/content/pages/pricing.ts.
export default function PricingPage() {
  const page = getPricingPage();
  if (!page) notFound();
  return (
    <TopicPageView
      page={page}
      faqInAfter
      secondary={<SecondaryLink href="/how-it-works">What happens after you pay</SecondaryLink>}
      after={<>
        <PricePath />
        <IncludedAndFaq faq={page.faq} />
        <RunningAndOther />
      </>}
    />
  );
}
