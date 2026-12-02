import { pageMetadata } from "@/lib/page-metadata";
import DiscoveryQuestionClient from "./DiscoveryQuestionClient";

export const metadata = {
  ...pageMetadata(
    "/tools/discovery-question-bank",
    "Sales Discovery Question Bank",
    "Browse sales discovery questions by stage and buyer role to prepare for a conversation about business needs and qualification.",
  ),
  // Kept live for existing visitors but out of search: off-topic for the agency (SEO round 3).
  robots: { index: false, follow: true },
};

export default function DiscoveryQuestionPage() {
  return <DiscoveryQuestionClient />;
}
