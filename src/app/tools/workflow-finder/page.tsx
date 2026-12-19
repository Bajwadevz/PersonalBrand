import { pageMetadata } from "@/lib/page-metadata";
import CommunityNote from "@/components/inbound/CommunityNote";
import WorkflowFinderClient from "./WorkflowFinderClient";

export const metadata = {
  ...pageMetadata(
    "/tools/workflow-finder",
    "n8n Workflow Idea Finder: Free Tool",
    "Find n8n workflow ideas by industry and software stack to help prioritise a potential automation project.",
  ),
  // Kept live for existing visitors but out of search: off-topic for the agency (SEO round 3).
  robots: { index: false, follow: true },
};

export default function WorkflowFinderPage() {
  return <><WorkflowFinderClient /><CommunityNote /></>;
}
