import { notFound } from "next/navigation";
import TopicPageView from "@/components/pages/topic/TopicPageView";
import { hubPages } from "@/components/pages/topic/registry";
import { pageMetadata } from "@/lib/page-metadata";

type Params = { params: Promise<{ slug: string }> };

const find = (slug: string) => hubPages("integration").find(page => page.slug === slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return hubPages("integration").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Params) {
  const page = find((await params).slug);
  if (!page) return {};
  return pageMetadata(page.path, page.title, page.description);
}

export default async function IntegrationPage({ params }: Params) {
  const page = find((await params).slug);
  if (!page) notFound();
  return <TopicPageView page={page} />;
}
