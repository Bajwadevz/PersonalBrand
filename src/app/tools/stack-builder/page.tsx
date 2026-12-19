import { pageMetadata } from "@/lib/page-metadata";
import CommunityNote from "@/components/inbound/CommunityNote";
import StackBuilderClient from "./StackBuilderClient";

export const metadata = {
  ...pageMetadata(
    "/tools/stack-builder",
    "Automation Stack Recommender: Free Tool",
    "Explore automation tools for your role, goals and budget to build a shortlist for evaluation.",
  ),
  // Kept live for existing visitors but out of search: off-topic for the agency (SEO round 3).
  robots: { index: false, follow: true },
};

export default function StackBuilderPage() {
  return <><StackBuilderClient /><CommunityNote /></>;
}
