import { pageMetadata } from "@/lib/page-metadata";
import EmailOpenersClient from "./EmailOpenersClient";

export const metadata = {
  ...pageMetadata(
    "/tools/email-openers",
    "Outbound Email Opener Templates",
    "Explore outbound email openers by recipient role and outreach approach, with examples you can adapt for your own message.",
  ),
  // Kept live for existing visitors but out of search: off-topic for the agency (SEO round 3).
  robots: { index: false, follow: true },
};

export default function EmailOpenersPage() {
  return <EmailOpenersClient />;
}
