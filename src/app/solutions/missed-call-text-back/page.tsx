import { notFound } from "next/navigation";
import TopicPageView from "@/components/pages/topic/TopicPageView";
import { getMissedCallTextBackPage } from "@/components/pages/topic/registry";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata() {
  const page = getMissedCallTextBackPage();
  if (!page) return {};
  return pageMetadata(page.path, page.title, page.description);
}

export default function MissedCallTextBackPage() {
  const page = getMissedCallTextBackPage();
  if (!page) notFound();
  return <TopicPageView page={page} />;
}
