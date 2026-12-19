import { pageMetadata } from "@/lib/page-metadata";
import CommunityNote from "@/components/inbound/CommunityNote";
import PromptLibraryClient from "./PromptLibraryClient";

export const metadata = {
  ...pageMetadata(
    "/tools/prompt-library",
    "AI System Prompt Library: Free Tool",
    "Explore system prompts by role and task, then copy an example to adapt and test in your own workflow.",
  ),
  // Kept live for existing visitors but out of search: off-topic for the agency (SEO round 3).
  robots: { index: false, follow: true },
};

export default function PromptLibraryPage() {
  return <><PromptLibraryClient /><CommunityNote /></>;
}
