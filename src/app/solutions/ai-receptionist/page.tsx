import { notFound } from "next/navigation";
import TopicPageView from "@/components/pages/topic/TopicPageView";
import { getAiReceptionistPage } from "@/components/pages/topic/registry";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata() {
  const page = getAiReceptionistPage();
  if (!page) return {};
  return pageMetadata(page.path, page.title, page.description);
}

export default function AiReceptionistPage() {
  const page = getAiReceptionistPage();
  if (!page) notFound();
  return <TopicPageView page={page} />;
}
