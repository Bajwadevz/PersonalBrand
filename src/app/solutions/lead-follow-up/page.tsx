import { notFound } from "next/navigation";
import TopicPageView from "@/components/pages/topic/TopicPageView";
import { getLeadFollowUpPage } from "@/components/pages/topic/registry";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata() {
  const page = getLeadFollowUpPage();
  if (!page) return {};
  return pageMetadata(page.path, page.title, page.description);
}

export default function LeadFollowUpPage() {
  const page = getLeadFollowUpPage();
  if (!page) notFound();
  return <TopicPageView page={page} />;
}
