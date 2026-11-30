import { notFound } from "next/navigation";
import TopicPageView from "@/components/pages/topic/TopicPageView";
import { getPricingPage } from "@/components/pages/topic/registry";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata() {
  const page = getPricingPage();
  if (!page) return {};
  return pageMetadata(page.path, page.title, page.description);
}

export default function PricingPage() {
  const page = getPricingPage();
  if (!page) notFound();
  return <TopicPageView page={page} />;
}
