import { pageMetadata } from "@/lib/page-metadata";
import RoutingLogicClient from "./RoutingLogicClient";

export const metadata = {
  ...pageMetadata(
    "/tools/routing-logic-builder",
    "Inbound Routing Logic Builder",
    "Plan rules for scoring and assigning inbound leads before building a routing workflow in n8n.",
  ),
  // Kept live for existing visitors but out of search: off-topic for the agency (SEO round 3).
  robots: { index: false, follow: true },
};

export default function RoutingLogicPage() {
  return <RoutingLogicClient />;
}
